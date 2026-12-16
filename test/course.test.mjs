import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

globalThis.window = globalThis;
for (const f of ['words.js', 'words-a2.js', 'words-b1.js', 'grammar.js']) new Function(readFileSync(f, 'utf8'))();
const { makeHandlers } = await import('../api/_core.js');

const levels = { A1: window.SESSIONS, A2: window.SESSIONS_A2, B1: window.SESSIONS_B1 };
const lines = s => s.w.trim().split('\n');
const words = Object.values(levels).flat().flatMap(lines).map(l => l.split('|'));

test('every word has Spanish and English, and every example has a translation', () => {
  for (const w of words) assert.ok(w[0] && w[1] && w.length <= 5 && !w[3] === !w[4], w.join('|'));
});

test('Spanish words are unique, because progress is stored per word', () => {
  const seen = new Set();
  for (const [es] of words) { assert.ok(!seen.has(es), `duplicate: ${es}`); seen.add(es); }
});

test('the counts in the README and Farcaster listing are right', () => {
  const sessions = Object.values(levels).flat().length;
  for (const f of ['README.md', 'manifests/spanish-zero-to-b1.json']) {
    assert.ok(readFileSync(f, 'utf8').includes(words.length.toLocaleString('en-US') + ' '), `${f}: ${words.length} words`);
  }
  const readme = readFileSync('README.md', 'utf8');
  assert.ok(readme.includes(`${sessions} sessions`) || readme.includes(`${sessions} short sessions`), `${sessions} sessions`);
  assert.ok(readme.includes(`${window.GRAMMAR.length} `), `${window.GRAMMAR.length} insights`);
});

test('every audio clip in the index exists', () => {
  for (const k of JSON.parse(readFileSync('audio/index.json', 'utf8'))) assert.ok(existsSync(`audio/${k}.m4a`), k);
});

// A stand-in for Redis with the same compare-and-set rule.
function fakeRedis() {
  const db = {};
  return async ([cmd, ...a]) => {
    if (cmd === 'HMGET') return [db[a[0]]?.rev, db[a[0]]?.s];
    if (cmd === 'DEL') return delete db[a[0]];
    if (a[2].startsWith('rl:')) return 1;
    const [, , key, rev, next, s] = a;
    if ((db[key]?.rev || '0') !== rev) return 0;
    db[key] = { rev: next, s };
    return 1;
  };
}
const post = (body, token = 'ok') => new Request('https://x/api/sync', { method: 'POST', headers: token ? { authorization: `Bearer ${token}` } : {}, body: JSON.stringify(body) });
const verify = async t => { if (t !== 'ok') throw new Error('bad token'); return 1; };

test('syncing two devices keeps the progress of both', async () => {
  const api = makeHandlers({ verify, kv: fakeRedis() });
  const w = (b, u) => ({ b, d: '2026-12-01', due: '2026-12-02', u });
  await api.POST(post({ w: { hola: w(1, 10) }, days: ['2026-12-01'] }));
  const { state } = await (await api.POST(post({ w: { gracias: w(2, 20) }, days: ['2026-12-02'] }))).json();
  assert.deepEqual(Object.keys(state.w).sort(), ['gracias', 'hola']);
  assert.deepEqual(state.days, ['2026-12-01', '2026-12-02']);
});

test('sync refuses requests without a valid sign-in', async () => {
  const api = makeHandlers({ verify, kv: fakeRedis() });
  assert.equal((await api.POST(post({}, ''))).status, 401);
  assert.equal((await api.POST(post({}, 'forged'))).status, 401);
});
