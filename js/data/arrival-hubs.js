/* Opsi lanjutan di titik kedatangan (mode Baru tiba). */
const HUB = {
  mlg: {
    n: 'Stasiun Malang',
    d: [
      [
        'Universitas Brawijaya',
        [
          ['angkot', 25, 5000, 'Mikrolet biru, sisi timur'],
          ['ojol', 15, 14000, 'Parkiran timur'],
        ],
      ],
      [
        'Alun-Alun Malang',
        [
          ['walk', 12, 0, '1 km lewat Jl. Kertanegara'],
          ['becak', 8, 10000, 'Pangkalan depan stasiun'],
        ],
      ],
      [
        'Alun-Alun Kota Batu',
        [
          ['angkot', 65, 11000, '2x angkot via Landungsari'],
          ['ojol', 45, 55000, 'Parkiran timur'],
        ],
      ],
    ],
  },
  arj: {
    n: 'Terminal Arjosari',
    d: [
      [
        'Universitas Brawijaya',
        [
          ['angkot', 22, 5000, 'Jalur Arjosari–Landungsari'],
          ['ojol', 15, 15000, 'Pintu keluar penumpang'],
        ],
      ],
      [
        'Stasiun Malang',
        [
          ['angkot', 20, 5000, 'Jalur ke Kota Baru'],
          ['ojol', 14, 13000, 'Pintu keluar penumpang'],
        ],
      ],
    ],
  },
  jbr: {
    n: 'Stasiun Jember',
    d: [
      [
        'Universitas Jember',
        [
          ['angkot', 20, 5000, 'Angkot kuning depan stasiun'],
          ['ojol', 12, 12000, 'Kanan pintu keluar'],
        ],
      ],
      [
        'Alun-Alun Jember',
        [
          ['becak', 10, 12000, 'Pangkalan depan stasiun'],
          ['walk', 15, 0, '1,2 km ke barat'],
        ],
      ],
    ],
  },
  mdn: {
    n: 'Stasiun Madiun',
    d: [
      [
        'Alun-Alun Madiun',
        [
          ['walk', 22, 0, '1,8 km lewat Jl. Pahlawan'],
          ['becak', 10, 15000, 'Pangkalan depan stasiun'],
        ],
      ],
      [
        'Terminal Purboyo',
        [
          ['ojol', 15, 15000, 'Parkiran selatan'],
          ['angkot', 25, 5000, 'Halte depan stasiun'],
        ],
      ],
    ],
  },
};
