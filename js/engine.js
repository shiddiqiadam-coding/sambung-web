/* Mesin rute estafet: menyusun first-mile, moda utama, dan last-mile. */
const ok = (f, t) => {
  const O = PL[f],
    D = PL[t];
  return !!(O && D && O.city === 'Surabaya' && O.g !== undefined && CITYDEST[D.city] && D.lt);
};
const WAIT = { ojol: 5, angkot: 7, becak: 3, walk: 0 };
function nextDep(t, list) {
  for (let d = 0; d < 2; d++)
    for (const s of list) {
      const x = tm(s) + d * 1440;
      if (x >= t) return x;
    }
  return t;
}
function build(o, dk, t0) {
  if (!ok(o, dk)) return [];
  const O = PL[o],
    D = PL[dk],
    CD = CITYDEST[D.city],
    C = COR[CD.k],
    opts = [];
  const mk = (id, legsSpec) => {
    let t = t0,
      legs = [],
      prev = null;
    for (const L of legsSpec) {
      let st;
      if (L.m === 'train') {
        st = nextDep(t + 15, C.tr.dep);
      } else if (L.m === 'bus') {
        const ready = t + 5,
          b = tm('04:30');
        st = ready < b ? b : b + Math.ceil((ready - b) / C.bs.every) * C.bs.every;
      } else if (L.m === 'travel') {
        st = nextDep(t + 30, C.tv.dep);
      } else st = t + (WAIT[L.m] || 0);
      const w = st - t;
      if (w > 0) legs.push({ wait: w, at: t, where: prev || O.n });
      legs.push({ ...L, start: st, end: st + L.min });
      t = st + L.min;
      prev = L.to;
    }
    const move = legs.filter((l) => !l.wait),
      cost = move.reduce((a, l) => a + l.p, 0),
      mins = t - t0;
    const ride = move.reduce((a, l) => a + l.min, 0);
    const cf = move.reduce((a, l) => a + MODE[l.m].cf * l.min, 0) / ride - 0.35 * (move.length - 1);
    const sig = move.map((l) => l.m + l.from + l.to).join('|');
    if (opts.some((x) => x.sig === sig)) return;
    opts.push({
      id,
      sig,
      legs,
      cost,
      mins,
      arr: t,
      tr: move.length - 1,
      cf: Math.max(1, Math.min(5, cf)),
      modes: move.map((l) => l.m),
    });
  };
  const fm = (h) =>
    O[h]
      ? [
          {
            m: 'ojol',
            from: O.n,
            to: HUBS[h],
            min: O[h][0],
            p: O[h][1],
            note: 'Pesan ojek online dari ' + O.n + '.',
          },
        ]
      : [];
  const last = (arr, from) => {
    let f = from;
    return arr.map(([m, min, p, note, via], i) => {
      const to = i === arr.length - 1 ? D.n : via || D.n;
      const leg = { m, min, p, note, from: f, to };
      f = to;
      return leg;
    });
  };
  const tr = {
    m: 'train',
    from: HUBS.g,
    to: C.tr.to,
    min: C.tr.min,
    p: C.tr.p,
    op: C.tr.n,
    note: 'Tiket bisa dipesan lewat mitra penyedia tiket.',
  };
  const bs = {
    m: 'bus',
    from: HUBS.p,
    to: C.bs.to,
    min: C.bs.min,
    p: C.bs.p,
    op: C.bs.n,
    note: 'Bus berangkat tiap ' + C.bs.every + ' menit dari jalur patas.',
  };
  mk('A', [...fm('g'), tr, ...last(D.lt.cheap, C.tr.to)]);
  mk('B', [...fm('g'), tr, ...last(D.lt.fast, C.tr.to)]);
  mk('C', [...fm('p'), bs, ...last(D.lb.cheap, C.bs.to)]);
  mk('D', [...fm('p'), bs, ...last(D.lb.fast, C.bs.to)]);
  mk('E', [
    {
      m: 'travel',
      from: O.n,
      to: D.n,
      min: C.tv.min + (CD.tvx || 0),
      p: C.tv.p + (CD.tvp || 0),
      op: 'Travel door-to-door',
      note: 'Dijemput di ' + O.n + ', diantar sampai ' + D.n + '.',
    },
  ]);
  return opts;
}
