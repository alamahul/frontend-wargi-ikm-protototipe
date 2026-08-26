# Frontend Wargi IKM (Prototipe)

Repositori ini berisi kode sumber untuk purwarupa (prototype) antarmuka pengguna (frontend) aplikasi **Wargi IKM**, yang dikembangkan untuk Dinas Perindustrian dan Perdagangan (Disperindag). Proyek ini merupakan platform yang dirancang untuk memfasilitasi Industri Kecil Menengah (IKM), menampilkan direktori IKM, pemetaan potensi industri, program pendampingan, serta portal masuk untuk pelaku IKM dan petugas terkait.

## 🚀 Fitur Utama

- **Beranda (Landing Page):** Halaman utama yang interaktif dan informatif.
- **Direktori IKM:** Daftar dan halaman detail profil pelaku Industri Kecil dan Menengah.
- **Potensi Industri:** Visualisasi dan data potensi industri di berbagai wilayah (menggunakan peta interaktif maplibre-gl dan recharts).
- **Pendampingan & Pembinaan:** Portal informasi mengenai program pembinaan dan sistem pengajuan pendampingan bagi IKM.
- **Sistem Autentikasi:** Halaman Login untuk Pelaku IKM, Registrasi Akun (Sign Up), verifikasi, dan Login khusus untuk Petugas.
- **Layanan Publik:** Halaman Tentang Kami, Kontak, Syarat & Ketentuan (Terms of Service), serta Kebijakan Privasi (Privacy Policy).

## 🛠️ Teknologi yang Digunakan

Proyek ini dibangun menggunakan _tech stack_ modern untuk memastikan performa yang cepat, interaktif, dan mudah dalam tahap pengembangan:

- **Framework & Bahasa Utama:** [React](https://react.dev/) v18, [TypeScript](https://www.typescriptlang.org/), dibangun menggunakan [Vite](https://vitejs.dev/).
- **Manajemen Rute (Routing):** [React Router](https://reactrouter.com/) v7.
- **Styling & Komponen UI:** 
  - [Tailwind CSS](https://tailwindcss.com/) v4
  - [Radix UI](https://www.radix-ui.com/) Primitives (untuk aksesibilitas komponen seperti Dialog, Popover, Select, Tabs, dll.)
  - [Framer Motion](https://www.framer.com/motion/) untuk animasi UI yang halus.
  - Ikon menggunakan [Lucide React](https://lucide.dev/) dan MUI Icons.
- **Form & Interaksi:** React Hook Form.
- **Peta & Grafik:** MapLibre GL untuk integrasi peta dan Recharts untuk visualisasi data/grafik.

## 📁 Struktur Proyek

Berikut adalah gambaran umum struktur direktori utama pada proyek ini:

```text
src/
├── app/
│   ├── components/     # Komponen UI yang reusable (Navbar, Footer, LanguageModal, dll)
│   ├── context/        # State global (contoh: LanguageContext)
│   ├── data/           # Data dummy/statis sementara untuk keperluan prototipe
│   ├── pages/          # Komponen halaman (LandingPage, DirektoriIKM, Login, dll)
│   └── App.tsx         # Konfigurasi routing utama aplikasi
├── styles/             # Pengaturan file CSS global
└── main.tsx            # Entry point utama aplikasi React
```

## ⚙️ Cara Menjalankan Proyek di Lingkungan Lokal (Development)

Ikuti instruksi berikut untuk menjalankan proyek ini di perangkat Anda.

### Prasyarat
Pastikan Anda telah menginstal **[Node.js](https://nodejs.org/)** (disarankan versi 18 LTS ke atas).

### Langkah-Langkah

1. Buka terminal dan arahkan ke dalam direktori proyek ini.
2. Instal semua dependensi yang dibutuhkan dengan menjalankan perintah:
   ```bash
   npm install
   ```
3. Setelah instalasi selesai, jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
4. Buka browser dan akses URL yang diberikan di terminal (biasanya berada di `http://localhost:5173`).

### Membangun untuk Produksi (Production Build)

Untuk menghasilkan bundel file statis yang dioptimalkan untuk di-deploy ke server, jalankan perintah:
```bash
npm run build
```
Hasil _build_ akan di-generate ke dalam folder `dist`.

## 🤝 Konteks Pengembangan

Proyek ini merupakan bagian dari tugas kerja praktik di Dinas Perindustrian dan Perdagangan, yang difokuskan pada rancangan halaman awal (UI/UX dan Front-End Prototypes). Jika ingin melakukan modifikasi atau integrasi dengan backend di masa mendatang, seluruh alur tampilan (_mock_ data) berada pada direktori `src/app/pages` dan `src/app/data`.