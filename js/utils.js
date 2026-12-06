/* Shared helpers and transport modes. Loaded first. */
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const rp = (n) => (n === 0 ? 'Gratis' : 'Rp' + n.toLocaleString('id-ID'));
const dur = (m) => {
  const h = Math.floor(m / 60),
    r = m % 60;
  return h ? `${h} j${r ? ' ' + r + ' m' : ''}` : `${r} m`;
};
const clk = (m) => {
  const d = Math.floor(m / 1440),
    x = ((m % 1440) + 1440) % 1440;
  return (
    String(Math.floor(x / 60)).padStart(2, '0') + '.' + String(x % 60).padStart(2, '0') + (d > 0 ? ' +1' : '')
  );
};
const tm = (s) => {
  const [h, m] = s.split(':').map(Number);
  return h * 60 + m;
};
const MODE = {
  ojol: { n: 'Ojek online', i: 'ojol', cf: 3, book: false },
  train: { n: 'Kereta', i: 'train', cf: 4.2, book: true },
  bus: { n: 'Bus', i: 'bus', cf: 3.4, book: true },
  travel: { n: 'Travel', i: 'travel', cf: 4.5, book: true },
  angkot: { n: 'Angkot', i: 'angkot', cf: 2.2, book: false },
  becak: { n: 'Becak', i: 'becak', cf: 2.6, book: false },
  walk: { n: 'Jalan kaki', i: 'walk', cf: 2.4, book: false },
};
const MAIN = ['train', 'bus', 'travel'];
