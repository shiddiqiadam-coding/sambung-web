// router
function route() {
  const v = (location.hash || '#beranda').slice(1);
  const okv = ['beranda', 'rencana', 'tiba', 'tersimpan', 'plus'].includes(v) ? v : 'beranda';
  $$('[data-view]').forEach((s) => (s.hidden = s.id !== 'v-' + okv));
  $$('[data-v]').forEach((a) =>
    a.dataset.v === okv ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'),
  );
  if (okv === 'tersimpan') renderSaved();
  if (okv === 'tiba') renderHub();
  closeRoute();
  scrollTo(0, 0);
}
addEventListener('hashchange', route);

// first render
writeForm();
search(false);
route();
