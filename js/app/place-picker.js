// place picker
const KICON = {
  station: '<svg aria-hidden="true"><use href="#m-train"/></svg>',
  terminal: '<svg aria-hidden="true"><use href="#m-bus"/></svg>',
  campus: '<svg aria-hidden="true"><use href="#i-cap"/></svg>',
  airport: '<svg aria-hidden="true"><use href="#i-plane"/></svg>',
  place: '<svg aria-hidden="true"><use href="#i-pin"/></svg>',
  city: '<svg aria-hidden="true"><use href="#i-pin"/></svg>',
  addr: '<svg aria-hidden="true"><use href="#i-pin"/></svg>',
  recent: '<svg aria-hidden="true"><use href="#i-clock"/></svg>',
};
const sub = (p) =>
  p.kind === 'addr'
    ? `${p.city}, alamat belum terpetakan`
    : `${p.area ? p.area + ', ' : ''}${p.city}${PROVOF[p.city] ? ', ' + PROVOF[p.city] : ''}`;
const short = (p) =>
  p.kind === 'addr'
    ? `${p.city}, alamat estimasi`
    : `${p.area && p.kind !== 'city' ? p.area + ', ' : ''}${p.city}`;
const getP = (id) => {
  if (PL[id]) return PL[id];
  const m = /^addr:(from|to):([^:]+):(.+)$/.exec(id || '');
  return m ? addrPlace(m[3], m[2], m[1]) : null;
};
const showPlaces = () => {
  const o = getP(S.from),
    d = getP(S.to);
  $('#fromN').textContent = o ? o.n : 'Pilih titik';
  $('#fromP').textContent = o ? short(o) : '';
  $('#toN').textContent = d ? d.n : 'Pilih tujuan';
  $('#toP').textContent = d ? short(d) : '';
};
let pkSide = 'from',
  pkKind = '',
  pkLast = null;
const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function pkRender() {
  const q = norm((pkSide === 'from' ? $('#qFrom') : $('#qTo')).value.trim());
  const L = $('#pkL');
  const cur = getP(pkSide === 'from' ? S.from : S.to);
  const baseCity = cur ? cur.city : pkSide === 'from' ? 'Surabaya' : 'Malang';
  const item = (p, extra) =>
    `<button type="button" class="pk-i" data-pid="${esc(p.id)}"><span class="ic">${KICON[extra || p.kind] || KICON.place}</span><span><b>${esc(p.n)}</b><span>${esc(sub(p))}</span></span></button>`;
  const all = Object.values(PL).filter((p) => p.kind !== 'addr');
  let h = '';
  if (!q) {
    const rec = store
      .get('recentP', [])
      .map(getP)
      .filter((p) => p && (!pkKind || p.kind === pkKind))
      .slice(0, 4);
    if (rec.length) h += `<p class="pk-g">Terakhir dipilih</p>` + rec.map((p) => item(p, 'recent')).join('');
    const pop = PLACES.filter(
      (p) =>
        (pkSide === 'from' ? p.city === 'Surabaya' : p.city !== 'Surabaya') && (!pkKind || p.kind === pkKind),
    );
    h +=
      `<p class="pk-g">${pkSide === 'from' ? 'Titik berangkat di Surabaya' : 'Tujuan di koridor Jawa Timur'}</p>` +
      pop.map((p) => item(p)).join('');
    if (pkKind === 'city' || !pkKind)
      h += `<p class="pk-g">Kota lain</p><p class="pk-none">Ketik nama kota, misalnya Medan atau Semarang.</p>`;
  } else {
    const hit = all.filter(
      (p) => (!pkKind || p.kind === pkKind) && norm(p.n + ' ' + (p.area || '') + ' ' + p.city).includes(q),
    );
    hit.sort((x, y) => x.id.startsWith('city:') - y.id.startsWith('city:') || x.n.localeCompare(y.n));
    h += hit
      .slice(0, 40)
      .map((p) => item(p))
      .join('');
    const raw = (pkSide === 'from' ? $('#qFrom') : $('#qTo')).value.trim();
    h += `<p class="pk-g">Tidak ada di daftar?</p><button type="button" class="pk-i" data-addr="${esc(raw)}"><span class="ic">${KICON.addr}</span><span><b>Pakai alamat "${esc(raw)}"</b><span>Di ${esc(baseCity)}, jarak dihitung dengan estimasi</span></span></button>`;
  }
  L.innerHTML = h;
}
function pkOpen(side) {
  pkSide = side;
  pkLast = document.activeElement;
  const o = getP(S.from),
    d = getP(S.to);
  $('#qFrom').value = '';
  $('#qTo').value = '';
  $('#qFrom').placeholder = o ? o.n : 'Cari titik berangkat';
  $('#qTo').placeholder = d ? d.n : 'Cari tujuan: stasiun, kampus, alamat';
  $('#pkT').textContent = side === 'from' ? 'Berangkat dari mana?' : 'Mau ke mana?';
  $('#pick').hidden = false;
  document.body.style.overflow = 'hidden';
  pkRender();
  setTimeout(() => (side === 'from' ? $('#qFrom') : $('#qTo')).focus(), 30);
}
function pkClose() {
  $('#pick').hidden = true;
  document.body.style.overflow = '';
  if (pkLast && pkLast.focus) pkLast.focus();
}
function pkChoose(p) {
  if (pkSide === 'from') S.from = p.id;
  else S.to = p.id;
  const rec = [p.id, ...store.get('recentP', []).filter((x) => x !== p.id)].slice(0, 8);
  store.set('recentP', rec);
  showPlaces();
  if (pkSide === 'from' && !$('#qTo').value) {
    pkSide = 'to';
    $('#pkT').textContent = 'Mau ke mana?';
    $('#qFrom').value = '';
    $('#qFrom').placeholder = p.n;
    $('#qTo').focus();
    pkRender();
    return;
  }
  pkClose();
  search();
}
$('#from').addEventListener('click', () => pkOpen('from'));
$('#to').addEventListener('click', () => pkOpen('to'));
$('#qFrom').addEventListener('focus', () => {
  pkSide = 'from';
  $('#pkT').textContent = 'Berangkat dari mana?';
  pkRender();
});
$('#qTo').addEventListener('focus', () => {
  pkSide = 'to';
  $('#pkT').textContent = 'Mau ke mana?';
  pkRender();
});
$('#qFrom').addEventListener('input', pkRender);
$('#qTo').addEventListener('input', pkRender);
$$('.pk-chips button').forEach((b) =>
  b.addEventListener('click', () => {
    pkKind = b.dataset.k;
    $$('.pk-chips button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    pkRender();
  }),
);
$('#pkL').addEventListener('click', (e) => {
  const b = e.target.closest('[data-pid]');
  if (b) {
    pkChoose(getP(b.dataset.pid));
    return;
  }
  const a = e.target.closest('[data-addr]');
  if (a && a.dataset.addr) {
    const cur = getP(pkSide === 'from' ? S.from : S.to);
    pkChoose(addrPlace(a.dataset.addr, cur ? cur.city : pkSide === 'from' ? 'Surabaya' : 'Malang', pkSide));
  }
});
$('#pkX').addEventListener('click', pkClose);
$('#pick').addEventListener('click', (e) => {
  if (e.target.id === 'pick') pkClose();
});
$('#pick').addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    e.stopPropagation();
    pkClose();
  }
  if (e.key === 'Enter' && e.target.matches('input')) {
    const f = $('#pkL [data-pid],#pkL [data-addr]');
    if (f) {
      e.preventDefault();
      f.click();
    }
  }
});
