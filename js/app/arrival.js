// arrival (Baru tiba)

$('#hub').innerHTML = Object.entries(HUB)
  .map(([k, v]) => `<option value="${k}">${esc(v.n)}</option>`)
  .join('');
function renderHub() {
  const h = HUB[$('#hub').value];
  $('#hubout').innerHTML = h.d
    .map(
      ([dn, o]) =>
        `<section><h2>${esc(dn)}</h2><ul class="opts">${o.map(([m, min, p, where]) => `<li class="opt">${icon(m)}<div><b>${MODE[m].n}, ${dur(min)}</b><span>${esc(where)}</span></div><span class="p num">${rp(p)}</span></li>`).join('')}</ul>${o.some((x) => x[0] === 'angkot' || x[0] === 'becak') ? '<p class="fair"><svg aria-hidden="true"><use href="#i-check"/></svg>Tarif wajar disepakati paguyuban setempat</p>' : ''}</section>`,
    )
    .join('');
}
$('#hub').addEventListener('change', renderHub);
