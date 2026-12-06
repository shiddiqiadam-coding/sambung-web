// saved
function renderSaved() {
  const sv = store.get('saved', []);
  $('#savedout').innerHTML = sv.length
    ? sv
        .map(
          (s, i) =>
            `<div class="sv"><div><h3>${esc((getP(s.from) || { n: s.from }).n)} ke ${esc((getP(s.to) || { n: s.to }).n)}</h3><div class="m"><span class="modes">${s.modes.map((m) => icon(m)).join('')}</span><span class="num">${rp(s.cost)}</span><span class="num">${dur(s.mins)}</span><span>Berangkat ${s.dep.replace(':', '.')}</span></div></div><div class="acts"><button type="button" class="pbtn" data-open="${i}">Buka rute</button><button type="button" class="sbtn" data-del="${i}">Hapus</button></div></div>`,
        )
        .join('')
    : `<div class="empty"><p>Belum ada rute tersimpan. Buka detail sebuah rute, lalu pilih Simpan.</p><div class="sug"><a class="sbtn" href="#rencana">Cari rute</a></div></div>`;
  const h = store.get('hist', []);
  $('#histout').innerHTML = h.length
    ? h
        .map(
          (x, i) =>
            `<li><button type="button" data-h="${i}"><span><b>${esc((getP(x.from) || { n: x.from }).n)} ke ${esc((getP(x.to) || { n: x.to }).n)}</b><br><small>Berangkat ${x.dep.replace(':', '.')}, urut ${PREF[x.pref][1].toLowerCase()}</small></span><svg width="20" height="20" aria-hidden="true"><use href="#i-route"/></svg></button></li>`,
        )
        .join('')
    : '<li class="empty"><p>Belum ada pencarian.</p></li>';
}
$('#savedout').addEventListener('click', (e) => {
  const sv = store.get('saved', []);
  const o = e.target.closest('[data-open]'),
    d = e.target.closest('[data-del]');
  if (d) {
    sv.splice(+d.dataset.del, 1);
    store.set('saved', sv);
    renderSaved();
  }
  if (o) {
    const s = sv[+o.dataset.open];
    Object.assign(S, { from: s.from, to: s.to, dep: s.dep });
    writeForm();
    location.hash = 'rencana';
    search(false);
    setTimeout(() => openRoute(s.id), 80);
  }
});
$('#histout').addEventListener('click', (e) => {
  const b = e.target.closest('[data-h]');
  if (!b) return;
  const x = store.get('hist', [])[+b.dataset.h];
  Object.assign(S, x);
  writeForm();
  location.hash = 'rencana';
  search();
});
