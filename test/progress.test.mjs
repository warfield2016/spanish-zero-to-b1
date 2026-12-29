// Learners' progress must survive every change to the course.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { makeHandlers } from '../api/_core.js';
import { makeAccount } from '../api/_account.js';
import { fakeRedis } from './fake-redis.mjs';
import { scryptSync } from 'node:crypto';

globalThis.window = globalThis;
for (const f of ['words.js', 'words-a2.js', 'words-b1.js', 'grammar.js', 'start.js']) new Function(readFileSync(f, 'utf8'))();
const merge = globalThis.PuenteMerge;
const words = [...window.SESSIONS, ...window.SESSIONS_A2, ...window.SESSIONS_B1].flatMap(s => s.w.trim().split('\n')).map(l => l.split('|')[0]);
const insights = [...window.GRAMMAR, ...window.START].map(g => g.id);

// Progress is stored under the Spanish word and the insight id. progress-keys.json lists every one ever published.
test('no word or insight that holds progress was removed or renamed', () => {
  const file = 'test/progress-keys.json', known = JSON.parse(readFileSync(file, 'utf8'));
  const renamed = new Map(new Function('return ' + readFileSync('index.html', 'utf8').match(/const RENAMED = (\[\[.*\]\]);/)[1])());
  const W = new Set(words), G = new Set(insights);
  for (const w of known.words) assert.ok(W.has(w) || W.has(renamed.get(w)), `"${w}" is gone, so learners lose their progress on it. Put it back, or add ['${w}', 'new spelling'] to RENAMED in index.html.`);
  for (const g of known.insights) assert.ok(G.has(g), `insight "${g}" is gone, so learners lose it.`);
  if (process.env.UPDATE_KEYS) {
    const all = (a, b) => [...new Set([...a, ...b])].sort();
    return writeFileSync(file, JSON.stringify({ words: all(known.words, words), insights: all(known.insights, insights) }, null, 1) + '\n');
  }
  const add = [...words.filter(w => !known.words.includes(w)), ...insights.filter(g => !known.insights.includes(g))];
  assert.equal(add.length, 0, `New: ${add.slice(0, 5).join(', ')}. Run "npm run keys" to protect them.`);
});

// A learner who has done the whole course.
const full = () => ({
  w: Object.fromEntries(words.map((w, i) => [w, { b: 1 + i % 3, d: '2026-12-01', due: '2026-12-15', u: 1000 + i }])),
  days: ['2026-12-01', '2026-12-02'], goals: ['2026-12-02'], got: ['s3', 'w50'], ms: { s: [3], p: [10, 'A2:10'] },
  g: Object.fromEntries(insights.map(k => [k, true])), best: { mA1: 21.4, lA1: 33 }, today: { d: '2026-12-02', n: 12 },
  cert: { score: 47, date: '2026-12-02' }, certs: { A2: { score: 45, date: '2026-12-02' } },
  fav: ['hola'], bx: { hola: 2 }, bu: { hola: 99 }, name: 'Ana', lv: 'B1', at: 5000
});
const strip = x => { const y = structuredClone(x); delete y.tab; delete y.sync; return y; };

const setup = () => { const kv = fakeRedis(); return { kv, sync: makeHandlers({ kv, verify: async () => { throw new Error('not Farcaster'); } }), account: makeAccount({ kv }) }; };
const req = (body, token) => new Request('https://x/api', { method: 'POST', headers: { 'x-forwarded-for': '1.2.3.4', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) });
const call = async (h, body, token) => { const r = await h.POST(req(body, token)); return { status: r.status, ...(await r.json()) }; };
const PW = 'a test password';

test('combining progress keeps every field, in both directions', () => {
  const s = full();
  assert.deepEqual(strip(merge(s, {})), merge(merge(s, {}), s));
  for (const out of [merge(s, {}), merge({}, s), merge(s, s)]) {
    for (const k of Object.keys(s)) assert.deepEqual(out[k], s[k], k);
  }
});

test('creating an account moves all current progress into it, and another device gets it', async () => {
  const { sync, account } = setup(), s = full();
  const a = await call(account, { action: 'create', name: 'Ana_1', password: PW });
  assert.equal(a.status, 200); assert.equal(a.name, 'ana_1');
  await call(sync, s, a.token);
  const phone = await call(account, { action: 'login', name: '@ANA_1', password: PW });
  const { state } = await call(sync, {}, phone.token);
  for (const k of Object.keys(s)) assert.deepEqual(state[k], s[k], k);
});

test('signing in on a device that has its own progress keeps both', async () => {
  const { sync, account } = setup(), w = u => ({ b: 1, d: '2026-12-01', due: '2026-12-02', u });
  const { token } = await call(account, { action: 'create', name: 'ana', password: PW });
  await call(sync, { w: { hola: w(1) } }, token);
  const { state } = await call(sync, { w: { gracias: w(2) } }, token);
  assert.deepEqual(Object.keys(state.w).sort(), ['gracias', 'hola']);
});

test('accounts are separate, and a taken username cannot be taken over', async () => {
  const { sync, account } = setup();
  const a = await call(account, { action: 'create', name: 'ana', password: PW }), b = await call(account, { action: 'create', name: 'ben', password: PW });
  await call(sync, full(), a.token);
  assert.deepEqual((await call(sync, {}, b.token)).state.w, {});
  assert.equal((await call(account, { action: 'create', name: 'ana', password: 'another password' })).status, 409);
  assert.equal((await call(account, { action: 'login', name: 'ana', password: PW })).status, 200);
});

test('wrong passwords, forged tokens and signed-out tokens are refused, and guessing is limited', async () => {
  const { sync, account } = setup();
  const { token } = await call(account, { action: 'create', name: 'ana', password: PW });
  assert.equal((await call(sync, {}, 'acc_forged')).status, 401);
  await call(account, { action: 'logout' }, token);
  assert.equal((await call(sync, {}, token)).status, 401);
  for (let i = 0; i < 10; i++) assert.equal((await call(account, { action: 'login', name: 'ana', password: 'wrong' + i })).status, 401);
  assert.equal((await call(account, { action: 'login', name: 'ana', password: PW })).status, 429);
});

test('a recovery code sets a new password, keeps the progress and signs other devices out', async () => {
  const { sync, account } = setup();
  const a = await call(account, { action: 'create', name: 'ana', password: PW });
  await call(sync, full(), a.token);
  assert.equal((await call(account, { action: 'reset', name: 'ana', code: 'WRONG', password: 'new password' })).status, 401);
  const r = await call(account, { action: 'reset', name: 'ana', code: a.code.toLowerCase().replace(/-/g, ' '), password: 'new password' });
  assert.equal(r.status, 200); assert.notEqual(r.code, a.code);
  assert.equal((await call(sync, {}, a.token)).status, 401);
  assert.equal(Object.keys((await call(sync, {}, r.token)).state.w).length, words.length);
  assert.equal((await call(account, { action: 'login', name: 'ana', password: PW })).status, 401);
});

test('passwords, recovery codes and tokens are never stored as they are', async () => {
  const { kv, account } = setup();
  const a = await call(account, { action: 'create', name: 'ana', password: PW });
  const all = JSON.stringify([...kv.db]);
  for (const secret of [PW, a.code, a.code.replace(/-/g, ''), a.token]) assert.ok(!all.includes(secret));
});

test('deleting an account needs the password and erases the account and its progress', async () => {
  const { kv, sync, account } = setup();
  const a = await call(account, { action: 'create', name: 'ana', password: PW });
  await call(sync, full(), a.token);
  assert.equal((await call(account, { action: 'delete', name: 'ana', password: 'wrong' })).status, 401);
  assert.equal((await call(account, { action: 'delete', name: 'ana', password: PW })).status, 200);
  assert.equal((await call(sync, full(), a.token)).status, 401);
  assert.deepEqual([...kv.db.keys()].filter(k => /^[up]:/.test(k)), []);
});

test('an email address works as a sign-in name, in any letter case', async () => {
  const { account } = setup();
  assert.equal((await call(account, { action: 'create', name: 'Learner@Example.com', password: PW })).name, 'learner@example.com');
  assert.equal((await call(account, { action: 'login', name: 'learner@example.com', password: PW })).status, 200);
  for (const bad of ['a@b', 'a b@example.com', 'x|y@example.com', '']) assert.equal((await call(account, { action: 'create', name: bad, password: PW })).status, 400);
});

test('a recovery code works once, even when it is used twice at the same moment', async () => {
  const { kv, account } = setup(), a = await call(account, { action: 'create', name: 'ana', password: PW });
  const two = await Promise.all(['first password', 'second password'].map(password => call(account, { action: 'reset', name: 'ana', code: a.code, password })));
  assert.deepEqual(two.map(r => r.status).sort(), [200, 401]);
  const b = two.find(r => r.status === 200);
  const [gone, reset] = await Promise.all([call(account, { action: 'delete', name: 'ana', password: two[0] === b ? 'first password' : 'second password' }), call(account, { action: 'reset', name: 'ana', code: b.code, password: 'third password' })]);
  assert.deepEqual([gone.status, reset.status].sort(), [200, 401]);
  assert.equal(kv.db.has('u:ana'), reset.status === 200); // a deleted account never comes back
});

test('an account from before the stronger password hash signs in, is upgraded and keeps its devices', async () => {
  const { kv, sync, account } = setup(), a = await call(account, { action: 'create', name: 'ana', password: PW });
  const u = JSON.parse(kv.db.get('u:ana').j); delete u.k; u.hash = scryptSync(PW, u.salt, 32).toString('hex');
  kv.db.set('u:ana', { j: JSON.stringify(u) });
  await call(sync, full(), a.token);
  assert.equal((await call(account, { action: 'login', name: 'ana', password: 'wrong password' })).status, 401);
  assert.equal((await call(account, { action: 'login', name: 'ana', password: PW })).status, 200);
  const now = JSON.parse(kv.db.get('u:ana').j);
  assert.equal(now.k, 2); assert.notEqual(now.hash, u.hash); assert.equal(now.id, u.id); assert.equal(now.code, u.code);
  assert.equal((await call(account, { action: 'login', name: 'ana', password: PW })).status, 200);
  assert.equal(Object.keys((await call(sync, {}, a.token)).state.w).length, words.length);
});
