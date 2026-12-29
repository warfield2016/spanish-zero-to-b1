// A stand-in for Redis with the commands the API uses, and the same rules for the two scripts.
export function fakeRedis() {
  const db = new Map(), hash = k => db.get(k) || {};
  const kv = async ([cmd, ...a]) => {
    if (cmd === 'HMGET') return a.slice(1).map(f => hash(a[0])[f] ?? null);
    if (cmd === 'HGET') return hash(a[0])[a[1]] ?? null;
    if (cmd === 'HSET') { db.set(a[0], { ...hash(a[0]), [a[1]]: a[2] }); return 1; }
    if (cmd === 'HSETNX') { if (a[1] in hash(a[0])) return 0; db.set(a[0], { ...hash(a[0]), [a[1]]: a[2] }); return 1; }
    if (cmd === 'SET') { db.set(a[0], a[1]); return 'OK'; }
    if (cmd === 'GETEX') return db.get(a[0]) ?? null;
    if (cmd === 'DEL') return a.filter(k => db.delete(k)).length;
    if (cmd !== 'EVAL') throw new Error('fake Redis has no ' + cmd);
    const [script, , key, ...args] = a;
    if (script.includes("'INCR'")) { const n = (db.get(key) || 0) + 1; db.set(key, n); return n; }
    if (script.includes("'j'")) { // change an account only if it is still the one we read
      if (hash(key).j !== args[0]) return 0;
      if (args[1]) db.set(key, { j: args[1] }); else db.delete(key);
      return 1;
    }
    if ((hash(key).rev || '0') !== args[0]) return 0; // compare-and-set
    db.set(key, { rev: args[1], s: args[2] });
    return 1;
  };
  kv.db = db;
  return kv;
}
