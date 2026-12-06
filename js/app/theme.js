// theme switch
const mb = $('#mode');
function setMode(t, save) {
  document.documentElement.dataset.mode = t;
  mb.setAttribute('aria-checked', String(t === 'dark'));
  $('#modeT').textContent = t === 'dark' ? 'Gelap' : 'Terang';
  if (save) store.set('theme', t);
}
setMode(document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light');
mb.addEventListener('click', () =>
  setMode(document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark', true),
);
