/* State halaman, penyimpanan lokal, dan helper tampilan. */
let S = { from: 'its', to: 'ub', dep: '07:00', pref: 'murah', budget: 0, av: [], view: 'cards' },
  R = [],
  cur = null;
const store = {
  get(k, d) {
    try {
      return JSON.parse(localStorage.getItem('sb2_' + k)) ?? d;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('sb2_' + k, JSON.stringify(v));
    } catch (e) {}
  },
};
const wide = matchMedia('(min-width:68.76rem)');
const icon = (m) => `<svg class="mi" aria-hidden="true"><use href="#m-${MODE[m].i}"/></svg>`;
