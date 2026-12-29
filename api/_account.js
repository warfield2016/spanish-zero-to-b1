// Accounts for learners outside Farcaster: a username or email address, a password and a recovery code.
// An email address is only a name to sign in with: it is not verified and nothing is ever sent to it.
// Kept free of real network calls so it can be tested. kv(command array) -> Redis reply.
//
// Redis keys:  u:<name>           the account: { id, salt, hash, code, v }
//              s:<token hash>     a signed-in device: "<name>|<id>|<v>"
//              p:u<id>            the progress (written by _core.js)
// k in the account says how its password was hashed. Older accounts have none and move to the current cost at the next sign-in.
// Passwords are stored as salted scrypt hashes, recovery codes and tokens as SHA-256 of long random values.
import { randomBytes, randomUUID, createHash, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt);
const SESSION = 180 * 86400; // a device stays signed in for 180 days after its last sync
const PREFIX = 'acc_';
const RL = "local n = redis.call('INCR', KEYS[1]) if n == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end return n";
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const fail = (error, status) => json({ error }, status);

const sha = t => createHash('sha256').update(t).digest('hex');
const same = (a, b) => { const x = Buffer.from(String(a), 'hex'), y = Buffer.from(String(b), 'hex'); return x.length > 0 && x.length === y.length && timingSafeEqual(x, y); };
const COST = 2; // scrypt settings: 1 was Node's default, 2 is the OWASP minimum
const hashPw = async (pw, salt, k = COST) => (await derive(pw.normalize('NFKC'), salt, 32, { N: 16384, r: 8, p: k === 2 ? 5 : 1 })).toString('hex');
// Change or erase an account only if nobody changed it since we read it.
const SWAP = "if redis.call('HGET', KEYS[1], 'j') ~= ARGV[1] then return 0 end if ARGV[2] == '' then redis.call('DEL', KEYS[1]) else redis.call('HSET', KEYS[1], 'j', ARGV[2]) end return 1";

const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no I, L, O, 0, 1: easy to copy by hand
function newCode() {
  let s = '';
  while (s.length < 20) for (const b of randomBytes(32)) if (b < 248 && s.length < 20) s += ABC[b % 31]; // 248 = 8 × 31, so every letter is equally likely
  return s.match(/.{5}/g).join('-');
}
const codeKey = c => sha(String(c).toUpperCase().replace(/[^A-Z0-9]/g, ''));

export const cleanName = n => (typeof n === 'string' ? n.trim().replace(/^@/, '').toLowerCase() : '');
const okName = n => /^[a-z0-9_.-]{3,24}$/.test(n) || (n.length <= 80 && /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(n));
const okPw = p => typeof p === 'string' && p.length >= 8 && p.length <= 200;

export const isAccountToken = t => typeof t === 'string' && t.startsWith(PREFIX);

const readUser = async (kv, name) => { // the account, and the exact text it was stored as
  const raw = await kv(['HGET', 'u:' + name, 'j']);
  try { return { raw, u: JSON.parse(raw) || null }; } catch (e) { return { raw, u: null }; }
};

// token -> { id, name }, or null. Each use keeps the device signed in for another 180 days.
export async function whoIs(kv, token) {
  if (!isAccountToken(token) || token.length > 100) return null;
  const [name, id, v] = String((await kv(['GETEX', 's:' + sha(token), 'EX', String(SESSION)])) || '').split('|');
  if (!name || !id) return null;
  const { u } = await readUser(kv, name);
  return u && u.id === id && String(u.v) === v ? { id, name } : null; // v changes with the password, which signs every device out
}

export function makeAccount({ kv }) {
  const over = async (key, max, secs) => +(await kv(['EVAL', RL, '1', 'rl:' + key, String(secs)])) > max;
  const signIn = async (name, u) => {
    const token = PREFIX + randomBytes(32).toString('base64url');
    await kv(['SET', 's:' + sha(token), `${name}|${u.id}|${u.v}`, 'EX', String(SESSION)]);
    return token;
  };
  const makeUser = async (password, old) => {
    const salt = randomBytes(16).toString('hex'), code = newCode();
    return { code, u: { id: old ? old.id : randomUUID().replace(/-/g, ''), salt, k: COST, hash: await hashPw(password, salt), code: codeKey(code), v: old ? old.v + 1 : 1 } };
  };

  async function POST(request) {
    if (!kv) return fail('Accounts are not set up yet.', 503);
    const text = await request.text();
    if (text.length > 2000) return fail('Something is wrong with that request.', 413);
    let b; try { b = JSON.parse(text); } catch (e) {}
    if (!b || typeof b !== 'object') return fail('Something is wrong with that request.', 400);

    if (b.action === 'logout') {
      const h = request.headers.get('authorization') || '', token = h.startsWith('Bearer ') ? h.slice(7) : '';
      if (isAccountToken(token)) await kv(['DEL', 's:' + sha(token)]);
      return json({ ok: true });
    }

    const name = cleanName(b.name), ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
    if (!okName(name)) return fail('Use an email address, or a username of 3 to 24 letters, numbers, dots, dashes or underscores.', 400);

    if (b.action === 'create') {
      if (!okPw(b.password)) return fail('Use a password with at least 8 characters.', 400);
      if (await over('new:' + ip, 10, 3600)) return fail('Too many new accounts from here. Try again in an hour.', 429);
      const { u, code } = await makeUser(b.password);
      if (+(await kv(['HSETNX', 'u:' + name, 'j', JSON.stringify(u)])) !== 1) return fail('That name already has an account. Sign in if it is yours, or pick another.', 409);
      return json({ name, token: await signIn(name, u), code });
    }

    if (!['login', 'reset', 'delete'].includes(b.action)) return fail('Something is wrong with that request.', 400);
    // Guessing is slowed per person per account, per address, and per account overall.
    if (await over(`try:${name}:${ip}`, 10, 900) || await over('try:' + ip, 40, 900) || await over('try:' + name, 100, 900)) return fail('Too many tries. Wait 15 minutes and try again.', 429);
    const { u, raw } = await readUser(kv, name), swap = async next => +(await kv(['EVAL', SWAP, '1', 'u:' + name, raw, next ? JSON.stringify(next) : ''])) === 1;

    if (b.action === 'reset') {
      if (!okPw(b.password)) return fail('Use a password with at least 8 characters.', 400);
      if (!u || !same(codeKey(b.code), u.code)) return fail('That name and recovery code do not match.', 401);
      const { u: nu, code } = await makeUser(b.password, u);
      if (!await swap(nu)) return fail('That name and recovery code do not match.', 401); // the code was used a moment ago
      return json({ name, token: await signIn(name, nu), code });
    }

    const pw = typeof b.password === 'string' ? b.password.slice(0, 200) : '';
    const hash = await hashPw(pw, u ? u.salt : 'nobody', u ? u.k || 1 : COST); // hash either way, so timing doesn't reveal which names exist
    if (!u || !same(hash, u.hash)) return fail('Wrong name or password.', 401);

    if (b.action === 'delete') {
      if (!await swap(null)) return fail('Wrong name or password.', 401); // the password was changed a moment ago
      await kv(['DEL', 'p:u' + u.id]);
      return json({ ok: true });
    }
    if ((u.k || 1) !== COST) { const salt = randomBytes(16).toString('hex'); await swap({ ...u, salt, k: COST, hash: await hashPw(pw, salt) }); }
    return json({ name, token: await signIn(name, u) });
  }

  return { POST };
}
