# Dashboard Program Pertanian Cerdas Iklim (CSA) JAPESDA

Dashboard multihalaman capaian Kuartal II Tahun Kedua (1 Juli – 31 Oktober 2026) Program Pertanian Cerdas Iklim di Desa dampingan JAPESDA, Desa Ilomata (PUMK CTI) dan Desa Suka Makmur (PUMK HML), Kabupaten Bone Bolango.

## Halaman
| File | Isi |
|---|---|
| `index.html` | Ringkasan, peta wilayah program, status indikator logframe, linimasa |
| `dana-ketahanan.html` | Pokja Dana Ketahanan & Ekonomi: anggota, simpanan, unit usaha, risiko keuangan |
| `smart-patrol.html` | Pokja SMART Patrol: luas jelajah, grid baru, temuan jerat, satwa, PKS TNBNW |
| `pertanian.html` | Pokja Pertanian: linimasa program, peta kondisi vegetasi bulanan (NDVI/NDMI 2025–2026), curah hujan dan lengas tanah, peta interaktif sensus tanaman, persentase tumbuh, praktik CSA, rekonsiliasi bibit |
| `perhutanan-sosial.html` | Hutan Desa Ilomata: peta areal usulan 66,31 ha, kawasan HPT, lahan petani, LPHD |

## Data
- `assets/geodata.js` : poligon 60 lahan (kode lahan, luas, bibit diterima/hidup per jenis), titik sensus tanaman Oktober 2026, batas desa, kawasan HPT, areal usulan Hutan Desa, batas TN Bogani Nani Wartabone. Nama petani tidak dimuat karena situs ini publik.
- Angka lain diambil dari Laporan Perkembangan Kuartal II Tahun Kedua JAPESDA.

## Cara mengunggah ke GitHub Pages
1. Buat repositori baru di GitHub (misalnya `dashboard-csa-q2`).
2. Unggah **seluruh isi folder ini** (termasuk folder `assets`) ke cabang `main`.
3. Buka **Settings → Pages**, pilih *Deploy from a branch*, cabang `main`, folder `/ (root)`, lalu **Save**.
4. Setelah 1–2 menit situs tersedia di `https://<nama-akun>.github.io/<nama-repo>/`.

Peta memakai Leaflet dan citra satelit Esri, grafik memakai Chart.js (dimuat dari cdnjs), sehingga perlu koneksi internet.
