# Rencana Implementasi: Revisi Desain Frontend (Vite + React Prototype)

## Latar Belakang & Konteks

Fase saat ini adalah **Frontend-Only Design Prototype** menggunakan teknologi **Vite + React + TailwindCSS v4** (bukan Next.js), yang berlokasi di:
`E:\tugas-kuliah\semester 7\Kerja pratik\disperindag\rancangan halaman awal`

Semua penyesuaian akan difokuskan murni pada pengembangan komponen antarmuka pengguna (UI/UX) dan *routing* di proyek React tersebut. Integrasi ke backend (Laravel/Filament) diabaikan untuk saat ini.

---

## Proposed Changes (Frontend UI/UX)

Berikut adalah detail pengerjaan 11 poin revisi pada *prototype* React Anda:

### 1. Eksplorasi & Filter Peta (Beranda)
- **Komponen UI Filter:** Menambahkan panel sidebar/top-bar pada komponen Peta Publik (`maplibre-gl`) yang berisi:
  - *Select Dropdown:* Kecamatan
  - *Select Dropdown:* KBLI
  - *Checkboxes:* Sertifikat (Halal, PIRT, SNI) menggunakan komponen `@radix-ui/react-checkbox`
  - *Search Input:* Nama Usaha
- **Marker Popup:** Mengubah UI popup pada marker peta agar menampilkan card berisi: Foto, Nama Usaha, Kategori, dan tombol "Detail".

### 2. Rute Google Maps (Detail IKM Publik)
- Menambahkan tombol CTA sekunder **"Petunjuk Arah"** pada halaman Detail IKM.
- Tombol ini diberi properti `href="https://www.google.com/maps/dir/?api=1&destination={lat},{lng}"` dan `target="_blank"`.

### 3. Redesain Hero Section (Beranda)
- Membangun komponen **Masonry/Gallery Grid** (menggunakan library `react-responsive-masonry` atau CSS Grid standar) di bagian belakang teks Hero.
- Menambahkan *overlay* gelap transparan agar teks "Garut Terang" tetap terbaca dengan kontras yang baik.

### 4. Navigasi KBLI
- Menghapus komponen dan *route* halaman `/kbli` dari konfigurasi `react-router`.
- Memperbarui tautan di Navbar dan Footer agar menu "KBLI" langsung mengarah ke `https://oss.go.id/id/kbli` (terbuka di tab baru).

### 5. Penyederhanaan Footer
Berdasarkan rekomendasi agar *dead link* tidak terjadi di *prototype*, Footer akan diubah menjadi:
- **Layanan:** Pendaftaran IKM (Link ke mockup Halaman Login IKM).
- **Tautan Cepat:** Direktori IKM.
- **Tentang Kami:** Profil Disperindag & Visi Misi (Link ke halaman Tentang Kami).
- **Legal:** Terms of Service & Privacy Policy (Hanya teks statis atau link statis).

### 6 & 7 & 8. Halaman Tentang Kami (Pendampingan & Visi Misi)
- **Kisah Sukses → Manfaat Program:** Mengubah *section* "Kisah Sukses" menjadi "Manfaat & Target Pembinaan" menggunakan *cards* yang berisi ilustrasi infografis (Peningkatan Omzet, Perluasan Pasar).
- **Visi Misi:** Mengganti teks yang ada dengan Visi "Terwujudnya Garut Hebat dan Berkelanjutan" beserta ke-8 Misinya.
- **Struktur Organisasi:** Menghapus komponen/section struktur organisasi secara keseluruhan.

### 9. Halaman Error 404
- Membuat komponen `NotFound.tsx` dan menambahkannya ke *catch-all route* (`*`) di `react-router`.
- Isi: Ilustrasi, teks "Halaman tidak ditemukan", dan tombol CTA "Kembali ke Beranda".

### 10. Mockup Login Admin vs Petugas
Membuat dua UI halaman *login* terpisah agar jelas perbedaannya secara visual:
- `/login-admin`: Desain formal, warna korporat Disperindag (Teal/Emerald utama).
- `/login-petugas`: Desain serupa namun dengan warna aksen berbeda (misal aksen Orange) dan judul yang tegas "Login Fasilitator/Pembina".

### 11. Halaman Verifikasi Berhasil (Link Activation)
Membuat UI halaman statis `/verify-success`:
- Skenario *mockup*: Halaman tujuan setelah IKM mengklik link aktivasi dari email.
- UI: Ikon *Checkmark* hijau besar, pesan "Selamat! Akun IKM Anda telah diverifikasi oleh Dinas dan kini aktif.", dan tombol "Masuk ke Dashboard".

---

## Verification Plan

### Manual UI Verification
1. **Navigasi Frontend:** Buka aplikasi React (via `localhost` / `vite`) di *browser*.
2. **Cek Hero Beranda:** Pastikan *background* beranda sudah berupa galeri gambar.
3. **Cek Peta:** Pastikan elemen form filter (Kecamatan, KBLI, dll) tayang dengan baik dan tombol popup peta berfungsi.
4. **Cek Footer & KBLI:** Klik tautan KBLI dan pastikan membuka tab baru ke web OSS.
5. **Cek Tentang Kami:** Pastikan Visi Misi yang baru sudah tayang dan struktur organisasi sudah hilang.
6. **Cek Routing Baru:** 
   - Akses `/halaman-ngasal` untuk melihat 404.
   - Akses `/login-admin` dan `/login-petugas` untuk melihat perbedaan UI.
   - Akses `/verify-success` untuk melihat halaman sukses.
