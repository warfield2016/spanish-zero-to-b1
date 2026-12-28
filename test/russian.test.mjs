// The Russian explanations must stay in step with the course: same words, same order, nothing missing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

globalThis.window = globalThis;
for (const f of ['words.js', 'words-a2.js', 'words-b1.js', 'grammar.js', 'start.js', 'ru/words-a1.js', 'ru/words-a2.js', 'ru/words-b1.js', 'ru/grammar.js', 'ru/start.js']) new Function(readFileSync(f, 'utf8'))();
const levels = { A1: window.SESSIONS, A2: window.SESSIONS_A2, B1: window.SESSIONS_B1 };
const lines = s => s.w.trim().split('\n').map(l => l.split('|'));
const lessons = [...window.GRAMMAR, ...window.START];
const cyr = /[а-яё]/i;

test('every word has a Russian meaning, on the right word', () => {
  for (const [lv, en] of Object.entries(levels)) {
    const ru = window.RU[lv];
    assert.equal(ru.length, en.length, `${lv} sessions`);
    en.forEach((s, i) => {
      for (const k of ['t', 'k', 'x']) assert.ok(ru[i][k], `${lv} session ${i + 1}: ${k}`);
      const a = lines(s), b = lines(ru[i]);
      assert.deepEqual(b.map(w => w[0]), a.map(w => w[0]), `${lv} session ${i + 1}: same words in the same order`);
      b.forEach((w, j) => {
        assert.ok(cyr.test(w[1]), `${w[0]}: meaning`);
        assert.ok(w.length <= 4, `${w[0]}: too many parts`);
        assert.equal(!!w[3], !!a[j][3], `${w[0]}: example`);
      });
    });
  }
});

test('every insight and first lesson has Russian for each part the page shows', () => {
  assert.deepEqual(Object.keys(window.RU.G).sort(), lessons.map(g => g.id).sort());
  for (const g of lessons) {
    const r = window.RU.G[g.id];
    for (const k of ['t', 'k', 'x']) assert.ok(r[k], `${g.id}: ${k}`);
    assert.equal(r.ex.length, g.ex.length, `${g.id}: examples`);
    assert.equal(r.tb?.length, g.tb?.length, `${g.id}: table`);
    assert.equal(r.d.length, g.d.length, `${g.id}: drills`);
    g.d.forEach((d, i) => {
      const x = r.d[i], at = `${g.id}, drill ${i + 1}`;
      if (d.b) return assert.ok(cyr.test(x.en), `${at}: sentence`);
      assert.ok(x.why, `${at}: why`);
      if (/\(.*\)\s*$/.test(d.c) && d.c.includes('___')) assert.ok(x.h || x.c, `${at}: hint`);
      if (!d.c.includes('___')) assert.ok(cyr.test(x.c), `${at}: question`);
      if (x.o) assert.equal(x.o.length, d.o.length, `${at}: options`); // the right one is first in both
    });
  }
});

test('the first lessons are well formed', () => {
  const ids = lessons.map(g => g.id);
  assert.equal(new Set(ids).size, ids.length, 'ids are unique, because progress is stored per id');
  for (const g of window.START) {
    assert.ok(['read', 'base', 'mem'].includes(g.gr), g.id);
    for (const d of g.d) assert.ok(d.b ? d.en : d.o.length >= 2 && new Set(d.o).size === d.o.length && d.why, `${g.id}: ${d.b || d.c}`);
    for (const row of g.tb || []) assert.equal(row.length, 3, g.id);
  }
});
