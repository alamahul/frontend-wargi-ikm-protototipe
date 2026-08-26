import { Link } from "react-router";
import { ArrowLeft, Scale } from "lucide-react";

export function TermsOfService() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 hover:opacity-80 transition-opacity font-medium mb-6">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-xl flex items-center justify-center shrink-0">
              <Scale className="w-6 h-6" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Syarat & Ketentuan</h1>
          </div>
          <p className="text-slate-500 dark:text-slate-400">Terakhir diperbarui: 25 Agustus 2026</p>
        </div>

        <div className="glass bg-white/70 dark:bg-slate-900/70 p-8 md:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl prose prose-slate dark:prose-invert max-w-none prose-teal">
          <p className="lead text-lg text-slate-600 dark:text-slate-300">
            Selamat datang di platform WARGI IKM (Wadah Analisis dan Rekomendasi Garut Industri). Dengan mengakses dan menggunakan platform ini, Anda menyetujui untuk terikat dengan Syarat dan Ketentuan berikut.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">1. Pendahuluan</h2>
          <p>
            Platform WARGI IKM disediakan oleh Dinas Perindustrian dan Perdagangan Kabupaten Garut sebagai sarana pendataan, pembinaan, dan perluasan akses pasar bagi pelaku Industri Kecil dan Menengah (IKM).
          </p>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">2. Pendaftaran Akun</h2>
          <ul>
            <li>Anda harus merupakan perwakilan sah dari usaha IKM yang berdomisili atau beroperasi di Kabupaten Garut.</li>
            <li>Segala informasi yang diberikan saat pendaftaran harus akurat, terkini, dan dapat dipertanggungjawabkan kebenarannya.</li>
            <li>Anda bertanggung jawab penuh atas keamanan kata sandi akun Anda.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">3. Kewajiban Pengguna</h2>
          <p>
            Pengguna tidak diperkenankan untuk:
          </p>
          <ul>
            <li>Mengunggah data palsu mengenai perizinan, sertifikasi, atau laporan keuangan.</li>
            <li>Menggunakan platform untuk tujuan penipuan atau melanggar hukum yang berlaku di Indonesia.</li>
            <li>Mencoba meretas atau mengganggu operasional sistem keamanan platform.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">4. Hak Kekayaan Intelektual</h2>
          <p>
            Seluruh konten, logo, desain, dan perangkat lunak dalam platform WARGI IKM adalah hak milik Pemerintah Kabupaten Garut atau pemberi lisensinya. Pengguna hanya diberikan hak terbatas untuk menggunakan platform ini untuk keperluan usahanya.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">5. Perubahan Layanan & Syarat</h2>
          <p>
            Disperindag Garut berhak sewaktu-waktu mengubah, menangguhkan, atau menghentikan layanan (atau sebagian darinya) dengan atau tanpa pemberitahuan. Kami juga berhak mengubah Syarat & Ketentuan ini sewaktu-waktu.
          </p>
        </div>
      </div>
    </div>
  );
}
