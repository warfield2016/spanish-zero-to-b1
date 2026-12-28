// Sync endpoint logic, kept free of real network calls so it can be tested.
// verify(token, request) -> fid, kv(command array) -> Redis reply.
import '../merge.js';
import { isAccountToken, whoIs } from './_account.js';
const merge = globalThis.PuenteMerge;

// Store only if nobody else wrote since we read (compare-and-set on rev).
const CAS = "if (redis.call('HGET', KEYS[1], 'rev') or '0') == ARGV[1] then redis.call('HSET', KEYS[1], 'rev', ARGV[2], 's', ARGV[3]) return 1 end return 0";
const MAX = 600000;
// At most LIMIT syncs per account per minute (the app sends a few a minute at most), so nobody can drain the store's quota.
const RL = "local n = redis.call('INCR', KEYS[1]) if n == 1 then redis.call('EXPIRE', KEYS[1], 60) end return n";
const LIMIT = 40;
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export function makeHandlers({ verify, kv }) {
  async function who(request) {
    if (!kv) return { res: json({ error: 'sync is not set up' }, 503) };
    const h = request.headers.get('authorization') || '';
    const token = h.startsWith('Bearer ') ? h.slice(7) : '';
    if (!token) return { res: json({ error: 'sign in needed' }, 401) };
    if (isAccountToken(token)) { // signed in with a username
      const a = await whoIs(kv, token);
      if (!a) return { res: json({ error: 'sign in needed' }, 401) };
      if (+(await kv(['EVAL', RL, '1', 'rl:u' + a.id])) > LIMIT) return { res: json({ error: 'slow down' }, 429) };
      return { key: 'p:u' + a.id };
    }
    let fid;
    try { fid = await verify(token, request); if (!fid || !/^\d{1,12}$/.test(String(fid))) throw 0; }
    catch (e) { return { res: json({ error: 'sign in needed' }, 401) }; }
    if (+(await kv(['EVAL', RL, '1', 'rl:' + fid])) > LIMIT) return { res: json({ error: 'slow down' }, 429) };
    return { key: 'p:' + fid };
  }

  // POST: send this device's progress, get back the combined progress from every device.
  async function POST(request) {
    const w = await who(request); if (w.res) return w.res;
    const text = await request.text();
    if (text.length > MAX) return json({ error: 'too big' }, 413);
    let incoming; try { incoming = JSON.parse(text); } catch (e) { return json({ error: 'bad body' }, 400); }
    if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) return json({ error: 'bad body' }, 400);
    for (let i = 0; i < 4; i++) {
      const [rev, s] = (await kv(['HMGET', w.key, 'rev', 's'])) || [];
      let stored = {}; try { stored = s ? JSON.parse(s) : {}; } catch (e) {}
      const merged = merge(incoming, stored); delete merged.tab; delete merged.sync;
      const out = JSON.stringify(merged);
      if (out === s) return json({ state: merged });
      if (out.length > MAX) return json({ error: 'too big' }, 413);
      const ok = await kv(['EVAL', CAS, '1', w.key, rev || '0', String((+rev || 0) + 1), out]);
      if (+ok === 1) return json({ state: merged });
    }
    return json({ error: 'busy, try again' }, 409);
  }

  // DELETE: erase the synced copy (this device keeps its own).
  async function DELETE(request) {
    const w = await who(request); if (w.res) return w.res;
    await kv(['DEL', w.key]);
    return json({ ok: true });
  }

  return { POST, DELETE };
}
