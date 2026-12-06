/* Titik berangkat dan tujuan (data simulasi). g/p = [menit, tarif ojek] ke Stasiun Gubeng / Terminal Purabaya.
   lt/lb = leg last-mile dari stasiun / terminal: [moda, menit, tarif, catatan, titik antara?]. */
// origin places (Surabaya): g/p = [menit, tarif ojek] ke Stasiun Gubeng / Terminal Purabaya; null = sudah di titik itu
const o_ = (min, km) => [min, Math.max(10000, Math.round((km * 2500) / 1000) * 1000)];
// destination places: lt = dari stasiun, lb = dari terminal; tiap leg [moda, menit, tarif, catatan, nama titik antara?]
const W = (min, n) => ['walk', min, 0, n];
const L1 = (m, min, p, n) => [[m, min, p, n]];
const PLACES = [
  {
    id: 'sby',
    n: 'Pusat Kota Surabaya',
    kind: 'city',
    city: 'Surabaya',
    area: 'Genteng',
    g: [12, 11000],
    p: [35, 33000],
  },
  {
    id: 'gubeng',
    n: 'Stasiun Surabaya Gubeng',
    kind: 'station',
    city: 'Surabaya',
    area: 'Gubeng',
    g: null,
    p: o_(40, 16),
  },
  {
    id: 'pasarturi',
    n: 'Stasiun Surabaya Pasar Turi',
    kind: 'station',
    city: 'Surabaya',
    area: 'Bubutan',
    g: o_(18, 5),
    p: o_(45, 18),
  },
  {
    id: 'purabaya',
    n: 'Terminal Purabaya (Bungurasih)',
    kind: 'terminal',
    city: 'Surabaya',
    area: 'Waru, Sidoarjo',
    g: o_(40, 16),
    p: null,
  },
  {
    id: 'juanda',
    n: 'Bandara Juanda',
    kind: 'airport',
    city: 'Surabaya',
    area: 'Sedati, Sidoarjo',
    g: o_(45, 20),
    p: o_(30, 12),
  },
  {
    id: 'its',
    n: 'Kampus ITS Sukolilo',
    kind: 'campus',
    city: 'Surabaya',
    area: 'Sukolilo',
    g: [25, 21000],
    p: [45, 42000],
  },
  {
    id: 'unair',
    n: 'Universitas Airlangga Kampus C',
    kind: 'campus',
    city: 'Surabaya',
    area: 'Mulyorejo',
    g: [17, 14000],
    p: [42, 39000],
  },
  {
    id: 'unesa',
    n: 'Universitas Negeri Surabaya Ketintang',
    kind: 'campus',
    city: 'Surabaya',
    area: 'Gayungan',
    g: o_(25, 8),
    p: o_(22, 7),
  },
  {
    id: 'tp',
    n: 'Tunjungan Plaza',
    kind: 'place',
    city: 'Surabaya',
    area: 'Tegalsari',
    g: [12, 11000],
    p: [35, 33000],
  },
  {
    id: 'galaxy',
    n: 'Galaxy Mall',
    kind: 'place',
    city: 'Surabaya',
    area: 'Mulyorejo',
    g: o_(20, 6),
    p: o_(40, 17),
  },
  {
    id: 'pakuwon',
    n: 'Pakuwon Mall',
    kind: 'place',
    city: 'Surabaya',
    area: 'Lakarsantri',
    g: o_(35, 14),
    p: o_(45, 19),
  },
  {
    id: 'kbs',
    n: 'Kebun Binatang Surabaya',
    kind: 'place',
    city: 'Surabaya',
    area: 'Wonokromo',
    g: o_(18, 5),
    p: o_(25, 9),
  },
  {
    id: 'soetomo',
    n: 'RSUD Dr. Soetomo',
    kind: 'place',
    city: 'Surabaya',
    area: 'Tambaksari',
    g: o_(10, 3),
    p: o_(38, 15),
  },
  // Malang
  {
    id: 'mlg',
    n: 'Alun-Alun Malang',
    kind: 'city',
    city: 'Malang',
    area: 'Klojen',
    lt: {
      cheap: [W(12, 'Sekitar 1 km lewat Jl. Kertanegara.')],
      fast: L1('becak', 8, 10000, 'Becak mangkal di depan stasiun, tarif wajar Rp10.000.'),
    },
    lb: {
      cheap: L1('angkot', 25, 5000, 'Mikrolet dari Arjosari ke arah pusat kota.'),
      fast: L1('ojol', 20, 18000, 'Pesan dari pintu keluar penumpang terminal.'),
    },
  },
  {
    id: 'stmlg',
    n: 'Stasiun Malang',
    kind: 'station',
    city: 'Malang',
    area: 'Klojen',
    lt: { cheap: [], fast: [] },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Mikrolet jalur Arjosari ke Kota Baru.'),
      fast: L1('ojol', 14, 13000, 'Pesan dari pintu keluar penumpang.'),
    },
  },
  {
    id: 'arjosari',
    n: 'Terminal Arjosari',
    kind: 'terminal',
    city: 'Malang',
    area: 'Blimbing',
    lt: {
      cheap: L1('angkot', 20, 5000, 'Mikrolet ke Arjosari dari sisi timur stasiun.'),
      fast: L1('ojol', 14, 13000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: { cheap: [], fast: [] },
  },
  {
    id: 'ub',
    n: 'Universitas Brawijaya',
    kind: 'campus',
    city: 'Malang',
    area: 'Lowokwaru',
    lt: {
      cheap: L1(
        'angkot',
        25,
        5000,
        'Naik mikrolet biru dari sisi timur stasiun, turun di gerbang Jl. Veteran.',
      ),
      fast: L1('ojol', 15, 14000, 'Titik jemput ojek online ada di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 22, 5000, 'Mikrolet jalur Arjosari–Landungsari lewat depan kampus.'),
      fast: L1('ojol', 15, 15000, 'Pesan dari pintu keluar penumpang terminal.'),
    },
  },
  {
    id: 'um',
    n: 'Universitas Negeri Malang',
    kind: 'campus',
    city: 'Malang',
    area: 'Lowokwaru',
    lt: {
      cheap: L1('angkot', 20, 5000, 'Mikrolet ke arah Jl. Semarang.'),
      fast: L1('ojol', 12, 12000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.'),
      fast: L1('ojol', 16, 15000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'matos',
    n: 'Malang Town Square',
    kind: 'place',
    city: 'Malang',
    area: 'Lowokwaru',
    lt: {
      cheap: L1('angkot', 25, 5000, 'Mikrolet ke arah Jl. Veteran.'),
      fast: L1('ojol', 14, 14000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.'),
      fast: L1('ojol', 17, 16000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  // Batu
  {
    id: 'batu',
    n: 'Alun-Alun Kota Batu',
    kind: 'city',
    city: 'Batu',
    area: 'Batu',
    lt: {
      cheap: [
        ['angkot', 30, 5000, 'Mikrolet ke Terminal Landungsari.', 'Terminal Landungsari'],
        ['angkot', 35, 6000, 'Lanjut angkot ungu jurusan Batu, turun di alun-alun.'],
      ],
      fast: L1('ojol', 45, 55000, 'Jalan menanjak, siapkan jaket.'),
    },
    lb: {
      cheap: [
        ['angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.', 'Terminal Landungsari'],
        ['angkot', 35, 6000, 'Lanjut angkot jurusan Batu.'],
      ],
      fast: L1('ojol', 40, 50000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'jtp2',
    n: 'Jatim Park 2',
    kind: 'place',
    city: 'Batu',
    area: 'Oro-Oro Ombo',
    lt: {
      cheap: [
        ['angkot', 30, 5000, 'Mikrolet ke Terminal Landungsari.', 'Terminal Landungsari'],
        ['angkot', 40, 7000, 'Angkot jurusan Batu, turun di Jl. Oro-Oro Ombo.'],
      ],
      fast: L1('ojol', 50, 60000, 'Jalan menanjak, siapkan jaket.'),
    },
    lb: {
      cheap: [
        ['angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.', 'Terminal Landungsari'],
        ['angkot', 40, 7000, 'Angkot jurusan Batu.'],
      ],
      fast: L1('ojol', 45, 55000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'angkut',
    n: 'Museum Angkut',
    kind: 'place',
    city: 'Batu',
    area: 'Pesanggrahan',
    lt: {
      cheap: [
        ['angkot', 30, 5000, 'Mikrolet ke Terminal Landungsari.', 'Terminal Landungsari'],
        ['angkot', 40, 7000, 'Angkot jurusan Batu, turun di Jl. Terusan Sultan Agung.'],
      ],
      fast: L1('ojol', 48, 58000, 'Jalan menanjak, siapkan jaket.'),
    },
    lb: {
      cheap: [
        ['angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.', 'Terminal Landungsari'],
        ['angkot', 40, 7000, 'Angkot jurusan Batu.'],
      ],
      fast: L1('ojol', 43, 53000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  // Madiun
  {
    id: 'mdn',
    n: 'Alun-Alun Madiun',
    kind: 'city',
    city: 'Madiun',
    area: 'Kartoharjo',
    lt: {
      cheap: [W(22, 'Sekitar 1,8 km lurus ke selatan lewat Jl. Pahlawan.')],
      fast: L1('becak', 10, 15000, 'Becak mangkal di depan stasiun, tarif wajar Rp15.000.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah pusat kota.'),
      fast: L1('ojol', 15, 14000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'stmdn',
    n: 'Stasiun Madiun',
    kind: 'station',
    city: 'Madiun',
    area: 'Kartoharjo',
    lt: { cheap: [], fast: [] },
    lb: {
      cheap: L1('angkot', 25, 5000, 'Halte depan terminal.'),
      fast: L1('ojol', 15, 15000, 'Parkiran selatan terminal.'),
    },
  },
  {
    id: 'unipma',
    n: 'Universitas PGRI Madiun',
    kind: 'campus',
    city: 'Madiun',
    area: 'Taman',
    lt: {
      cheap: L1('angkot', 15, 5000, 'Angkot dari depan stasiun.'),
      fast: L1('ojol', 10, 11000, 'Titik jemput di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah pusat kota.'),
      fast: L1('ojol', 14, 13000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  // Blitar
  {
    id: 'blt',
    n: 'Alun-Alun Blitar',
    kind: 'city',
    city: 'Blitar',
    area: 'Kepanjenkidul',
    lt: {
      cheap: [W(10, 'Sekitar 800 m ke arah alun-alun.')],
      fast: L1('becak', 6, 10000, 'Becak mangkal di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah pusat kota.'),
      fast: L1('ojol', 15, 15000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'stblt',
    n: 'Stasiun Blitar',
    kind: 'station',
    city: 'Blitar',
    area: 'Kepanjenkidul',
    lt: { cheap: [], fast: [] },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah stasiun.'),
      fast: L1('ojol', 14, 14000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'bungkarno',
    n: 'Makam Bung Karno',
    kind: 'place',
    city: 'Blitar',
    area: 'Sananwetan',
    lt: {
      cheap: L1('becak', 15, 15000, 'Becak dari depan stasiun, tarif wajar Rp15.000.'),
      fast: L1('ojol', 10, 12000, 'Titik jemput di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 25, 5000, 'Angkot ke arah Jl. Slamet Riyadi.'),
      fast: L1('ojol', 15, 15000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  // ---- tambahan Surabaya
  {
    id: 'wonokromo',
    n: 'Stasiun Wonokromo',
    kind: 'station',
    city: 'Surabaya',
    area: 'Wonokromo',
    g: o_(20, 6),
    p: o_(22, 8),
  },
  {
    id: 'stsbykota',
    n: 'Stasiun Surabaya Kota (Semut)',
    kind: 'station',
    city: 'Surabaya',
    area: 'Bongkaran',
    g: o_(20, 5),
    p: o_(45, 19),
  },
  {
    id: 'joyoboyo',
    n: 'Terminal Joyoboyo',
    kind: 'terminal',
    city: 'Surabaya',
    area: 'Wonokromo',
    g: o_(18, 5),
    p: o_(25, 9),
  },
  {
    id: 'perak',
    n: 'Pelabuhan Tanjung Perak',
    kind: 'terminal',
    city: 'Surabaya',
    area: 'Pabean Cantian',
    g: o_(30, 9),
    p: o_(50, 22),
  },
  {
    id: 'uinsa',
    n: 'UIN Sunan Ampel Surabaya',
    kind: 'campus',
    city: 'Surabaya',
    area: 'Wonocolo',
    g: o_(25, 9),
    p: o_(20, 7),
  },
  {
    id: 'upn',
    n: 'UPN Veteran Jawa Timur',
    kind: 'campus',
    city: 'Surabaya',
    area: 'Gunung Anyar',
    g: o_(30, 11),
    p: o_(35, 14),
  },
  {
    id: 'pens',
    n: 'Politeknik Elektronika Negeri Surabaya',
    kind: 'campus',
    city: 'Surabaya',
    area: 'Sukolilo',
    g: o_(25, 8),
    p: o_(45, 18),
  },
  {
    id: 'petra',
    n: 'Universitas Kristen Petra',
    kind: 'campus',
    city: 'Surabaya',
    area: 'Wonocolo',
    g: o_(25, 9),
    p: o_(20, 7),
  },
  {
    id: 'uc',
    n: 'Universitas Ciputra',
    kind: 'campus',
    city: 'Surabaya',
    area: 'Lakarsantri',
    g: o_(40, 17),
    p: o_(45, 20),
  },
  {
    id: 'grandcity',
    n: 'Grand City Mall',
    kind: 'place',
    city: 'Surabaya',
    area: 'Genteng',
    g: o_(8, 2),
    p: o_(35, 15),
  },
  {
    id: 'ciputraworld',
    n: 'Ciputra World Surabaya',
    kind: 'place',
    city: 'Surabaya',
    area: 'Dukuh Pakis',
    g: o_(20, 6),
    p: o_(30, 13),
  },
  {
    id: 'royal',
    n: 'Royal Plaza',
    kind: 'place',
    city: 'Surabaya',
    area: 'Wonokromo',
    g: o_(20, 6),
    p: o_(22, 8),
  },
  {
    id: 'pcm',
    n: 'Pakuwon City Mall',
    kind: 'place',
    city: 'Surabaya',
    area: 'Mulyorejo',
    g: o_(30, 11),
    p: o_(45, 20),
  },
  {
    id: 'bungkul',
    n: 'Taman Bungkul',
    kind: 'place',
    city: 'Surabaya',
    area: 'Wonokromo',
    g: o_(15, 4),
    p: o_(28, 11),
  },
  {
    id: 'tugu',
    n: 'Tugu Pahlawan',
    kind: 'place',
    city: 'Surabaya',
    area: 'Bubutan',
    g: o_(15, 4),
    p: o_(40, 17),
  },
  {
    id: 'alakbar',
    n: 'Masjid Nasional Al-Akbar',
    kind: 'place',
    city: 'Surabaya',
    area: 'Gayungan',
    g: o_(25, 10),
    p: o_(15, 6),
  },
  {
    id: 'kenjeran',
    n: 'Pantai Kenjeran',
    kind: 'place',
    city: 'Surabaya',
    area: 'Bulak',
    g: o_(30, 10),
    p: o_(50, 22),
  },
  {
    id: 'rsua',
    n: 'RS Universitas Airlangga',
    kind: 'place',
    city: 'Surabaya',
    area: 'Mulyorejo',
    g: o_(20, 7),
    p: o_(42, 18),
  },
  {
    id: 'suramadu',
    n: 'Jembatan Suramadu (sisi Surabaya)',
    kind: 'place',
    city: 'Surabaya',
    area: 'Kenjeran',
    g: o_(28, 9),
    p: o_(50, 22),
  },
  // ---- tambahan Malang
  {
    id: 'kotalama',
    n: 'Stasiun Malang Kotalama',
    kind: 'station',
    city: 'Malang',
    area: 'Sukun',
    lt: {
      cheap: L1('angkot', 20, 5000, 'Mikrolet ke arah Kotalama.'),
      fast: L1('ojol', 10, 11000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 30, 5000, 'Mikrolet ke arah Sukun.'),
      fast: L1('ojol', 20, 18000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'landungsari',
    n: 'Terminal Landungsari',
    kind: 'terminal',
    city: 'Malang',
    area: 'Dau',
    lt: {
      cheap: L1('angkot', 30, 5000, 'Mikrolet ke Terminal Landungsari.'),
      fast: L1('ojol', 20, 18000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.'),
      fast: L1('ojol', 22, 20000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'umm',
    n: 'Universitas Muhammadiyah Malang',
    kind: 'campus',
    city: 'Malang',
    area: 'Dau',
    lt: {
      cheap: [
        ['angkot', 30, 5000, 'Mikrolet ke Terminal Landungsari.', 'Terminal Landungsari'],
        ['angkot', 10, 4000, 'Angkot jurusan Batu, turun di depan kampus.'],
      ],
      fast: L1('ojol', 25, 22000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: [
        ['angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.', 'Terminal Landungsari'],
        ['angkot', 10, 4000, 'Angkot jurusan Batu, turun di depan kampus.'],
      ],
      fast: L1('ojol', 25, 22000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'polinema',
    n: 'Politeknik Negeri Malang',
    kind: 'campus',
    city: 'Malang',
    area: 'Lowokwaru',
    lt: {
      cheap: L1('angkot', 25, 5000, 'Mikrolet ke arah Jl. Soekarno Hatta.'),
      fast: L1('ojol', 15, 14000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Mikrolet jalur Arjosari–Landungsari.'),
      fast: L1('ojol', 12, 12000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'uinmlg',
    n: 'UIN Maulana Malik Ibrahim',
    kind: 'campus',
    city: 'Malang',
    area: 'Lowokwaru',
    lt: {
      cheap: L1('angkot', 25, 5000, 'Mikrolet ke arah Jl. Gajayana.'),
      fast: L1('ojol', 15, 14000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.'),
      fast: L1('ojol', 15, 14000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'mog',
    n: 'Mall Olympic Garden',
    kind: 'place',
    city: 'Malang',
    area: 'Klojen',
    lt: {
      cheap: L1('angkot', 15, 5000, 'Mikrolet ke arah Jl. Kawi.'),
      fast: L1('ojol', 8, 10000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 25, 5000, 'Mikrolet ke arah pusat kota.'),
      fast: L1('ojol', 18, 16000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'jodipan',
    n: 'Kampung Warna-Warni Jodipan',
    kind: 'place',
    city: 'Malang',
    area: 'Blimbing',
    lt: {
      cheap: [W(10, 'Sekitar 800 m dari pintu selatan stasiun.')],
      fast: L1('ojol', 5, 10000, 'Titik jemput di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Mikrolet ke arah Kota Baru.'),
      fast: L1('ojol', 15, 14000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'ijen',
    n: 'Jalan Ijen',
    kind: 'place',
    city: 'Malang',
    area: 'Klojen',
    lt: {
      cheap: L1('angkot', 15, 5000, 'Mikrolet ke arah Jl. Ijen.'),
      fast: L1('ojol', 8, 10000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 25, 5000, 'Mikrolet ke arah pusat kota.'),
      fast: L1('ojol', 17, 15000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'rssa',
    n: 'RSUD Dr. Saiful Anwar',
    kind: 'place',
    city: 'Malang',
    area: 'Klojen',
    lt: {
      cheap: L1('angkot', 15, 5000, 'Mikrolet ke arah Jl. Jaksa Agung Suprapto.'),
      fast: L1('ojol', 8, 10000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Mikrolet ke arah pusat kota.'),
      fast: L1('ojol', 15, 14000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'abd',
    n: 'Bandara Abdulrachman Saleh',
    kind: 'airport',
    city: 'Malang',
    area: 'Pakis',
    lt: {
      cheap: L1('ojol', 25, 30000, 'Belum ada angkot langsung ke bandara.'),
      fast: L1('ojol', 25, 30000, 'Titik jemput di parkiran timur stasiun.'),
    },
    lb: {
      cheap: L1('ojol', 20, 25000, 'Belum ada angkot langsung ke bandara.'),
      fast: L1('ojol', 20, 25000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  // ---- tambahan Batu
  {
    id: 'bns',
    n: 'Batu Night Spectacular',
    kind: 'place',
    city: 'Batu',
    area: 'Oro-Oro Ombo',
    lt: {
      cheap: [
        ['angkot', 30, 5000, 'Mikrolet ke Terminal Landungsari.', 'Terminal Landungsari'],
        ['angkot', 40, 7000, 'Angkot jurusan Batu, turun di Jl. Oro-Oro Ombo.'],
      ],
      fast: L1('ojol', 50, 60000, 'Jalan menanjak, siapkan jaket.'),
    },
    lb: {
      cheap: [
        ['angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.', 'Terminal Landungsari'],
        ['angkot', 40, 7000, 'Angkot jurusan Batu.'],
      ],
      fast: L1('ojol', 45, 55000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'jtp1',
    n: 'Jatim Park 1',
    kind: 'place',
    city: 'Batu',
    area: 'Sisir',
    lt: {
      cheap: [
        ['angkot', 30, 5000, 'Mikrolet ke Terminal Landungsari.', 'Terminal Landungsari'],
        ['angkot', 38, 6000, 'Angkot jurusan Batu, turun di Jl. Kartika.'],
      ],
      fast: L1('ojol', 47, 56000, 'Jalan menanjak, siapkan jaket.'),
    },
    lb: {
      cheap: [
        ['angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.', 'Terminal Landungsari'],
        ['angkot', 38, 6000, 'Angkot jurusan Batu.'],
      ],
      fast: L1('ojol', 42, 52000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'selecta',
    n: 'Taman Rekreasi Selecta',
    kind: 'place',
    city: 'Batu',
    area: 'Bumiaji',
    lt: {
      cheap: [
        ['angkot', 30, 5000, 'Mikrolet ke Terminal Landungsari.', 'Terminal Landungsari'],
        ['angkot', 55, 10000, 'Angkot jurusan Batu–Selecta.'],
      ],
      fast: L1('ojol', 60, 72000, 'Jalan menanjak dan berkelok.'),
    },
    lb: {
      cheap: [
        ['angkot', 25, 5000, 'Mikrolet jalur Arjosari–Landungsari.', 'Terminal Landungsari'],
        ['angkot', 55, 10000, 'Angkot jurusan Batu–Selecta.'],
      ],
      fast: L1('ojol', 55, 68000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'paralayang',
    n: 'Gunung Banyak (Paralayang)',
    kind: 'place',
    city: 'Batu',
    area: 'Songgokerto',
    lt: {
      cheap: L1('ojol', 60, 75000, 'Belum ada angkot sampai ke atas.'),
      fast: L1('ojol', 60, 75000, 'Jalan menanjak, siapkan jaket.'),
    },
    lb: {
      cheap: L1('ojol', 55, 70000, 'Belum ada angkot sampai ke atas.'),
      fast: L1('ojol', 55, 70000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  // ---- tambahan Madiun
  {
    id: 'purboyo',
    n: 'Terminal Purboyo',
    kind: 'terminal',
    city: 'Madiun',
    area: 'Manguharjo',
    lt: {
      cheap: L1('angkot', 25, 5000, 'Angkot dari halte depan stasiun.'),
      fast: L1('ojol', 15, 15000, 'Titik jemput di depan stasiun.'),
    },
    lb: { cheap: [], fast: [] },
  },
  {
    id: 'pasarmdn',
    n: 'Pasar Besar Madiun',
    kind: 'place',
    city: 'Madiun',
    area: 'Kartoharjo',
    lt: {
      cheap: [W(15, 'Sekitar 1,2 km dari stasiun.')],
      fast: L1('becak', 8, 10000, 'Becak mangkal di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah pusat kota.'),
      fast: L1('ojol', 15, 14000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'unmer',
    n: 'Universitas Merdeka Madiun',
    kind: 'campus',
    city: 'Madiun',
    area: 'Taman',
    lt: {
      cheap: L1('angkot', 15, 5000, 'Angkot dari depan stasiun.'),
      fast: L1('ojol', 10, 11000, 'Titik jemput di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah pusat kota.'),
      fast: L1('ojol', 14, 13000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'pnm',
    n: 'Politeknik Negeri Madiun',
    kind: 'campus',
    city: 'Madiun',
    area: 'Taman',
    lt: {
      cheap: L1('angkot', 15, 5000, 'Angkot dari depan stasiun.'),
      fast: L1('ojol', 10, 11000, 'Titik jemput di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah pusat kota.'),
      fast: L1('ojol', 14, 13000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'suncity',
    n: 'Sun City Mall Madiun',
    kind: 'place',
    city: 'Madiun',
    area: 'Taman',
    lt: {
      cheap: L1('angkot', 15, 5000, 'Angkot dari depan stasiun.'),
      fast: L1('ojol', 8, 10000, 'Titik jemput di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah pusat kota.'),
      fast: L1('ojol', 14, 13000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  // ---- tambahan Blitar
  {
    id: 'patria',
    n: 'Terminal Patria',
    kind: 'terminal',
    city: 'Blitar',
    area: 'Sananwetan',
    lt: {
      cheap: L1('angkot', 20, 5000, 'Angkot dari depan stasiun.'),
      fast: L1('ojol', 14, 14000, 'Titik jemput di depan stasiun.'),
    },
    lb: { cheap: [], fast: [] },
  },
  {
    id: 'gebang',
    n: 'Istana Gebang',
    kind: 'place',
    city: 'Blitar',
    area: 'Sananwetan',
    lt: {
      cheap: L1('becak', 10, 12000, 'Becak dari depan stasiun.'),
      fast: L1('ojol', 8, 10000, 'Titik jemput di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah pusat kota.'),
      fast: L1('ojol', 14, 14000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'unisba',
    n: 'Universitas Islam Balitar',
    kind: 'campus',
    city: 'Blitar',
    area: 'Sananwetan',
    lt: {
      cheap: L1('angkot', 15, 5000, 'Angkot dari depan stasiun.'),
      fast: L1('ojol', 10, 11000, 'Titik jemput di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah pusat kota.'),
      fast: L1('ojol', 13, 13000, 'Pesan dari pintu keluar terminal.'),
    },
  },
  {
    id: 'pasarlegi',
    n: 'Pasar Legi Blitar',
    kind: 'place',
    city: 'Blitar',
    area: 'Kepanjenkidul',
    lt: {
      cheap: [W(12, 'Sekitar 900 m dari stasiun.')],
      fast: L1('becak', 6, 10000, 'Becak mangkal di depan stasiun.'),
    },
    lb: {
      cheap: L1('angkot', 20, 5000, 'Angkot ke arah pusat kota.'),
      fast: L1('ojol', 14, 14000, 'Pesan dari pintu keluar terminal.'),
    },
  },
];
const PL = {};
PLACES.forEach((p) => (PL[p.id] = p));
const CITYMAIN = { Surabaya: 'sby', Malang: 'mlg', Batu: 'batu', Madiun: 'mdn', Blitar: 'blt' };
// generic city places for every other city
PROV.forEach(([pv, a]) =>
  a.forEach((c) => {
    const [n] = c.split('|');
    if (!CITYMAIN[n]) {
      const id = 'city:' + n;
      PL[id] = { id, n: 'Pusat Kota ' + n, kind: 'city', city: n, area: pv };
    }
  }),
);
// free-typed address
function addrPlace(text, city, side) {
  const id = 'addr:' + side + ':' + city + ':' + text;
  if (PL[id]) return PL[id];
  const p = { id, n: text, kind: 'addr', city, area: 'Alamat belum terpetakan', est: true };
  if (city === 'Surabaya') {
    p.g = [25, 22000];
    p.p = [40, 38000];
  }
  if (CITYDEST[city]) {
    const e = L1('ojol', 20, 20000, 'Alamat belum terpetakan, estimasi ojek dari titik turun.');
    p.lt = { cheap: e, fast: e };
    p.lb = { cheap: e, fast: e };
  }
  PL[id] = p;
  return p;
}
