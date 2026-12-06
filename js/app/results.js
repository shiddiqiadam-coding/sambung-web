// results: urutan, kartu jalur, tabel, form pencarian
function roles(r) {
  const mv = r.legs.filter((l) => !l.wait);
  const mi = Math.max(
    0,
    mv.findIndex((l) => MAIN.includes(l.m)),
  );
  mv.forEach((l, i) => (l.role = i < mi ? 'first' : i === mi ? 'main' : 'last'));
  return r;
}

const PREF = {
  murah: ['cost', 'Termurah'],
  cepat: ['mins', 'Tercepat'],
  nyaman: ['cf', 'Ternyaman'],
  transit: ['tr', 'Sedikit transit'],
};
function rank() {
  let list = R.filter((r) => !r.modes.some((m) => S.av.includes(m)));
  const key = PREF[S.pref][0],
    dir = key === 'cf' ? -1 : 1;
  list.sort((a, b) => {
    const oa = S.budget && a.cost > S.budget,
      ob = S.budget && b.cost > S.budget;
    if (oa !== ob) return oa ? 1 : -1;
    return dir * (a[key] - b[key]) || a.mins - b.mins;
  });
  return list;
}
function badges(r, list) {
  const t = [];
  const ok2 = list.filter((x) => !S.budget || x.cost <= S.budget);
  const pool = ok2.length ? ok2 : list;
  if (r.cost === Math.min(...pool.map((x) => x.cost))) t.push(['murah', 'Termurah']);
  if (r.arr === Math.min(...pool.map((x) => x.arr))) t.push(['cepat', 'Tercepat']);
  if (r.cf === Math.max(...pool.map((x) => x.cf))) t.push(['nyaman', 'Ternyaman']);
  if (S.budget && r.cost > S.budget) t.push(['over', 'Melebihi budget']);
  return t;
}
function track(r) {
  const mv = r.legs.filter((l) => !l.wait);
  let h = `<div class="trk"><span class="tt num">${clk(tm(S.dep))}</span><div class="ln" aria-hidden="true"><b class="nd ${mv[0].role}"></b>`;
  let k = 0;
  for (const l of r.legs) {
    if (l.wait) {
      h += `<span class="sg w" style="flex-grow:${l.wait}"></span>`;
      continue;
    }
    h += `<span class="sg ${l.role}" style="flex-grow:${l.min}">${icon(l.m)}</span>`;
    k++;
    h += k < mv.length ? `<b class="nd ${mv[k].role}"></b>` : `<b class="nd end"></b>`;
  }
  return h + `</div><span class="tt num">${clk(r.arr)}</span></div>`;
}
const mainOp = (r) => {
  const m = r.legs.find((l) => l.role === 'main');
  return m ? m.op || MODE[m.m].n : '';
};
const modeText = (r) => r.modes.map((m) => MODE[m].n).join(', ');

function render() {
  const list = rank(),
    out = $('#out');
  const Op = getP(S.from),
    Dp = getP(S.to);
  $('#res-t').textContent = `${Op ? Op.n : '?'} ke ${Dp ? Dp.n : '?'}`;
  if (!ok(S.from, S.to)) {
    $('#res-s').textContent =
      Op && Dp ? `${Op.city} ke ${Dp.city}: belum ada data rute` : 'Pilih titik berangkat dan tujuan';
    const fromId = Op && Op.city === 'Surabaya' && Op.g !== undefined ? Op.id : 'sby';
    out.innerHTML = `<div class="empty"><p>${Op && Dp && Op.id === Dp.id ? 'Titik berangkat dan tujuan sama. Pilih tujuan yang berbeda.' : `Rute ${esc(Op ? Op.city : '')} ke ${esc(Dp ? Dp.city : '')} belum masuk prototipe. Saat ini rute tersedia dari Surabaya ke Malang, Batu, Madiun, dan Blitar. Coba salah satu:`}</p><div class="sug">${['ub', 'jtp2', 'unipma', 'bungkarno'].map((d) => `<button type="button" class="sbtn" data-q="${fromId},${d}">${esc(PL[fromId].n)} ke ${esc(PL[d].n)}</button>`).join('')}</div></div>`;
    showDetail(null);
    return;
  }
  $('#res-s').textContent =
    `${Op.city} ke ${Dp.city}, ${list.length} kombinasi, berangkat ${S.dep.replace(':', '.')}${Op.est || Dp.est ? ', jarak alamat diestimasi' : ''}`;
  if (!list.length) {
    out.innerHTML = `<div class="empty"><p>Semua kombinasi memakai moda yang kamu hindari. Lepas salah satu pilihan di Hindari.</p></div>`;
    showDetail(null);
    return;
  }
  if (S.view === 'cards') {
    out.innerHTML = `<ol class="list">${list
      .map((r, i) => {
        const over = S.budget && r.cost > S.budget;
        return `<li><button type="button" class="row${over ? ' over' : ''}" data-id="${r.id}" aria-current="${cur && cur.id === r.id}">
   <span class="cost"><b class="num">${rp(r.cost)}</b><span class="num">${dur(r.mins)}</span><span>${r.tr ? r.tr + ' transit' : 'Tanpa transit'}</span></span>
   <span class="body"><span class="tags">${i === 0 && !over ? '<span class="tag rec">Pilihan Sambung</span>' : ''}${badges(
     r,
     list,
   )
     .map(([c, t]) => `<span class="tag ${c}">${t}</span>`)
     .join('')}</span>
   ${track(r)}<span class="op"><b>${esc(mainOp(r))}</b><span class="vh">: ${esc(modeText(r))}</span></span></span>
  </button></li>`;
      })
      .join('')}</ol>`;
  } else {
    out.innerHTML = `<table class="stack"><thead><tr><th>Moda</th><th>Jadwal</th><th class="r">Durasi</th><th class="r">Biaya</th><th class="r">Transit</th><th class="r">Kenyamanan</th></tr></thead><tbody>${list.map((r) => `<tr data-id="${r.id}" tabindex="0"><td data-l="Moda"><span class="modes">${r.modes.map((m) => icon(m)).join('')}<span class="vh">${esc(modeText(r))}</span></span></td><td data-l="Jadwal" class="num">${clk(tm(S.dep))} sampai ${clk(r.arr)}</td><td data-l="Durasi" class="r num">${dur(r.mins)}</td><td data-l="Biaya" class="r num"><b>${rp(r.cost)}</b></td><td data-l="Transit" class="r num">${r.tr}</td><td data-l="Kenyamanan" class="r num">${r.cf.toFixed(1)} dari 5</td></tr>`).join('')}</tbody></table>`;
  }
  if (wide.matches) {
    const keep = cur && list.find((r) => r.id === cur.id);
    showDetail(keep || list[0], false);
  }
}

function search(push = true) {
  R = build(S.from, S.to, tm(S.dep)).map(roles);
  cur = null;
  render();
  if (push && R.length) {
    const h = store.get('hist', []).filter((x) => !(x.from === S.from && x.to === S.to));
    h.unshift({ from: S.from, to: S.to, dep: S.dep, pref: S.pref });
    store.set('hist', h.slice(0, 6));
  }
}
function readForm() {
  S.dep = $('#dep').value || '07:00';
  S.pref = $('input[name=pref]:checked').value;
  S.budget = +$('#budget').value;
  S.av = $$('input[name=av]:checked').map((x) => x.value);
}
function writeForm() {
  $('#dep').value = S.dep;
  $('#p' + (['murah', 'cepat', 'nyaman', 'transit'].indexOf(S.pref) + 1)).checked = true;
  showPlaces();
}
$('#f').addEventListener('submit', (e) => {
  e.preventDefault();
  readForm();
  search();
  if (!wide.matches) $('.rhead').scrollIntoView({ behavior: 'smooth' });
});
$$('input[name=pref],input[name=av],#budget').forEach((x) =>
  x.addEventListener('change', () => {
    readForm();
    render();
  }),
);
$('#swap').addEventListener('click', () => {
  const f = S.from;
  S.from = S.to;
  S.to = f;
  readForm();
  showPlaces();
  search();
});
const go = (q) => {
  const [o, d] = q.split(',');
  S.from = o;
  S.to = d;
  writeForm();
  search();
};
$$('.quick button').forEach((b) =>
  b.addEventListener('click', () => {
    go(b.dataset.q);
    $('.rhead').scrollIntoView({ behavior: 'smooth' });
  }),
);
$('#vc').addEventListener('click', () => {
  S.view = 'cards';
  $('#vc').setAttribute('aria-pressed', 'true');
  $('#vt').setAttribute('aria-pressed', 'false');
  render();
});
$('#vt').addEventListener('click', () => {
  S.view = 'table';
  $('#vt').setAttribute('aria-pressed', 'true');
  $('#vc').setAttribute('aria-pressed', 'false');
  render();
});
$('#out').addEventListener('click', (e) => {
  const q = e.target.closest('[data-q]');
  if (q) {
    go(q.dataset.q);
    return;
  }
  const el = e.target.closest('[data-id]');
  if (el) openRoute(el.dataset.id);
});
$('#out').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const el = e.target.closest('tr[data-id]');
    if (el) openRoute(el.dataset.id);
  }
});
