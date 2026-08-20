<p align="center">
  <img src="https://img.shields.io/badge/WARGI-IKM-0f172a?style=for-the-badge&labelColor=0f172a&color=3b82f6&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTEyIDIwVjEwIi8+PHBhdGggZD0iTTE4IDE0djYiLz48cGF0aCBkPSJNNiAxNnY0Ii8+PHBhdGggZD0iTTEyIDEwYTQgNCAwIDAgMCAwLTgiLz48cGF0aCBkPSJNMTIgMTBhNCA0IDAgMCAxIDAtOCIvPjwvc3ZnPg==" alt="WARGI IKM">
</p>

<h1 align="center">WARGI IKM</h1>

<p align="center">
  <strong>Platform Decision Intelligence untuk Pembinaan Industri Kecil dan Menengah</strong><br>
  Kabupaten Garut — Dinas Perindustrian, Perdagangan, Energi dan Sumber Daya Mineral
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PHP-8.3+-777BB4?style=flat-square&logo=php&logoColor=white" alt="PHP 8.3+">
  <img src="https://img.shields.io/badge/Laravel-13.x-FF2D20?style=flat-square&logo=laravel&logoColor=white" alt="Laravel 13">
  <img src="https://img.shields.io/badge/Filament-4.x-FDAE4B?style=flat-square&logo=laravel&logoColor=white" alt="Filament 4">
  <img src="https://img.shields.io/badge/PostgreSQL-16+-336791?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Python-3.11+-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python 3.11+">
  <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI">
  <img src="https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white" alt="Redis">
  <img src="https://img.shields.io/badge/AI_Service-v3.0-blueviolet?style=flat-square" alt="AI v3">
  <img src="https://img.shields.io/badge/Migrations-96-informational?style=flat-square" alt="96 Migrations">
  <img src="https://img.shields.io/badge/Status-Active_Development-blue?style=flat-square" alt="Status">
</p>

---

## 📋 Daftar Isi

- [Tentang Proyek](#-tentang-proyek)
- [Visi &amp; Misi](#-visi--misi)
- [Arsitektur Sistem](#-arsitektur-sistem)
- [Technology Stack](#-technology-stack)
- [Modul Sistem](#-modul-sistem)
- [Model Data](#-model-data)
- [Peran Pengguna &amp; Dashboard](#-peran-pengguna--dashboard)
- [AI Decision Intelligence Pipeline](#-ai-decision-intelligence-pipeline)
- [Background Jobs &amp; Queue](#-background-jobs--queue)
- [Notifikasi](#-notifikasi)
- [Fitur Publik](#-fitur-publik)
- [Import &amp; Export](#-import--export)
- [Prasyarat](#-prasyarat)
- [Instalasi &amp; Setup](#-instalasi--setup)
- [Menjalankan Aplikasi](#-menjalankan-aplikasi)
- [Perintah Tersedia](#-perintah-tersedia)
- [Scripts Manajemen](#-scripts-manajemen)
- [Struktur Proyek](#-struktur-proyek)
- [Testing](#-testing)
- [Dokumentasi](#-dokumentasi)
- [Prinsip Pengembangan](#-prinsip-pengembangan)
- [Konstitusi WARGI](#-konstitusi-wargi)
- [Kontribusi](#-kontribusi)
- [Lisensi](#-lisensi)

---

## 🏛️ Tentang Proyek

**WARGI IKM** (*Wadah Analisis dan Rekomendasi Garut Industri — Industri Kecil dan Menengah*) adalah platform **Decision Intelligence** berbasis web yang dikembangkan untuk mendukung pengambilan keputusan dalam pembinaan Industri Kecil dan Menengah (IKM) di Kabupaten Garut.

Sistem ini bukan sekadar aplikasi administrasi — WARGI merupakan platform analisis komprehensif yang menggabungkan:

- 📊 **Pengelolaan Data Industri** — Manajemen terpusat data IKM, KBLI, produk, legalitas, dan lokasi geospasial.
- 🤝 **Pembinaan Digital** — Digitalisasi proses kunjungan lapangan, pendampingan, program pembinaan, dan monitoring.
- 🧠 **Decision Intelligence** — Analisis berbasis AI/ML (Random Forest, TOPSIS, AHP) untuk menentukan prioritas pembinaan.
- 📈 **Dashboard Eksekutif** — Visualisasi data strategis multi-role untuk pengambilan keputusan pimpinan.
- 🌐 **Katalog Publik IKM** — Direktori industri yang dapat diakses publik.
- 📝 **Audit Trail** — Seluruh aktivitas tercatat dan dapat dipertanggungjawabkan (`owen-it/laravel-auditing`).
- ⚙️ **Konfigurasi Sistem** — Pengaturan dinamis via database (key-value SystemSetting).

### Filosofi Sistem

```
Data → ETL/Import → Validasi → Analisis → Rekomendasi → Keputusan → Pembinaan → Evaluasi → Perbaikan Berkelanjutan
```

> **Prinsip AI:** *AI gives recommendation. Human remains decision maker.*

### Angka Saat Ini

| Metrik              | Jumlah |
| ------------------- | ------ |
| Database Migrations | 96     |
| Eloquent Models     | 31+    |
| Intelligence Models | 18     |
| AI/ML Engines       | 14     |
| Filament Resources  | 26+    |
| Background Jobs     | 6      |
| Unit Tests          | 11     |
| Feature Tests       | 10+    |

---

## 🎯 Visi & Misi

### Visi

Membangun platform Decision Intelligence yang **transparan**, **terukur**, dan **dapat dipertanggungjawabkan** untuk mendukung pembinaan IKM secara berkelanjutan.

### Misi

| # | Misi                                                                     |
| - | ------------------------------------------------------------------------ |
| 1 | Mengintegrasikan seluruh data IKM dalam satu platform terpusat           |
| 2 | Mendukung proses pembinaan secara digital dan terdokumentasi             |
| 3 | Menyediakan analisis berbasis data untuk pengambilan keputusan           |
| 4 | Menyediakan rekomendasi pembinaan yang dapat dijelaskan (Explainable AI) |
| 5 | Menjaga tata kelola pengambilan keputusan yang transparan                |

---

## 🏗️ Arsitektur Sistem

WARGI menggunakan **Enterprise Layered Architecture** dengan 6 layer utama:

```
┌─────────────────────────────────────────────────────┐
│  LAYER 6  │  Executive                              │  Dashboard Pimpinan, Monitoring, Peta, Laporan
├───────────┼─────────────────────────────────────────┤
│  LAYER 5  │  Decision Intelligence                  │  Analisis Prioritas, Rekomendasi, XAI
├───────────┼─────────────────────────────────────────┤
│  LAYER 4  │  Decision Governance                    │  Kriteria, Bobot, Audit Metode, Penilaian
├───────────┼─────────────────────────────────────────┤
│  LAYER 3  │  Data Governance                        │  Import, Validasi, Data Quality, Kelayakan
├───────────┼─────────────────────────────────────────┤
│  LAYER 2  │  Business Process                       │  Kunjungan, Pembinaan, Monitoring, Dokumentasi
├───────────┼─────────────────────────────────────────┤
│  LAYER 1  │  Master Data                            │  IKM, KBLI, Produk, Wilayah, Referensi
└─────────────────────────────────────────────────────┘
```

### Arsitektur Teknologi

```
┌──────────────────┐     HTTP/REST      ┌──────────────────┐
│                  │ ◄────────────────► │                  │
│  Laravel App     │                    │  Python AI       │
│  (Filament 4)    │  AiServiceClient   │  Service (v3)    │
│                  │ ─────────────────► │  (FastAPI)       │
│  Port: 8000      │                    │  Port: 8000      │
└────────┬─────────┘                    └────────┬─────────┘
         │                                       │
    ┌────▼─────┐   ┌─────────┐              ┌────▼─────┐
    │PostgreSQL│◄──┤  Redis  │              │PostgreSQL│
    │+ PostGIS │   │ Session │              │ (Direct) │
    └──────────┘   │ Cache   │              └──────────┘
                   │ Queue   │
                   └─────────┘
```

**Komunikasi antar-service:**

- Laravel → Python AI via `App\Services\AiServiceClient` (HTTP client dengan retry & configurable timeout)
- AI Service URL dikonfigurasi melalui `AI_SERVICE_URL` di `.env`
- Background jobs di-dispatch via Redis queue (`queue:listen`)

---

## ⚙️ Technology Stack

### Backend — PHP / Laravel

| Teknologi         | Versi  | Fungsi                                                |
| ----------------- | ------ | ----------------------------------------------------- |
| PHP               | ^8.3   | Server-side runtime                                   |
| Laravel Framework | ^13.8  | Core web application framework                        |
| Laravel Filament  | ^4.0   | Admin panel & dashboard framework                     |
| Filament Shield   | ^4.2   | Role-based access control (auto-generate permissions) |
| Laravel Magellan  | ^2.2   | Geospatial / PostGIS integration                      |
| Spatie Permission | ^6.21  | Role & permission management                          |
| Laravel Auditing  | ^14.0  | Audit trail logging                                   |
| Maatwebsite Excel | ^3.1   | Import/export Excel                                   |
| PHPOffice PHPWord | *      | Generate dokumen Word                                 |
| Predis            | ^3.5   | Redis client                                          |
| Laravel-Lang      | ^6.8   | Internationalisasi (i18n, locale:`id`)              |
| Laravel Tinker    | ^3.0   | REPL/interactive shell                                |
| Laravel Pail      | ^1.2.5 | Real-time log viewer                                  |
| Laravel Pao       | ^1.0.6 | Dev tooling                                           |

### Frontend

| Teknologi       | Versi  | Fungsi                            |
| --------------- | ------ | --------------------------------- |
| Tailwind CSS    | ^4.3.1 | Utility-first CSS framework       |
| Vite            | ^8.0.0 | Frontend build tool & dev server  |
| Leaflet         | 1.9.4  | Peta interaktif (via CDN)         |
| Instrument Sans | —     | Tipografi aplikasi (Bunny Fonts)  |
| Concurrently    | ^9.0.1 | Parallel process runner untuk dev |

### AI Service — Python (v3.0)

| Teknologi     | Fungsi                              |
| ------------- | ----------------------------------- |
| FastAPI       | Web API framework                   |
| Uvicorn       | ASGI server                         |
| SQLAlchemy    | SQL toolkit & ORM                   |
| Pandas        | Data analysis & manipulation        |
| Polars        | High-performance data frames        |
| RapidFuzz     | Fuzzy string matching               |
| psycopg       | PostgreSQL adapter                  |
| OpenPyXL      | Excel file handling                 |
| tqdm          | Progress bar untuk batch processing |
| python-dotenv | Environment management              |
| Pydantic      | Data validation & settings          |

### Database & Infrastructure

| Teknologi            | Fungsi                        |
| -------------------- | ----------------------------- |
| PostgreSQL + PostGIS | Primary database + geospasial |
| Redis                | Session, cache, queue broker  |
| Git                  | Version control               |
| PHPUnit ^12.5        | Automated testing             |
| Laravel Pint ^1.27   | Code style fixer (PSR-12)     |
| Mockery ^1.6         | Mock objects for testing      |
| Collision ^8.6       | Beautiful error reporting     |

---

## 📦 Modul Sistem

### 1. 🏠 Beranda (WARGI Intelligence Center)

Dashboard utama dengan routing otomatis berdasarkan role — menjawab *"Apa yang perlu saya kerjakan hari ini?"*

Widgets: `HeroHeader`, `MetricsOverview`, `DecisionMap`, `RecommendationChart`, `ClusterChart`, `ActivityTimeline`

### 2. 📂 Data Industri

| Sub-Modul | Resource                | Model                                                                  |
| --------- | ----------------------- | ---------------------------------------------------------------------- |
| Data IKM  | `IkmResource`         | `Ikm` — termasuk governance fields, eligibility, profil publik      |
| KBLI      | `KbliResource`        | `Kbli`, `KbliVersion` — klasifikasi dengan status aktif/non-aktif |
| Produk    | `IkmProductResource`  | `IkmProduct` — kategori via `IkmProductCategory` enum             |
| Legalitas | `IkmLegalityResource` | `IkmLegality`, `MasterLegality` — sertifikasi & NIB               |
| Media     | —                      | `IkmMedia` — foto & dokumentasi IKM                                 |

### 3. 🤝 Pembinaan

| Sub-Modul          | Resource                     | Deskripsi                                                      |
| ------------------ | ---------------------------- | -------------------------------------------------------------- |
| Agenda Pembinaan   | `AgendaPembinaanResource`  | Penjadwalan kegiatan, linked ke DevelopmentProgram             |
| Kunjungan Lapangan | `IkmVisitResource`         | Pencatatan kunjungan tim pembina (pivot:`ikm_visit_pembina`) |
| Program Pembinaan  | `ProgramPembinaanResource` | Legacy program pembinaan                                       |
| Riwayat Pembinaan  | `RiwayatPembinaanResource` | Histori pembinaan per IKM                                      |
| Profil Pembina     | `PembinaProfileResource`   | Data profil tim pembina/penyuluh                               |

### 4. 📋 Program Pembinaan (Development Programs)

| Sub-Modul            | Deskripsi                                                     |
| -------------------- | ------------------------------------------------------------- |
| Program Pembinaan    | Pengelolaan program (pelatihan, workshop, bimtek, dll.)       |
| Jenis Intervensi     | `InterventionType` — Klasifikasi jenis pembinaan           |
| Bidang Intervensi    | `InterventionField` — Bidang yang dibina                   |
| Topik Intervensi     | `InterventionTopic` — Topik spesifik pembinaan             |
| Pembicara/Narasumber | `ProgramSpeaker` — Data narasumber                         |
| Peserta              | `ProgramParticipant` — Peserta dengan import batch support |
| Finalisasi Program   | Workflow finalisasi & attendance tracking                     |

### 5. 📊 Analisis Industri (Intelligence)

| Sub-Modul          | Resource                              | Deskripsi                               |
| ------------------ | ------------------------------------- | --------------------------------------- |
| Kualitas Data      | `DataQualityScoreResource`          | ISO/IEC 25012 data quality assessment   |
| Kelayakan Industri | `IndustrialEligibilityRuleResource` | Rule-based eligibility governance       |
| Potensi Industri   | `IndustrialPotentialScoreResource`  | Indeks potensi industri                 |
| Klaster Industri   | `IndustrialClusterResource`         | Location Quotient & clustering          |
| Kriteria Penilaian | `DecisionMetricResource`            | Manajemen kriteria evaluasi (5 dimensi) |
| Sesi AHP           | `AhpSessionResource`                | Multi-expert AHP weighting workflow     |
| Calculation Run    | `CalculationRunResource`            | Versi & audit metode analisis           |
| Rekomendasi        | `RecommendationResource`            | Hasil prioritas dengan TOPSIS score     |
| AI Log             | `AiLogResource`                     | Logging semua panggilan AI service      |

### 6. 📂 Data Import (OSS)

| Sub-Modul    | Deskripsi                                      |
| ------------ | ---------------------------------------------- |
| Import Batch | Upload & tracking batch import data OSS        |
| OSS Raw Data | Data mentah dari sistem OSS                    |
| ETL Pipeline | Transform OSS → IKM 360 via Python AI Service |

### 7. 📈 Dashboard Multi-Role

| Dashboard   | Route                            | Widgets                                                                                                                                |
| ----------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Super Admin | `/admin/dashboard-super-admin` | SystemStatus, AhpSessionOverview, PembinaanProgress, PembinaanTrend, IkmVisitMonitoring, UserStats, UserActivity, QuickActions         |
| Pembina     | `/admin/dashboard-pembina`     | PembinaOverview, DecisionMap, ActivityTimeline, MyAssignments                                                                          |
| Pimpinan    | `/admin/dashboard-pimpinan`    | HeroHeader, MetricsOverview, AhpSessionOverview, PembinaanProgress, PembinaanTrend, RecommendationChart, ClusterChart, ExecutiveExport |

### 8. 📄 Laporan

| Halaman                       | Deskripsi                                       |
| ----------------------------- | ----------------------------------------------- |
| Laporan Kunjungan & Pembinaan | Laporan visitasi lapangan dengan filter pembina |
| Laporan Kinerja Pembina       | Performance report per pembina (export Excel)   |

### 9. ⚙️ Administrasi Sistem

| Sub-Modul          | Deskripsi                                                                          |
| ------------------ | ---------------------------------------------------------------------------------- |
| Manajemen Pengguna | `UserResource` — CRUD pengguna dengan role assignment                           |
| Manajemen Role     | `RoleResource` — via Filament Shield                                            |
| Konfigurasi Sistem | `ManageSettings` — Key-value settings (nama, logo, email, geospasial, keamanan) |
| Audit Trail        | `AuditTrailResource` — Log seluruh aktivitas pengguna                           |
| Impersonation      | Switch akun untuk testing (`/admin/leave-impersonation`)                         |

---

## 🗃️ Model Data

### Master Data (`App\Models\DataIndustri`)

| Model              | Tabel                 | Deskripsi                                                                        |
| ------------------ | --------------------- | -------------------------------------------------------------------------------- |
| `Ikm`            | `ikms`              | Data utama IKM — pekerja, modal, alamat, governance, eligibility, profil publik |
| `Kbli`           | `kblis`             | Klasifikasi Baku Lapangan Usaha Indonesia                                        |
| `KbliVersion`    | `kbli_versions`     | Versi KBLI                                                                       |
| `IkmKbli`        | `ikm_kbli`          | Pivot IKM ↔ KBLI (dengan`is_primary`)                                         |
| `IkmProduct`     | `ikm_products`      | Produk industri, kapasitas, sertifikasi                                          |
| `IkmLegality`    | `ikm_legalities`    | Legalitas usaha per IKM                                                          |
| `MasterLegality` | `master_legalities` | Referensi jenis legalitas                                                        |
| `IkmMedia`       | `ikm_media`         | Media/foto IKM                                                                   |

### Pembinaan (`App\Models\Pembinaan`)

| Model                | Deskripsi                       |
| -------------------- | ------------------------------- |
| `IkmVisit`         | Kunjungan lapangan ke IKM       |
| `PembinaProfile`   | Profil petugas pembina/penyuluh |
| `RiwayatPembinaan` | Histori pembinaan per IKM       |
| `AgendaPembinaan`  | Jadwal kegiatan pembinaan       |
| `ProgramPembinaan` | Legacy program pembinaan        |

### Program Pembinaan (Root Models)

| Model                      | Deskripsi                                                           |
| -------------------------- | ------------------------------------------------------------------- |
| `DevelopmentProgram`     | Program pembinaan lengkap (intervensi, jadwal, peserta, finalisasi) |
| `ProgramParticipant`     | Peserta program                                                     |
| `ProgramSpeaker`         | Narasumber                                                          |
| `InterventionType`       | Jenis intervensi                                                    |
| `InterventionField`      | Bidang intervensi                                                   |
| `InterventionTopic`      | Topik intervensi                                                    |
| `ParticipantImportBatch` | Batch import peserta                                                |

### Intelligence (`App\Models\Intelligence`)

| Model                         | Deskripsi                                                          |
| ----------------------------- | ------------------------------------------------------------------ |
| `AhpSession`                | Sesi Analytic Hierarchy Process (multi-expert)                     |
| `AhpSessionExpert`          | Expert per sesi AHP                                                |
| `AhpPairwiseComparison`     | Perbandingan berpasangan AHP                                       |
| `AhpCalculation`            | Perhitungan AHP                                                    |
| `AhpResult`                 | Hasil bobot AHP                                                    |
| `DecisionMetric`            | Kriteria penilaian (need, readiness, impact, fairness, confidence) |
| `DecisionWeight`            | Bobot kriteria hybrid (AHP / Entropy)                              |
| `DataQualityScore`          | Skor kualitas data ISO/IEC 25012                                   |
| `QualityDimension`          | Dimensi kualitas data                                              |
| `QualityDimensionWeight`    | Bobot per dimensi kualitas                                         |
| `IndustrialCluster`         | Klaster industri + Location Quotient                               |
| `IndustrialPotentialScore`  | Indeks potensi industri                                            |
| `IndustrialEligibilityRule` | Rule eligibility industri                                          |
| `CalculationRun`            | Satu run perhitungan TOPSIS                                        |
| `Recommendation`            | Rekomendasi prioritas pembinaan                                    |
| `RecommendationScore`       | Skor TOPSIS per IKM                                                |
| `RecommendationFeedback`    | Feedback atas rekomendasi                                          |
| `AiLog`                     | Log panggilan AI service                                           |

### Sistem

| Model             | Deskripsi                        |
| ----------------- | -------------------------------- |
| `User`          | Pengguna aplikasi (Spatie Roles) |
| `SystemSetting` | Key-value pengaturan sistem      |
| `ExportBatch`   | Batch export file                |

---

## 👥 Peran Pengguna & Dashboard

| Peran                                    | Akses                                        | Dashboard                       | Tanggung Jawab Utama                                                        |
| ---------------------------------------- | -------------------------------------------- | ------------------------------- | --------------------------------------------------------------------------- |
| **Super Admin** (`super_admin`)  | Seluruh modul                                | System Administration           | Konfigurasi sistem, manajemen pengguna, menjalankan analisis, impersonation |
| **Pembina/Penyuluh** (`pembina`) | Agenda, Kunjungan, Penilaian, Laporan        | Pembinaan IKM                   | Pelaksanaan pembinaan lapangan, pencatatan kunjungan                        |
| **Pimpinan** (`pimpinan`)        | Dashboard, Monitoring, Peta, Laporan, Export | Executive Decision Intelligence | Pengambilan keputusan strategis, monitoring pembinaan                       |

**Fitur khusus per role:**

- **Super Admin**: Quick Actions widget, system status monitoring, user activity tracking, data import/export, AI pipeline execution
- **Pembina**: My Assignments widget, overview tugas, peta kunjungan, timeline aktivitas
- **Pimpinan**: Hero header, metrics overview, AHP session tracking, pembinaan trend analysis, cluster chart, executive export (Word/Excel)

> Seluruh aktivitas pengguna tercatat dalam **audit log**.
> Dashboard routing otomatis berdasarkan role saat login.

---

## 🧠 AI Decision Intelligence Pipeline

WARGI mengintegrasikan layanan AI berbasis Python (v3.0) yang menjalankan **Decision Intelligence Pipeline** melalui FastAPI:

```
┌─────────────────────────────────────────────────────────────────┐
│              Decision Intelligence Pipeline v3.0                │
│                                                                 │
│  ① KBLI Primary Resolver                                       │
│       └── Resolusi klasifikasi industri utama                   │
│  ② Industrial Eligibility Governance                            │
│       └── Rule-based filtering kelayakan industri               │
│  ③ ISO/IEC 25012 Data Quality Assessment                        │
│       └── Penilaian 6+ dimensi kualitas data                   │
│  ④ Location Quotient & Cluster Analysis                         │
│       └── Analisis konsentrasi & pengelompokan industri        │
│  ⑤ Industrial Potential Index                                   │
│       └── Indeks potensi berbasis multi-kriteria               │
│  ⑥ Hybrid Weighting (AHP + Entropy Ready)                      │
│       └── Pembobotan via Random Forest Gini Importance         │
│  ⑦ TOPSIS V8.2 + Random Forest Ensemble                        │
│       └── Multi-criteria ranking via ML                        │
│  ⑧ Evidence Builder                                             │
│       └── Konstruksi evidence chain untuk rekomendasi          │
│  ⑨ Explainable AI (XAI)                                        │
│       └── Natural language explanation per rekomendasi         │
└─────────────────────────────────────────────────────────────────┘
```

### AI/ML Engine Registry (14 Engines)

| Engine               | File                               | Fungsi                                                |
| -------------------- | ---------------------------------- | ----------------------------------------------------- |
| Base Engine          | `base_engine.py`                 | Abstract base class untuk semua engine                |
| KBLI Resolver        | `kbli_primary_resolver.py`       | Resolusi KBLI primer per IKM                          |
| Eligibility Engine   | `eligibility_engine.py`          | Governance kelayakan industri                         |
| Data Quality Engine  | `data_quality_engine.py`         | Penilaian ISO/IEC 25012                               |
| Cluster Engine       | `cluster_engine.py`              | Analisis klaster & Location Quotient                  |
| Industrial Potential | `industrial_potential_engine.py` | Indeks potensi industri                               |
| Random Forest        | `random_forest_engine.py`        | Ensemble ML untuk scoring & feature importance (19KB) |
| LSTM Engine          | `lstm_engine.py`                 | Temporal trend analysis                               |
| Scoring Engine       | `scoring_engine.py`              | Komputasi skor berbobot                               |
| Decision Matrix      | `decision_matrix_builder.py`     | Matriks keputusan TOPSIS                              |
| Weight Repository    | `weight_repository.py`           | Repository bobot dari database                        |
| Evidence Builder     | `evidence_builder.py`            | Konstruksi evidence rekomendasi                       |
| Explanation Engine   | `explanation_engine.py`          | Natural language XAI output                           |

### API Endpoints AI Service

| Endpoint                                      | Method | Fungsi                      |
| --------------------------------------------- | ------ | --------------------------- |
| `/`                                         | GET    | Health check & version info |
| `/health/database`                          | GET    | Cek koneksi database        |
| `/health/pipeline`                          | GET    | Status kesiapan pipeline    |
| `/imports/{batch_id}/process`               | POST   | Proses import batch OSS     |
| `/transforms/oss/{batch_id}`                | POST   | Transform OSS → IKM        |
| `/transforms/kbli/{batch_id}`               | POST   | Transform KBLI              |
| `/intelligence/kbli-primary`                | POST   | Resolve KBLI primer         |
| `/intelligence/eligibility`                 | POST   | Hitung eligibility          |
| `/intelligence/data-quality/{batch_id}`     | POST   | Hitung data quality scores  |
| `/intelligence/clusters/{batch_id}`         | POST   | Generate klaster industri   |
| `/intelligence/potential/{batch_id}`        | POST   | Hitung indeks potensi       |
| `/intelligence/ahp`                         | POST   | Generate AHP weights        |
| `/intelligence/topsis/{calculation_run_id}` | POST   | Run TOPSIS + Random Forest  |
| `/recommendations/analyze/{batch_id}`       | POST   | Full pipeline execution     |

### Feature Extraction Layer

| Feature           | File                     | Deskripsi                            |
| ----------------- | ------------------------ | ------------------------------------ |
| Profile Feature   | `profile_feature.py`   | Fitur profil IKM                     |
| KBLI Feature      | `kbli_feature.py`      | Fitur klasifikasi industri           |
| Location Feature  | `location_feature.py`  | Fitur lokasi & wilayah               |
| Pembinaan Feature | `pembinaan_feature.py` | Fitur riwayat pembinaan              |
| Feature Service   | `feature_service.py`   | Orchestrator semua feature extractor |

---

## ⚡ Background Jobs & Queue

Semua heavy-processing berjalan di background via Redis queue:

| Job                                | File                                   | Deskripsi                               |
| ---------------------------------- | -------------------------------------- | --------------------------------------- |
| `AnalyzeImportFileJob`           | `AnalyzeImportFileJob.php`           | Analisis file import sebelum processing |
| `ProcessOssImportBatch`          | `ProcessOssImportBatch.php`          | Proses batch import OSS                 |
| `ProcessOssTransformJob`         | `ProcessOssTransformJob.php`         | Transform OSS → IKM via AI Service     |
| `ProcessIntelligenceAnalysisJob` | `ProcessIntelligenceAnalysisJob.php` | Jalankan pipeline Intelligence          |
| `RunRecommendationAnalysisJob`   | `RunRecommendationAnalysisJob.php`   | Jalankan analisis rekomendasi TOPSIS    |
| `GenerateIkmExportJob`           | `GenerateIkmExportJob.php`           | Generate export IKM (async)             |

Jalankan queue worker:

```bash
php artisan queue:listen --tries=1 --timeout=0
```

---

## 🔔 Notifikasi

| Notifikasi                     | Trigger                              |
| ------------------------------ | ------------------------------------ |
| `AiAnalysisComplete`         | Pipeline AI selesai dijalankan       |
| `NewRecommendationAvailable` | Rekomendasi baru tersedia            |
| `UpcomingVisitReminder`      | Pengingat kunjungan yang akan datang |
| `UserCreatedNotification`    | Akun pengguna baru dibuat            |
| `PasswordResetNotification`  | Reset password                       |

---

## 🌐 Fitur Publik

| Route         | Controller                     | Deskripsi                                                                            |
| ------------- | ------------------------------ | ------------------------------------------------------------------------------------ |
| `/`         | Closure                        | Landing page dengan statistik IKM (total IKM, pekerja, modal, avg quality, clusters) |
| `/ikm`      | `IkmKatalogController@index` | Katalog/direktori publik IKM                                                         |
| `/ikm/{id}` | `IkmKatalogController@show`  | Detail profil publik IKM                                                             |

---

## 📥 Import & Export

### Import

| Kelas                          | Deskripsi                               |
| ------------------------------ | --------------------------------------- |
| `OssDataImport`              | Import data OSS (Excel → raw data)     |
| `OssImportService`           | Orchestrator import flow                |
| `OssHeaderMapper`            | Pemetaan header Excel ke kolom database |
| `OssValidationService`       | Validasi data import                    |
| `OssTransformService`        | Transform data OSS                      |
| `ParticipantImportService`   | Import peserta program pembinaan        |
| `ParticipantTemplateService` | Generate template Excel peserta         |

### Export

| Kelas                       | Format     | Deskripsi                         |
| --------------------------- | ---------- | --------------------------------- |
| `IkmExport`               | Excel      | Export data IKM lengkap           |
| `RecommendationExport`    | Excel      | Export rekomendasi pembinaan      |
| `PerformanceReportExport` | Excel      | Export laporan kinerja pembina    |
| `ProgramAttendanceExport` | Excel      | Export daftar hadir program       |
| `FastIkmCsvExportService` | CSV        | High-performance export IKM       |
| `ExecutiveExportWidget`   | Word/Excel | Export laporan eksekutif pimpinan |

---

## 📋 Prasyarat

Pastikan software berikut telah terinstall:

| Software   | Versi Minimum | Catatan                                                                 |
| ---------- | ------------- | ----------------------------------------------------------------------- |
| PHP        | 8.3+          | Dengan ekstensi:`pdo_pgsql`, `redis`, `gd`, `zip`, `mbstring` |
| Composer   | 2.x+          | PHP dependency manager                                                  |
| Node.js    | 18+           | Untuk build frontend assets                                             |
| npm        | 9+            | Node.js package manager                                                 |
| PostgreSQL | 15+           | Dengan ekstensi**PostGIS**                                        |
| Redis      | 7+            | Untuk session, cache, dan queue                                         |
| Python     | 3.11+         | Untuk AI service                                                        |
| Git        | 2.x           | Version control                                                         |

---

## 🚀 Instalasi & Setup

### 1. Clone Repository

```bash
git clone https://github.com/alamahul/wargi.git
cd wargi
```

### 2. Setup Laravel (Backend)

```bash
# Install PHP dependencies
composer install

# Salin environment file
cp .env.example .env

# Generate application key
php artisan key:generate
```

### 3. Konfigurasi Environment

Edit file `.env` sesuai environment Anda:

```env
APP_NAME="WARGI IKM"
APP_ENV=local
APP_URL=http://localhost:8000

APP_LOCALE=id
APP_FALLBACK_LOCALE=id
APP_FAKER_LOCALE=id_ID

# Database (PostgreSQL + PostGIS)
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=wargi
DB_USERNAME=postgres
DB_PASSWORD=your_password

# Redis
SESSION_DRIVER=redis
CACHE_STORE=redis
QUEUE_CONNECTION=redis
REDIS_CLIENT=predis
REDIS_HOST=127.0.0.1
REDIS_PORT=6379

# AI Service
AI_SERVICE_URL=http://localhost:8000

# Mail (development)
MAIL_MAILER=log
MAIL_FROM_ADDRESS="noreply@wargi-ikm.garutkab.go.id"
```

### 4. Migrasi & Seed Database

```bash
# Jalankan migrasi (96 migrations)
php artisan migrate

# (Opsional) Seed data awal
php artisan db:seed
```

### 5. Setup Frontend

```bash
# Install Node.js dependencies
npm install

# Build assets untuk production
npm run build
```

### 6. Setup AI Service (Python)

```bash
# Masuk ke direktori AI service
cd ai-service

# Buat virtual environment
python -m venv .venv

# Aktifkan virtual environment
# Windows:
.venv\Scripts\activate
# Linux/Mac:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Salin dan konfigurasi environment
cp .env.example .env
# Edit .env → sesuaikan DB_HOST, DB_NAME, DB_USER, DB_PASSWORD
```

### 7. Setup Hak Akses (Filament Shield)

```bash
php artisan shield:install
php artisan shield:generate --all
```

### 8. Quick Setup (Satu Perintah)

```bash
composer run-script setup
```

Perintah ini akan: install dependencies → copy .env → generate key → migrate → npm install → npm build.

---

## ▶️ Menjalankan Aplikasi

### Development (Semua Service Sekaligus)

```bash
# Menjalankan Laravel server + Queue worker + Vite dev server
composer run-script dev

# Menjalankan AI service (terminal terpisah)
composer run-script dev-ai
```

### Menjalankan Service Secara Terpisah

```bash
# Laravel development server
php artisan serve

# Queue worker (wajib untuk background jobs)
php artisan queue:listen --tries=1 --timeout=0

# Vite dev server (hot reload)
npm run dev

# AI service
cd ai-service
py -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Akses Aplikasi

| Service               | URL                                               |
| --------------------- | ------------------------------------------------- |
| Landing Page (Publik) | http://localhost:8000                             |
| Katalog IKM (Publik)  | http://localhost:8000/ikm                         |
| Admin Panel (Login)   | http://localhost:8000/admin                       |
| Dashboard Super Admin | http://localhost:8000/admin/dashboard-super-admin |
| Dashboard Pembina     | http://localhost:8000/admin/dashboard-pembina     |
| Dashboard Pimpinan    | http://localhost:8000/admin/dashboard-pimpinan    |
| AI Service Health     | http://localhost:8000/ (AI port)                  |
| AI API Docs (Swagger) | http://localhost:8000/docs (AI port)              |

---

## 📝 Perintah Tersedia

### Composer Scripts

| Perintah                         | Deskripsi                                         |
| -------------------------------- | ------------------------------------------------- |
| `composer run-script setup`    | Setup lengkap (install, key, migrate, build)      |
| `composer run-script dev`      | Menjalankan Laravel + Queue + Vite secara paralel |
| `composer run-script dev-ai`   | Menjalankan AI service (uvicorn)                  |
| `composer run-script dev-full` | Menjalankan seluruh service sekaligus             |
| `composer run-script migrate`  | Cache config → migrate → clear optimization     |
| `composer run-script seed`     | Seed database dengan data awal                    |
| `composer run-script test`     | Clear config → jalankan PHPUnit test suite       |

### Artisan Commands (Custom)

| Perintah                                   | Deskripsi                           |
| ------------------------------------------ | ----------------------------------- |
| `php artisan audit:database-structure`   | Audit struktur database             |
| `php artisan backfill:nib-legalities`    | Backfill data legalitas NIB         |
| `php artisan check:excel-rows`           | Cek jumlah baris file Excel         |
| `php artisan generate:participant-dummy` | Generate data dummy peserta program |
| `php artisan pipeline:recover`           | Recovery pipeline yang gagal        |
| `php artisan test:fast-ikm-export`       | Test fast CSV export                |
| `php artisan test:ikm-export`            | Test export IKM                     |

### Artisan Commands (Framework)

| Perintah                              | Deskripsi                                |
| ------------------------------------- | ---------------------------------------- |
| `php artisan serve`                 | Start development server                 |
| `php artisan migrate`               | Jalankan database migration              |
| `php artisan db:seed`               | Seed database                            |
| `php artisan queue:listen`          | Start queue worker                       |
| `php artisan shield:generate --all` | Generate permission untuk semua resource |
| `php artisan filament:upgrade`      | Upgrade Filament assets                  |
| `php artisan pint`                  | Fix code style (PSR-12)                  |

### NPM Scripts

| Perintah          | Deskripsi                              |
| ----------------- | -------------------------------------- |
| `npm run dev`   | Start Vite dev server (hot reload)     |
| `npm run build` | Build frontend assets untuk production |

---

## 🛠️ Scripts Manajemen

Proyek ini menyediakan script batch untuk memudahkan pengelolaan service development dan production. Semua script terletak di direktori [`scripts/`](scripts/).

| Script                                                                                      | Fungsi                                                                                              |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [`scripts/start-development-wargi.bat`](scripts/start-development-wargi.bat)               | Menjalankan seluruh service development (Laravel, Queue, Scheduler, AI Service) dan membuka browser |
| [`scripts/stop-wargi.bat`](scripts/stop-wargi.bat)                                         | Menghentikan seluruh service yang dijalankan oleh script development dan production premise          |
| [`scripts/start-production-premise-wargi.bat`](scripts/start-production-premise-wargi.bat) | Menjalankan service dalam mode production on-premise (queue daemon, tanpa auto-reload, tanpa Vite)   |
| [`scripts/start-production-ngrok-wargi.bat`](scripts/start-production-ngrok-wargi.bat)     | Menjalankan service production dengan tunneling Ngrok untuk akses publik                            |

### Menjalankan Development

```cmd
scripts\start-development-wargi.bat
```

Script ini akan:

1. Mengecek apakah setup sudah dilakukan (vendor, .env, build assets, venv AI service)
2. Menjalankan setup otomatis jika diperlukan (`composer run-script setup`)
3. Membuka 4 jendela terpisah untuk masing-masing service:
   - **Laravel Server** — `php artisan serve --port=8000`
   - **Queue Worker** — `php artisan queue:listen --tries=1 --timeout=0`
   - **Scheduler** — `php artisan schedule:run` (loop setiap 60 detik)
   - **AI Service** — `uvicorn main:app --reload --host 0.0.0.0 --port 8001`
4. Membuka browser ke Admin Panel (`/admin`) dan API Docs (`/docs`)

### Menghentikan Development

```cmd
scripts\stop-wargi.bat
```

### Menjalankan Production (On-Premise)

```cmd
scripts\start-production-premise-wargi.bat
```

Perbedaan mode production:

- Queue Worker menggunakan mode daemon: `php artisan queue:work --queue=high,default --tries=3 --timeout=7200`
- AI Service tanpa `--reload`
- Tidak menjalankan Vite dev server (menggunakan asset production yang sudah di-build)
- Setup hanya dijalankan jika diperlukan

> **Catatan:** Untuk lingkungan production sebenarnya, gunakan web server seperti Apache atau Nginx sebagai reverse proxy ke Laravel, bukan `php artisan serve`.

### Menjalankan Production dengan Ngrok

```cmd
scripts\start-production-ngrok-wargi.bat
```

Script ini akan:
1. Menjalankan Queue Worker, Scheduler, dan AI Service (port 8001)
2. Membuka tunnel Ngrok ke `wargi.test:80`
3. Menampilkan URL publik di jendela **NgrokTunnel**

> **Catatan:** Script ini tidak menjalankan `php artisan serve`. Pastikan Laravel sudah berjalan melalui web server host (misal: Laragon dengan virtual host `wargi.test`).

### URL Service

| Service               | URL                         |
| --------------------- | --------------------------- |
| Laravel Server        | http://localhost:8000       |
| Admin Panel           | http://localhost:8000/admin |
| AI API Docs (Swagger) | http://localhost:8001/docs  |
| Katalog IKM           | http://localhost:8000/ikm   |

Untuk dokumentasi lebih lanjut tentang script-script ini, lihat [`scripts/README.md`](scripts/README.md).

---

```
wargi/
├── app/                              # Laravel application code
│   ├── Console/Commands/             # Custom Artisan commands (7 commands)
│   ├── Enums/                        # PHP enumerations
│   │   ├── IkmProductCategory.php    # Kategori produk IKM
│   │   ├── NavigationGroup.php       # Grup navigasi sidebar
│   │   └── NavigationIcon.php        # Ikon navigasi
│   ├── Exports/                      # Excel export classes (4)
│   ├── Filament/                     # Filament admin panel
│   │   ├── Actions/                  # Custom Filament actions
│   │   ├── Pages/                    # Dashboard & setting pages
│   │   │   ├── Dashboard.php         # Intelligence Center (router)
│   │   │   ├── ManageSettings.php    # Konfigurasi Sistem (super_admin)
│   │   │   ├── LaporanKinerja.php    # Laporan Visitasi & Pembinaan
│   │   │   ├── PerformanceReport.php # Laporan Kinerja Pembina
│   │   │   ├── Pembina/Dashboard     # Dashboard Pembina
│   │   │   ├── Pimpinan/Dashboard    # Dashboard Pimpinan (Executive)
│   │   │   └── SuperAdmin/Dashboard  # Dashboard Super Admin
│   │   ├── Resources/                # Filament CRUD resources
│   │   │   ├── Administrasi/         # User, Role management
│   │   │   ├── AuditTrails/          # Audit trail viewer
│   │   │   ├── DataIndustri/         # IKM, KBLI, Produk, Legalitas (5 resources)
│   │   │   ├── DevelopmentPrograms/  # Program pembinaan + relasi
│   │   │   ├── Import/               # ImportBatches, OssRawData
│   │   │   ├── Intelligence/         # AHP, Data Quality, Recommendations (9 resources)
│   │   │   └── Pembinaan/            # Visit, Profil, Riwayat, Agenda (5 resources)
│   │   └── Widgets/                  # Dashboard widgets (20+)
│   │       ├── Dashboard/            # Shared widgets (10)
│   │       ├── Pembina/              # Pembina-specific widgets (2)
│   │       ├── Pimpinan/             # Pimpinan-specific widgets (1)
│   │       └── SuperAdmin/           # SuperAdmin-specific widgets (5)
│   ├── Http/Controllers/             # HTTP controllers
│   │   ├── ExportController.php      # Export rekomendasi
│   │   └── IkmKatalogController.php  # Katalog publik IKM
│   ├── Imports/                      # Excel import classes
│   ├── Jobs/                         # Queued background jobs (6)
│   ├── Models/                       # Eloquent models (31+)
│   │   ├── DataIndustri/             # Ikm, Kbli, IkmProduct, dll. (8 models)
│   │   ├── Intelligence/             # AHP, Decision, Recommendation, dll. (18 models)
│   │   └── Pembinaan/                # Visit, Profile, Riwayat, Agenda (5 models)
│   ├── Notifications/                # Notification classes (5)
│   ├── Policies/                     # Authorization policies (4 dirs + 4 files)
│   ├── Providers/                    # Service providers
│   └── Services/                     # Business logic services
│       ├── AiServiceClient.php       # HTTP gateway ke Python AI
│       ├── DashboardService.php      # Statistik dashboard (21KB)
│       ├── Export/                    # Fast CSV export service
│       ├── Import/                    # OSS import pipeline (4 services)
│       ├── Intelligence/Ahp/         # AHP workflow service
│       ├── UserManagement/           # Create user dari profil pembina
│       └── ...                       # Laporan, Participant, dll.
│
├── ai-service/                       # Python AI microservice (v3.0)
│   ├── main.py                       # FastAPI entry point (14 endpoints)
│   ├── core/                         # Database config & utilities
│   ├── etl/                          # ETL: OSS importer, reader, mapper
│   ├── features/                     # Feature extraction layer (5 extractors)
│   ├── intelligence/                 # ML engines (14 engines)
│   ├── services/                     # Business services (8 services)
│   ├── transform/                    # Data transformation (IKM, KBLI)
│   ├── workers/                      # Background workers
│   ├── requirements.txt              # Python dependencies
│   └── test_*.py                     # Python test files
│
├── config/                           # Laravel configuration
├── database/                         # Database layer
│   ├── migrations/                   # 96 migration files
│   ├── seeders/                      # Database seeders
│   └── factories/                    # Model factories
├── docs/                             # Project documentation (17 docs)
├── lang/                             # Localization (Indonesian)
├── public/                           # Public assets
├── resources/                        # Views, CSS, JS
│   ├── css/                          # Tailwind CSS (app + Filament theme)
│   ├── js/                           # JavaScript
│   └── views/                        # Blade templates
├── routes/                           # Application routes
│   ├── web.php                       # Web routes (publik, export, impersonation)
│   └── console.php                   # Scheduled commands
├── storage/                          # Logs, cache, sessions, uploads
├── tests/                            # PHPUnit test suite
│   ├── Feature/                      # Feature tests (10+ tests)
│   │   ├── Ai/                       # AI integration tests
│   │   ├── Pembinaan/                # Pembinaan feature tests
│   │   └── Performance/              # Performance tests
│   └── Unit/                         # Unit tests (11 tests)
│       ├── AhpCalculationTest.php
│       ├── AhpSessionTest.php
│       ├── DecisionMetricTest.php
│       ├── ModelCastTest.php
│       ├── ModelRelationTest.php
│       └── ...
│
├── .env.example                      # Environment template
├── composer.json                     # PHP dependencies & scripts
├── package.json                      # Node.js dependencies
├── phpunit.xml                       # PHPUnit configuration
└── vite.config.js                    # Vite + Tailwind + Bunny Fonts
```

---

## 🧪 Testing

### Menjalankan Test Suite

```bash
# Menggunakan composer script
composer run-script test

# Atau langsung via artisan
php artisan test

# Dengan coverage
php artisan test --coverage

# Filter spesifik
php artisan test --filter=AhpSessionTest
```

### Struktur Testing

| Tipe          | Lokasi             | Tests | Deskripsi                                                    |
| ------------- | ------------------ | ----- | ------------------------------------------------------------ |
| Unit Tests    | `tests/Unit/`    | 11    | Pengujian isolated per komponen (AHP, Model Cast, Relations) |
| Feature Tests | `tests/Feature/` | 10+   | End-to-end per fitur (Dashboard, Auth, AI, Performance)      |

### Cakupan Unit Tests

| Test File                     | Target                         |
| ----------------------------- | ------------------------------ |
| `AhpCalculationTest`        | Logika kalkulasi AHP           |
| `AhpPairwiseComparisonTest` | Perbandingan berpasangan AHP   |
| `AhpResultTest`             | Hasil bobot AHP                |
| `AhpSessionTest`            | Workflow sesi AHP multi-expert |
| `CalculationRunTest`        | Calculation run lifecycle      |
| `DecisionMetricTest`        | Metrik keputusan 5 dimensi     |
| `DecisionWeightTest`        | Bobot keputusan hybrid         |
| `IkmModelTest`              | Model IKM & relasi             |
| `ModelCastTest`             | Eloquent cast validation       |
| `ModelRelationTest`         | Relasi antar model             |

### Cakupan Feature Tests

| Test File                   | Target                        |
| --------------------------- | ----------------------------- |
| `AccessAuthorizationTest` | Otorisasi per role            |
| `DashboardServiceTest`    | Service dashboard & statistik |
| `DataIntegrityTest`       | Integritas data antar-tabel   |
| `ExportServiceTest`       | Export Excel/CSV              |
| `ManageSettingsPageTest`  | Halaman konfigurasi sistem    |
| `ManageSettingsE2ETest`   | E2E konfigurasi sistem        |

### AI Service Testing

```bash
cd ai-service
python -m pytest
```

---

## 📖 Dokumentasi

Dokumentasi lengkap tersedia di direktori `docs/`:

| Dokumen                                                      | Deskripsi                    |
| ------------------------------------------------------------ | ---------------------------- |
| [Project Charter](docs/00_PROJECT_CHARTER.md)                 | Acuan utama pengembangan     |
| [Enterprise Architecture](docs/01_ENTERPRISE_ARCHITECTURE.md) | Arsitektur berlapis sistem   |
| [System Modules](docs/03_SYSTEM_MODULES.md)                   | Daftar modul dan fungsinya   |
| [Role Matrix](docs/04_ROLE_MATRIX.md)                         | Peran dan hak akses pengguna |
| [User Journey](docs/05_USER_JOURNEY.md)                       | Alur pengguna per role       |
| [Navigation Blueprint](docs/06_NAVIGATION_BLUEPRINT.md)       | Struktur menu dan navigasi   |
| [Product Blueprint](docs/07_PRODUCT_BLUEPRINT.md)             | Blueprint produk             |
| [Development Backlog](docs/08_DEVELOPMENT_BACKLOG.md)         | Backlog pengembangan         |
| [UI Audit Checklist](docs/08_UI_AUDIT_CHECKLIST.md)           | Checklist audit antarmuka    |
| [Technical Guide](docs/TECHNICAL_GUIDE.md)                    | Panduan teknis lengkap       |
| [User Guide](docs/USER_GUIDE.md)                              | Panduan penggunaan           |
| [Admin Guide](docs/ADMIN_GUIDE.md)                            | Panduan administrasi         |
| [API Guide](docs/API_GUIDE.md)                                | Panduan API AI Service       |
| [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)                  | Panduan deployment           |
| [Technology Stack](docs/TECHNOLOGY.md)                        | Dokumentasi teknologi detail |
| [Pembinaan Hierarchy](docs/pembinaan-hierarchy.md)            | Hierarki struktur pembinaan  |

---

## 🏛️ Prinsip Pengembangan

Seluruh pengembangan WARGI mengikuti 10 prinsip utama:

| #  | Prinsip                    | Penjelasan                                                         |
| -- | -------------------------- | ------------------------------------------------------------------ |
| 1  | **Business Driven**  | Fitur dikembangkan berdasarkan kebutuhan bisnis pemerintahan       |
| 2  | **Data Driven**      | Keputusan didukung oleh data dan analisis                          |
| 3  | **Explainable**      | Seluruh hasil analisis dapat dijelaskan                            |
| 4  | **Audit Ready**      | Seluruh proses dapat diaudit                                       |
| 5  | **Database Driven**  | Parameter berasal dari database, bukan hardcode                    |
| 6  | **Modular**          | Setiap komponen dapat dikembangkan secara mandiri                  |
| 7  | **Enterprise Ready** | Siap untuk skala enterprise                                        |
| 8  | **Production Ready** | Siap untuk deployment production                                   |
| 9  | **User Friendly**    | Antarmuka menggunakan bahasa pemerintahan, bukan istilah algoritma |
| 10 | **Sustainable**      | Pengembangan berkelanjutan dengan dokumentasi lengkap              |

---

## 📜 Konstitusi WARGI

Aturan pengembangan yang **wajib** diikuti:

1. ✅ Antarmuka menggunakan **bahasa bisnis pemerintahan**
2. ✅ Database dapat menggunakan istilah teknis
3. ❌ **Tidak ada hardcode kebijakan**
4. ✅ Seluruh parameter berasal dari **database** (via `SystemSetting`)
5. ✅ Seluruh metode memiliki **versi** (via `CalculationRun`)
6. ✅ Seluruh AI harus dapat **dijelaskan** (Explainable via `explanation_engine`)
7. ✅ Seluruh perubahan arsitektur wajib memiliki **ADR**
8. ✅ Seluruh sprint wajib **memperbarui dokumentasi**
9. ✅ Seluruh perubahan workflow harus **terdokumentasi**
10. ✅ AI memberikan **rekomendasi**, keputusan tetap berada pada **manusia**

---

## 🤝 Kontribusi

### Workflow Kontribusi

1. Fork repository ini
2. Buat branch baru (`git checkout -b feature/fitur-baru`)
3. Pastikan kode mengikuti **Konstitusi WARGI**
4. Jalankan `php artisan pint` untuk code style
5. Jalankan `composer test` untuk memastikan semua test pass
6. Commit perubahan (`git commit -m 'feat: tambah fitur baru'`)
7. Push ke branch (`git push origin feature/fitur-baru`)
8. Buat Pull Request

### Konvensi Commit

```
feat:     Fitur baru
fix:      Perbaikan bug
docs:     Perubahan dokumentasi
style:    Perubahan formatting (tidak mengubah logic)
refactor: Refactoring kode
test:     Penambahan/perbaikan test
chore:    Perubahan build/tools
```

---

## 📄 Lisensi

Proyek ini bersifat **proprietary** dan dikembangkan untuk Dinas Perindustrian, Perdagangan, Energi dan Sumber Daya Mineral Kabupaten Garut.

---

## 📞 Kontak

**Pemilik Sistem:**
Dinas Perindustrian, Perdagangan, Energi dan Sumber Daya Mineral
Kabupaten Garut

---

<p align="center">
  <sub>WARGI IKM — Platform Decision Intelligence untuk Pembinaan IKM Kabupaten Garut</sub><br>
  <sub>AI Service v3.0 • 96 Migrations • 14 AI Engines • 31+ Models</sub><br>
  <sub>Dibangun dengan ❤️ menggunakan Laravel 13, Filament 4, FastAPI, dan PostgreSQL + PostGIS</sub>
</p>
