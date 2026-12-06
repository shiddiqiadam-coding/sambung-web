// detail
let lastFocus = null;
function showDetail(r, sheet) {
  cur = r;
  const D = r && getP(S.to),
    O = r && getP(S.from);
  $$('.row').forEach((b) => b.setAttribute('aria-current', String(!!r && b.dataset.id === r.id)));
  $('#drw').hidden = !r;
  if (!r) return;
  $('#dhead').innerHTML = `<span class="lb">${esc(O.n)}, ${esc(O.city)}</span><h2 id="dtitle">${esc(D.n)}</h2>
  <dl><div><dt>Berangkat</dt><dd class="num">${clk(tm(S.dep))}</dd></div><div><dt>Tiba</dt><dd class="num">${clk(r.arr)}</dd></div><div><dt>Total</dt><dd class="num">${rp(r.cost)}</dd></div></dl>
  <button type="button" class="x" id="dx" aria-label="Tutup detail rute"><svg aria-hidden="true"><use href="#i-x"/></svg></button>`;
  const mv = r.legs.filter((l) => !l.wait);
  let role = mv[0].role;
  $('#dbody').innerHTML =
    r.legs
      .map((l, i) => {
        if (l.wait)
          return `<li class="lg wait"><span class="t num">${clk(l.at)}</span><span class="ic0" aria-hidden="true"></span><div class="bd">Tunggu ${dur(l.wait)} di ${esc(l.where)}</div></li>`;
        role = l.role;
        const prim = l.role === 'main' && MODE[l.m].book;
        return `<li class="lg ${l.role}"><span class="t num">${clk(l.start)}</span><b class="nd ${l.role}" aria-hidden="true"></b><div class="bd"><h3>${icon(l.m)}${esc(l.op || MODE[l.m].n)}</h3><p class="fr">${esc(l.from)} ke ${esc(l.to)}</p><p class="mt num"><span>${dur(l.min)}</span><span>${rp(l.p)}</span></p>${l.note ? `<p class="tip">${esc(l.note)}</p>` : ''}${MODE[l.m].book ? `<button type="button" class="${prim ? 'pbtn' : 'sbtn'} bk" data-bk="${i}">Pesan tiket ${MODE[l.m].n.toLowerCase()}</button>` : ''}</div></li>`;
      })
      .join('') +
    `<li class="lg end"><span class="t num">${clk(r.arr)}</span><b class="nd end" aria-hidden="true"></b><div class="bd"><h3>Tiba di ${esc(D.n)}</h3><p class="mt num"><span>${dur(r.mins)}</span><span>${r.tr ? r.tr + ' transit' : 'Tanpa transit'}</span></p></div></li>`;
  const key = S.from + '-' + S.to + '-' + r.id;
  $('#bsave').setAttribute('aria-pressed', String(store.get('saved', []).some((x) => x.key === key)));
  $('#bwatch').setAttribute('aria-pressed', String(store.get('watch', []).includes(key)));
  $('#dx').addEventListener('click', closeRoute);
  if (sheet) {
    lastFocus = document.activeElement;
    $('#drw').classList.add('on');
    $('#drw').setAttribute('role', 'dialog');
    $('#drw').setAttribute('aria-modal', 'true');
    $('#scrim').classList.add('on');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('#dx').focus(), 60);
  }
}
function openRoute(id) {
  const r = R.find((x) => x.id === id);
  if (r) showDetail(r, !wide.matches);
}
function closeRoute() {
  $('#drw').classList.remove('on');
  $('#drw').removeAttribute('role');
  $('#drw').removeAttribute('aria-modal');
  $('#scrim').classList.remove('on');
  document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
$('#scrim').addEventListener('click', closeRoute);
wide.addEventListener('change', () => {
  closeRoute();
  render();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!$('#modal').hidden) $('#modal').hidden = true;
    else if ($('#drw').classList.contains('on')) closeRoute();
  }
});
$('#dbody').addEventListener('click', (e) => {
  const b = e.target.closest('[data-bk]');
  if (!b) return;
  const l = cur.legs[+b.dataset.bk];
  $('#mt').textContent = 'Pesan ' + (l.op || MODE[l.m].n);
  $('#mp').textContent =
    `${l.from} ke ${l.to}, berangkat ${clk(l.start)}, ${rp(l.p)}. Kamu diarahkan ke aplikasi mitra penyedia tiket untuk menyelesaikan pembayaran.`;
  $('#modal').hidden = false;
  $('#mo').focus();
});
$('#mc').addEventListener('click', () => ($('#modal').hidden = true));
$('#mo').addEventListener('click', () => {
  $('#modal').hidden = true;
  toast('Prototipe: tautan mitra aktif setelah kerja sama afiliasi');
});
$('#modal').addEventListener('click', (e) => {
  if (e.target.id === 'modal') $('#modal').hidden = true;
});
$('#bsave').addEventListener('click', () => {
  if (!cur) return;
  const key = S.from + '-' + S.to + '-' + cur.id;
  let sv = store.get('saved', []);
  const on = sv.some((x) => x.key === key);
  sv = on
    ? sv.filter((x) => x.key !== key)
    : [
        {
          key,
          from: S.from,
          to: S.to,
          dep: S.dep,
          id: cur.id,
          cost: cur.cost,
          mins: cur.mins,
          modes: cur.modes,
        },
        ...sv,
      ];
  store.set('saved', sv);
  $('#bsave').setAttribute('aria-pressed', String(!on));
  toast(on ? 'Rute dihapus dari Tersimpan' : 'Rute disimpan');
});
$('#bwatch').addEventListener('click', () => {
  if (!cur) return;
  const key = S.from + '-' + S.to + '-' + cur.id;
  let w = store.get('watch', []);
  const on = w.includes(key);
  w = on ? w.filter((x) => x !== key) : [...w, key];
  store.set('watch', w);
  $('#bwatch').setAttribute('aria-pressed', String(!on));
  toast(on ? 'Pantau harga dimatikan' : 'Pantau harga aktif, fitur Sambung Plus');
});
$('#bshare').addEventListener('click', async () => {
  if (!cur) return;
  const D = getP(S.to);
  const txt =
    `Rute Sambung ke ${D.n}: ` +
    cur.legs
      .filter((l) => !l.wait)
      .map((l) => `${clk(l.start)} ${MODE[l.m].n} dari ${l.from} ke ${l.to} (${rp(l.p)})`)
      .join('; ') +
    `. Total ${rp(cur.cost)}, tiba ${clk(cur.arr)}.`;
  try {
    await navigator.clipboard.writeText(txt);
    toast('Ringkasan rute disalin');
  } catch (e) {
    toast('Tidak bisa menyalin di tampilan ini');
  }
});
let tt;
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove('on'), 2600);
}
