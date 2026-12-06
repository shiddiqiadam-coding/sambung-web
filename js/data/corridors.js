/* Koridor antarkota: jadwal dan tarif kereta, bus, travel (data simulasi). */
const COR = {
  mlg: {
    tr: {
      n: 'Kereta lokal Surabaya–Malang',
      to: 'Stasiun Malang',
      min: 135,
      p: 12000,
      dep: ['05:45', '07:20', '09:05', '12:30', '15:15', '18:00'],
    },
    bs: { n: 'Bus patas Surabaya–Malang', to: 'Terminal Arjosari', min: 115, p: 30000, every: 20 },
    tv: { min: 160, p: 100000, dep: ['06:00', '08:00', '10:00', '13:00', '16:00', '19:00'] },
  },
  blt: {
    tr: {
      n: 'Kereta lokal Surabaya–Blitar',
      to: 'Stasiun Blitar',
      min: 255,
      p: 12000,
      dep: ['05:45', '09:05', '15:15'],
    },
    bs: { n: 'Bus Surabaya–Blitar', to: 'Terminal Patria', min: 240, p: 40000, every: 30 },
    tv: { min: 240, p: 120000, dep: ['06:00', '09:00', '13:00', '17:00'] },
  },
  mdn: {
    tr: {
      n: 'Kereta ekonomi Surabaya–Madiun',
      to: 'Stasiun Madiun',
      min: 165,
      p: 62000,
      dep: ['05:30', '08:15', '11:40', '16:00', '19:30'],
    },
    bs: { n: 'Bus patas Surabaya–Madiun', to: 'Terminal Purboyo', min: 195, p: 45000, every: 30 },
    tv: { min: 210, p: 130000, dep: ['06:00', '09:00', '14:00', '19:00'] },
  },
};
const CITYDEST = {
  Malang: { k: 'mlg' },
  Batu: { k: 'mlg', tvx: 30, tvp: 20000 },
  Madiun: { k: 'mdn' },
  Blitar: { k: 'blt' },
};
const HUBS = { g: 'Stasiun Surabaya Gubeng', p: 'Terminal Purabaya (Bungurasih)' };
