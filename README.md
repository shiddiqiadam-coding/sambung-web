# Sambung, prototipe website

Prototipe front-end perencana rute estafet Sambung. Tanpa build step: buka `index.html` langsung di browser, atau jalankan server lokal mana pun (misalnya `npx serve .` atau `php -S localhost:8000`).

## Struktur

```
index.html              Markup semua halaman, ikon SVG (sprite), urutan CSS dan JS
css/
  base.css              Token warna GSM (light/dark), font, reset
  shell.css             Bilah atas, menu, tab bar ponsel
  planner-board.css     Kartu tiket pencarian (titik berangkat, tujuan, jam, budget)
  home.css              Halaman depan (#beranda)
  results.css           Daftar rute, Estafet Track, tabel perbandingan
  route-detail.css      Panel detail rute (samping di desktop, lembar bawah di ponsel)
  arrival.css           Halaman Baru tiba dan poster QR
  saved.css             Halaman Tersimpan
  plus.css              Halaman Sambung Plus
  place-picker.css      Jendela pemilih titik ala Gojek
  overlays.css          Modal pemesanan dan toast
js/
  theme-init.js         Mengunci mode terang sebelum halaman tampil
  utils.js              Helper ($, format rupiah, durasi, jam) dan daftar moda
  data/
    cities.js           98 kota di 38 provinsi
    corridors.js        Koridor Surabaya ke Malang, Madiun, Blitar: jadwal dan tarif
    places.js           70 titik berangkat dan tujuan, plus pusat kota dan alamat bebas
    arrival-hubs.js     Opsi lanjutan di stasiun dan terminal kedatangan
  engine.js             Penyusun rute: first-mile, moda utama, last-mile
  app/
    state.js            State pencarian dan penyimpanan lokal
    place-picker.js     Pencarian dan pemilihan titik
    results.js          Urutan, kartu jalur, tabel, form pencarian
    route-detail.js     Detail rute, simpan, pantau harga, salin
    arrival.js          Halaman Baru tiba
    saved.js            Rute tersimpan dan riwayat
    waitlist.js         Formulir daftar tunggu Sambung Plus
    theme.js            Tombol Terang/Gelap
    router.js           Navigasi #beranda, #rencana, #tiba, #tersimpan, #plus, lalu render pertama
```

CSS dan JS dimuat berurutan seperti di `index.html`. Skrip memakai `<script defer>` biasa (bukan modul), jadi variabel tingkat atas di satu file bisa dipakai file sesudahnya.

## Catatan

- Semua jadwal, tarif, jarak, dan trayek angkot adalah **data simulasi**. Ganti isi `js/data/` dengan hasil survei lapangan.
- Saat dipindah ke Laravel: `index.html` dipecah ke template Blade per halaman, isi `js/data/` diganti respons API dari database (PostgreSQL + PostGIS), dan `engine.js` dipindah ke backend.
- Peta interaktif (pilih titik di peta) belum ada; rencananya memakai Leaflet + OpenStreetMap.
