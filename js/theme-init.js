/* Sets light mode before first paint; the switch in js/app/theme.js changes it. */
{
  const d = document.documentElement;
  d.classList.add('js');
  let t = 'light';
  try {
    t = localStorage.getItem('sb2_theme') === '"dark"' ? 'dark' : 'light';
  } catch (e) {}
  d.dataset.mode = t;
}
