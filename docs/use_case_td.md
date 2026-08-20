# 🎯 Dokumentasi Use Case & Tabel Deskripsi (TD) - WARGI IKM

Dokumen ini berisi rancangan **Use Case Diagram** beserta **Tabel Deskripsi (TD)** Use Case untuk platform **WARGI IKM** (*Wadah Analisis dan Rekomendasi Garut Industri — Industri Kecil dan Menengah*).

---

## 🗺️ Use Case Diagram

Berikut adalah visualisasi hubungan antara aktor dan fungsionalitas sistem (Use Case) dalam platform WARGI IKM:

```mermaid
rect_fill: none
flowchart TB
    %% Aktor
    subgraph Aktor [Aktor Sistem]
        PA[Publik / Pengunjung]
        PM[Pembina / Penyuluh]
        PI[Pimpinan]
        SA[Super Admin]
    end

    %% Use Cases
    subgraph UC_Publik [Modul Publik]
        UC1((UC-01: Melihat Katalog & Peta IKM))
        UC2((UC-02: Melihat Potensi Industri & KBLI))
        UC3((UC-03: Mendaftar Akun IKM))
    end

    subgraph UC_Pembinaan [Modul Pembinaan & Lapangan]
        UC4((UC-04: Mengelola Agenda & Kunjungan))
        UC5((UC-05: Melakukan Pendampingan & Input Laporan))
    end

    subgraph UC_Decision [Modul Decision Intelligence]
        UC6((UC-06: Memantau Executive Dashboard))
        UC7((UC-07: Mengekspor Laporan Eksekutif))
    end

    subgraph UC_Admin [Modul Administrasi & AI]
        UC8((UC-08: Menjalankan AI Decision Pipeline))
        UC9((UC-09: Mengelola Data Master IKM & KBLI))
        UC10((UC-10: Mengelola Pengguna & Konfigurasi))
        UC11((UC-11: Memantau Audit Trail))
    end

    %% Hubungan Aktor ke Use Case
    PA --> UC1
    PA --> UC2
    PA --> UC3

    PM --> UC4
    PM --> UC5
    PM --> UC1
    
    PI --> UC6
    PI --> UC7
    PI --> UC1

    SA --> UC8
    SA --> UC9
    SA --> UC10
    SA --> UC11
    SA --> UC6
```

---

## 📄 Tabel Deskripsi (TD) Use Case

Berikut adalah spesifikasi detail (Tabel Deskripsi / TD) dari use case utama yang ada pada sistem WARGI IKM.

---

### 1. UC-01: Melihat Katalog & Peta IKM

| Item | Deskripsi |
| :--- | :--- |
| **Kode Use Case** | UC-01 |
| **Nama Use Case** | Melihat Katalog & Peta IKM |
| **Aktor Utama** | Publik, Pembina, Pimpinan |
| **Deskripsi** | Aktor dapat melihat direktori IKM yang terdaftar di Kabupaten Garut beserta visualisasi sebarannya pada peta interaktif. |
| **Kondisi Awal (Pre-condition)** | Aktor membuka halaman landing page atau direktori IKM pada platform. |
| **Kondisi Akhir (Post-condition)** | Sistem menampilkan daftar IKM beserta lokasi geografisnya. |
| **Alur Utama (Basic Flow)** | 1. Aktor memilih menu **Direktori IKM** atau **Peta Sebaran IKM**.<br>2. Sistem memuat data koordinat geospasial dan profil ringkas IKM.<br>3. Sistem merender peta interaktif beserta marker lokasi masing-masing IKM.<br>4. Aktor dapat memfilter IKM berdasarkan kecamatan atau jenis produk.<br>5. Aktor mengklik salah satu IKM untuk melihat detail profil. |
| **Alur Alternatif (Alternative Flow)** | **A1: Koneksi Peta Gagal**<br>1. Jika API Map (seperti Leaflet/Google Maps) gagal dimuat, sistem menampilkan pesan error.<br>2. Sistem beralih ke tampilan daftar (katalog) berbasis teks tanpa peta. |

---

### 2. UC-04: Mengelola Agenda & Kunjungan

| Item | Deskripsi |
| :--- | :--- |
| **Kode Use Case** | UC-04 |
| **Nama Use Case** | Mengelola Agenda & Kunjungan |
| **Aktor Utama** | Pembina / Penyuluh |
| **Deskripsi** | Pembina dapat melihat jadwal agenda kunjungan lapangan ke IKM yang telah ditugaskan dan merencanakan kunjungan baru. |
| **Kondisi Awal (Pre-condition)** | Pembina telah login dan masuk ke Dashboard Pembinaan. |
| **Kondisi Akhir (Post-condition)** | Agenda kunjungan berhasil diperbarui dan tersimpan di database. |
| **Alur Utama (Basic Flow)** | 1. Pembina memilih menu **Agenda Pembinaan**.<br>2. Sistem menampilkan kalender dan daftar tugas kunjungan.<br>3. Pembina memilih IKM target dan menjadwalkan kunjungan.<br>4. Sistem mengirimkan notifikasi agenda baru kepada Pembina.<br>5. Pembina menandai status kunjungan menjadi 'Selesai' setelah kegiatan rampung. |
| **Alur Alternatif (Alternative Flow)** | **A1: Reschedule Kunjungan**<br>1. Pembina memilih opsi ubah tanggal kunjungan.<br>2. Pembina memasukkan alasan penundaan.<br>3. Sistem memperbarui kalender agenda dan mencatat riwayat perubahan status. |

---

### 3. UC-05: Melakukan Pendampingan & Input Laporan

| Item | Deskripsi |
| :--- | :--- |
| **Kode Use Case** | UC-05 |
| **Nama Use Case** | Melakukan Pendampingan & Input Laporan |
| **Aktor Utama** | Pembina / Penyuluh |
| **Deskripsi** | Pembina menginput laporan hasil kunjungan lapangan, termasuk kendala IKM, dokumentasi foto, dan penilaian awal aspek kelayakan. |
| **Kondisi Awal (Pre-condition)** | Pembina telah selesai melakukan kunjungan lapangan ke salah satu IKM. |
| **Kondisi Akhir (Post-condition)** | Laporan pendampingan tersimpan di database dan riwayat pembinaan IKM ter-update. |
| **Alur Utama (Basic Flow)** | 1. Pembina memilih menu **Laporan Kunjungan** / **Tambah Riwayat Pembinaan**.<br>2. Pembina mengisi formulir laporan (deskripsi kegiatan, kendala, rekomendasi intervensi).<br>3. Pembina mengunggah foto dokumentasi kegiatan.<br>4. Pembina menekan tombol **Simpan**.<br>5. Sistem memvalidasi data dan menyimpannya ke database. |
| **Alur Alternatif (Alternative Flow)** | **A1: Gagal Unggah Dokumentasi**<br>1. Jika format atau ukuran file foto melebihi batas, sistem menampilkan notifikasi error.<br>2. Pembina mengompres file foto atau mengunggah ulang dengan format yang sesuai. |

---

### 4. UC-06: Memantau Executive Dashboard

| Item | Deskripsi |
| :--- | :--- |
| **Kode Use Case** | UC-06 |
| **Nama Use Case** | Memantau Executive Dashboard |
| **Aktor Utama** | Pimpinan, Super Admin |
| **Deskripsi** | Pimpinan memantau kondisi makro IKM di Kabupaten Garut melalui metrik visual, analisis tren, dan rekomendasi prioritas pembinaan berbasis AI. |
| **Kondisi Awal (Pre-condition)** | Pimpinan telah melakukan login ke dalam sistem. |
| **Kondisi Akhir (Post-condition)** | Sistem menampilkan ringkasan data analitik dan klaster industri secara real-time. |
| **Alur Utama (Basic Flow)** | 1. Pimpinan masuk ke halaman **Executive Dashboard**.<br>2. Sistem memuat visualisasi bagan (chart) pertumbuhan IKM, peta konsentrasi wilayah (Location Quotient), dan skor rekomendasi TOPSIS.<br>3. Pimpinan menganalisis IKM mana saja yang menduduki prioritas utama pembinaan.<br>4. Pimpinan menyaring visualisasi berdasarkan KBLI atau Wilayah. |
| **Alur Alternatif (Alternative Flow)** | **A1: Data Pipeline Belum Dijalankan**<br>1. Jika analisis AI belum dieksekusi di bulan berjalan, sistem menampilkan data dari batch analisis terakhir.<br>2. Terdapat peringatan (warning) bahwa data belum diperbarui. |

---

### 5. UC-08: Menjalankan AI Decision Pipeline

| Item | Deskripsi |
| :--- | :--- |
| **Kode Use Case** | UC-08 |
| **Nama Use Case** | Menjalankan AI Decision Pipeline |
| **Aktor Utama** | Super Admin |
| **Deskripsi** | Super Admin mengeksekusi pipeline kecerdasan buatan (AHP, Entropy, TOPSIS, Random Forest) untuk memproses data mentah IKM menjadi rekomendasi prioritas pembinaan. |
| **Kondisi Awal (Pre-condition)** | Super Admin berada pada halaman administrasi AI dan data IKM terbaru sudah ter-input / ter-import. |
| **Kondisi Akhir (Post-condition)** | Sistem menghasilkan batch rekomendasi baru beserta visualisasi penjelasannya (Explainable AI). |
| **Alur Utama (Basic Flow)** | 1. Super Admin mengakses menu **AI Engine / Run Pipeline**.<br>2. Super Admin mengklik tombol **Jalankan Pipeline**.<br>3. Sistem mengirimkan request ke REST API FastAPI (AI Service).<br>4. AI Service memproses penilaian kualitas data (ISO 25012), indeks potensi, pembobotan kriteria, dan ranking TOPSIS.<br>5. Sistem menyimpan hasil rekomendasi ke database Laravel dan menampilkan notifikasi sukses. |
| **Alur Alternatif (Alternative Flow)** | **A1: AI Service Offline / Down**<br>1. Jika koneksi ke FastAPI terputus, sistem mendeteksi kegagalan koneksi.<br>2. Sistem menghentikan proses, melakukan rollback, dan menampilkan pesan kesalahan kepada admin.<br>3. Status kegagalan dicatat dalam AI Log. |

---

### 6. UC-09: Mengelola Data Master IKM & KBLI

| Item | Deskripsi |
| :--- | :--- |
| **Kode Use Case** | UC-09 |
| **Nama Use Case** | Mengelola Data Master IKM & KBLI |
| **Aktor Utama** | Super Admin |
| **Deskripsi** | Super Admin melakukan manajemen data (CRUD) IKM, data produk, legalitas, serta data klasifikasi KBLI. |
| **Kondisi Awal (Pre-condition)** | Super Admin login ke halaman panel Admin Filament. |
| **Kondisi Akhir (Post-condition)** | Data master IKM atau KBLI berhasil ditambah, diubah, atau dihapus dengan log audit yang tercatat. |
| **Alur Utama (Basic Flow)** | 1. Admin memilih menu **Data IKM** atau **Klasifikasi KBLI**.<br>2. Admin melakukan aksi CRUD (Tambah/Edit/Hapus/Import).<br>3. Sistem memvalidasi input data (seperti validitas NIB, nomor KBLI).<br>4. Sistem menyimpan perubahan data ke database PostgreSQL.<br>5. Sistem secara otomatis mencatat riwayat perubahan data pada tabel audit trail. |
| **Alur Alternatif (Alternative Flow)** | **A1: Duplikasi Data NIB / KBLI**<br>1. Jika terdeteksi NIB atau nomor KBLI yang sudah terdaftar, sistem menolak penyimpanan.<br>2. Sistem menampilkan pesan error validasi kembar pada field terkait. |

---

## 📈 Activity Diagram: UC-09 Mengelola Data Master IKM & KBLI

Berikut adalah diagram aktivitas (Activity Diagram) yang menunjukkan alur kerja Super Admin dan respons sistem saat mengelola data master IKM dan KBLI:

```mermaid
%%{init: {'theme': 'neutral'}}%%
stateDiagram-v2
    [*] --> LoginAdmin : Masuk Halaman Admin
    LoginAdmin --> TampilkanDashboard : Autentikasi Sukses
    
    state TampilkanDashboard {
        [*] --> PilihMenuMaster : Pilih Menu Data Master
        PilihMenuMaster --> PilihIkm : Data IKM
        PilihMenuMaster --> PilihKbli : Klasifikasi KBLI
    }

    PilihIkm --> TampilkanTabelData : Ambil data dari Database
    PilihKbli --> TampilkanTabelData : Ambil data dari Database

    state TampilkanTabelData {
        [*] --> TungguAksiAdmin : Tampilkan Tabel & Pilihan Aksi
        TungguAksiAdmin --> TambahData : Klik "Tambah"
        TungguAksiAdmin --> EditData : Klik "Edit" pada Baris
        TungguAksiAdmin --> HapusData : Klik "Hapus" pada Baris
        TungguAksiAdmin --> ImportData : Klik "Import Excel/CSV"
    }

    %% Tambah / Edit Data Flow
    TambahData --> FormInput : Tampilkan Formulir Kosong
    EditData --> FormInput : Tampilkan Formulir dengan Data Lama
    FormInput --> ValidasiData : Klik "Simpan"

    state ValidasiData <<choice>>
    ValidasiData --> SimpanDatabase : Data Valid (NIB Unik & KBLI Sesuai)
    ValidasiData --> TampilkanError : Data Tidak Valid (Duplikasi/Salah Format)
    TampilkanError --> FormInput : Perbaiki Input

    %% Hapus Data Flow
    HapusData --> KonfirmasiHapus : Tampilkan Dialog Konfirmasi
    state KonfirmasiHapus <<choice>>
    KonfirmasiHapus --> SimpanDatabase : Ya (Konfirmasi Hapus)
    KonfirmasiHapus --> TampilkanTabelData : Batal

    %% Import Data Flow
    ImportData --> UnggahBerkas : Pilih File xlsx/csv & klik Upload
    UnggahBerkas --> ParsingDanValidasi : Proses Berkas di Background
    state ParsingDanValidasi <<choice>>
    ParsingDanValidasi --> SimpanDatabase : Format Sesuai & Valid
    ParsingDanValidasi --> TampilkanError : File Rusak / Kolom Tidak Cocok

    %% Penyimpanan & Pencatatan Audit
    SimpanDatabase --> CatatAuditTrail : Simpan ke DB PostgreSQL
    CatatAuditTrail --> TampilkanNotifikasiSukses : Tulis Log Aktivitas (owen-it/laravel-auditing)
    TampilkanNotifikasiSukses --> TampilkanTabelData : Refresh Tabel Data

