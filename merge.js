/* Combine two copies of a learner's progress (this device and the synced copy).
   Used by the page and by api/sync.js, so both sides agree.
   merge(local, remote): progress is never lost, device-only settings (tab, sync) come from local.
   Everything is rebuilt from known fields with checked types, so a damaged or hand-made copy can't break the page. */
(function (G) {
  const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  const arr = x => (Array.isArray(x) ? x.slice(0, 5000) : []);
  const num = x => (typeof x === 'number' && isFinite(x) && x >= 0 ? x : 0);
  const int = (x, max) => Math.min(max, Math.floor(num(x)));
  const str = (x, max = 80) => (typeof x === 'string' ? x.slice(0, max) : '');
  const DAY = /^\d{4}-\d{2}-\d{2}$/;
  const day = x => (typeof x === 'string' && DAY.test(x) ? x : '');
  const okKey = k => typeof k === 'string' && k.length > 0 && k.length <= 80 && k !== '__proto__' && k !== 'constructor' && k !== 'prototype';
  const keys = o => Object.keys(obj(o)).filter(okKey).slice(0, 5000);
  const uni = (a, b) => [...new Set([...arr(a), ...arr(b)])];
  const sorted = a => a.sort((x, y) => (String(x) < String(y) ? -1 : String(x) > String(y) ? 1 : 0)); // order-free, so every device ends up with the same text
  const set = (a, b, keep) => sorted(uni(a, b).filter(keep));

  const cleanWord = x => (x && typeof x === 'object' ? { b: int(x.b, 3), d: day(x.d), due: day(x.due), u: num(x.u) } : null);
  // One word's review record: the most recently changed wins. Old saves have no time: keep the stronger one.
  function word(a, b) {
    const A = cleanWord(a), B = cleanWord(b);
    if (!A || !B) return A || B;
    if (A.u !== B.u) return A.u > B.u ? A : B;
    if (A.b !== B.b) return A.b > B.b ? A : B;
    return A.due >= B.due ? A : B;
  }
  // A certificate: the higher score, then the earlier date.
  function cert(a, b) {
    const c = x => (x && int(x.score, 1000) && day(x.date) ? { score: int(x.score, 1000), date: day(x.date) } : null);
    const A = c(a), B = c(b);
    if (!A || !B) return A || B;
    if (A.score !== B.score) return A.score > B.score ? A : B;
    return A.date <= B.date ? A : B;
  }

  function merge(local, remote) {
    const A = obj(local), B = obj(remote), o = {};
    const newer = num(B.at) > num(A.at) ? B : A, older = newer === A ? B : A;

    const aw = obj(A.w), bw = obj(B.w); o.w = {};
    for (const k of sorted([...new Set([...keys(aw), ...keys(bw)])])) { const r = word(aw[k], bw[k]); if (r) o.w[k] = r; } // fixed order: same progress, same text on every device

    o.days = set(A.days, B.days, day);
    o.goals = set(A.goals, B.goals, day);
    o.got = set(A.got, B.got, k => okKey(k) && k.length <= 20);
    const ms = (x, keep) => set(obj(A.ms)[x], obj(B.ms)[x], keep);
    o.ms = { s: ms('s', v => num(v) > 0 && v < 100000), p: ms('p', v => (num(v) > 0 && v <= 100) || (okKey(v) && v.length <= 20)) }; // A1 milestones are plain numbers, other levels 'A2:10'
    o.g = {}; for (const k of sorted([...new Set([...keys(A.g), ...keys(B.g)])])) if (obj(A.g)[k] || obj(B.g)[k]) o.g[k] = true;

    o.best = {}; const ab = obj(A.best), bb = obj(B.best);
    for (const k of sorted([...new Set([...keys(ab), ...keys(bb)])])) {
      if (!/^[ml][A-Z]\d$/.test(k)) continue;
      const x = num(ab[k]), y = num(bb[k]);
      const v = k[0] === 'm' ? (x && y ? Math.min(x, y) : x || y) : Math.max(x, y); // m: fastest Match time, l: top Lightning score
      if (v) o.best[k] = Math.round(v * 10) / 10;
    }

    const at = obj(A.today), bt = obj(B.today), ad = day(at.d), bd = day(bt.d);
    o.today = ad === bd ? { d: ad, n: Math.max(int(at.n, 1e6), int(bt.n, 1e6)) } : ad > bd ? { d: ad, n: int(at.n, 1e6) } : { d: bd, n: int(bt.n, 1e6) };

    o.cert = cert(A.cert, B.cert);
    o.certs = {}; for (const k of sorted([...new Set([...keys(A.certs), ...keys(B.certs)])])) { if (!/^[ABC][12]$/.test(k)) continue; const c = cert(obj(A.certs)[k], obj(B.certs)[k]); if (c) o.certs[k] = c; }

    // Practice box: per word, whichever side changed it last decides (bu = when). A removal is a change too.
    const abu = obj(A.bu), bbu = obj(B.bu), abx = obj(A.bx), bbx = obj(B.bx), af = arr(A.fav).filter(okKey), bf = arr(B.fav).filter(okKey);
    o.fav = []; o.bx = {}; o.bu = {};
    for (const k of uni(uni(af, bf), uni(keys(abu), keys(bbu)))) {
      const ta = num(abu[k]), tb = num(bbu[k]);
      let inIt, n;
      if (!ta && !tb) { inIt = af.includes(k) || bf.includes(k); n = Math.max(num(abx[k]), num(bbx[k])); }
      else { const s = ta >= tb ? 'a' : 'b'; inIt = (s === 'a' ? af : bf).includes(k); n = num((s === 'a' ? abx : bbx)[k]); }
      if (ta || tb) o.bu[k] = Math.max(ta, tb);
      if (inIt) { o.fav.push(k); o.bx[k] = int(n, 3); }
    }

    o.name = str(newer.name, 60) || str(older.name, 60);
    o.lv = /^[ABC][12]$/.test(newer.lv) ? newer.lv : /^[ABC][12]$/.test(older.lv) ? older.lv : 'A1';
    o.at = Math.max(num(A.at), num(B.at));
    if ('tab' in A) o.tab = str(A.tab, 4);
    if ('sync' in A) o.sync = A.sync !== false;
    return o;
  }

  G.PuenteMerge = merge;
})(globalThis);
