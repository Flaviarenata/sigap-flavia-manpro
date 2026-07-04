# SIGAP - Sistem Informasi & Geospasial Analitik Pangan
### Dinas Ketahanan Pangan Kota Depok

# SIGAP - Sistem Informasi & Geospasial Analitik Pangan
### Dinas Ketahanan Pangan Kota Depok

## Struktur Proyek
```
sigap-depok/
├── index.html          # Halaman utama (markup)
├── css/
│   └── style.css        # Semua styling
├── js/
│   ├── app.js            # Logic aplikasi (data, render, AI, dsb)
│   └── chart.min.js      # Library Chart.js (untuk grafik)
├── netlify.toml          # Konfigurasi deploy Netlify
├── vercel.json            # Konfigurasi deploy Vercel
└── .github/workflows/deploy.yml  # Konfigurasi auto-deploy GitHub Pages
```
Ini murni HTML/CSS/JS (frontend saja) — **tidak ada Python atau backend**, karena semua logic jalan di browser dan data disimpan di `localStorage`. Jadi tinggal upload dan hosting sebagai situs statis.

## Cara Upload ke GitHub
1. Buat repository baru (contoh: `sigap-depok`)
2. Upload semua file & folder di atas (pertahankan strukturnya — `css/` dan `js/` harus sejajar dengan `index.html`)
3. Commit & push ke branch `main`

## Cara Hosting (pilih salah satu)

### Opsi A - GitHub Pages (paling gampang, gratis)
1. Buka repository → **Settings** → **Pages**
2. Source: **Deploy from a branch** → Branch: `main`, folder: `/ (root)` → **Save**
3. Tunggu 1-2 menit, URL muncul di: `https://username.github.io/sigap-depok`
4. (Sudah ada `.github/workflows/deploy.yml` juga kalau mau pakai GitHub Actions)

### Opsi B - Netlify
1. Daftar di [netlify.com](https://netlify.com), klik **Add new site → Import an existing project**
2. Hubungkan ke repo GitHub kamu
3. Netlify otomatis baca `netlify.toml` yang sudah disediakan — tidak perlu setting apa-apa lagi
4. Deploy, selesai

### Opsi C - Vercel
1. Daftar di [vercel.com](https://vercel.com), klik **Add New → Project**
2. Import repo GitHub kamu
3. Vercel otomatis baca `vercel.json` — langsung deploy tanpa build step

## Role & Akses (Login dengan Username + Password)
| Role | Username | Password | Akses |
|------|----------|----------|-------|
| Admin Dinas | admin@depok.go.id | admin123 | Penuh |
| Kepala Dinas | kepala@depok.go.id | kepala123 | Baca + Laporan (export saja, tidak bisa buat/hapus) |
| Petugas Lapangan | petugas@depok.go.id | petugas123 | Stok + Harga + Peta (input & edit) |
| Operator Pasar | operator@depok.go.id | operator123 | Input Harga saja |

Klik badge "Login cepat (demo)" di halaman login untuk auto-isi kredensial. Login divalidasi (field kosong/salah akan ditolak dengan pesan error). Foto profil bisa diunggah dari menu Profil Saya.

## Fitur Aplikasi
- Dashboard eksekutif real-time (termasuk komoditas termahal/termurah, tren mingguan)
- Stok komoditas dengan CRUD lengkap (cari, filter, pagination, konfirmasi hapus, upload gambar)
- Harga pasar & HET harian
- Peta geospasial interaktif 11 kecamatan (klik detail, filter komoditas, marker pasar)
- Prediksi & analitik AI berbasis tren data historis
- Notifikasi otomatis (stok menipis, harga lewat HET, data belum update, prediksi AI)
- SIGAP AI Chatbot (jawab pertanyaan dari data real)
- Laporan harian dengan export PDF & Excel asli, print, filter tanggal
- Riwayat aktivitas
- Manajemen user
- Role-based access control per jabatan
- Dark/Light mode, animasi halus, skeleton loading

## Catatan Teknis
- Aplikasi berjalan 100% di browser (tidak butuh server/backend)
- Data tersimpan di `localStorage` browser (per perangkat, tidak sinkron ke server)
- Chart.js di-bundle lokal (`js/chart.min.js`) — tidak butuh internet untuk grafik
- Export PDF/Excel pakai jsPDF & SheetJS dari CDN — **butuh koneksi internet** saat export
- Kompatibel: Chrome, Firefox, Edge (versi terbaru)

## Info
- Versi: 4.0
- Build: Juli 2026
- STT Terpadu Nurul Fikri - Manajemen Proyek
