import { Link } from "react-router";
import { ArrowLeft, Shield } from "lucide-react";

export function PrivacyPolicy() {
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
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Kebijakan Privasi</h1>
          </div>
          <p className="text-slate-500 dark:text-slate-400">Terakhir diperbarui: 25 Agustus 2026</p>
        </div>

        <div className="glass bg-white/70 dark:bg-slate-900/70 p-8 md:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl prose prose-slate dark:prose-invert max-w-none prose-teal">
          <p className="lead text-lg text-slate-600 dark:text-slate-300">
            Dinas Perindustrian dan Perdagangan Kabupaten Garut menghargai privasi Anda. Dokumen ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi data informasi usaha (IKM) Anda di platform WARGI IKM.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">1. Informasi yang Kami Kumpulkan</h2>
          <p>
            Saat Anda mendaftar dan menggunakan platform, kami dapat mengumpulkan:
          </p>
          <ul>
            <li><strong>Data Identitas:</strong> Nama lengkap, NIK, alamat email, dan nomor telepon pengelola/pemilik.</li>
            <li><strong>Data Usaha:</strong> Nama IKM, alamat usaha, titik koordinat peta (Geotagging), NPWP, KBLI, foto produk, dan omzet berkala.</li>
            <li><strong>Data Legalitas:</strong> Dokumen NIB, Sertifikat Halal, PIRT, dan BPOM (jika ada).</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">2. Penggunaan Informasi</h2>
          <p>
            Data yang terkumpul kami manfaatkan sepenuhnya untuk:
          </p>
          <ul>
            <li>Menyusun analitik dan <em>Decision Intelligence</em> guna merumuskan program pendampingan yang tepat sasaran.</li>
            <li>Menampilkan profil IKM Anda pada Peta Sebaran (Direktori IKM) yang dapat diakses publik guna keperluan promosi.</li>
            <li>Menghubungi Anda terkait pengumuman, program bantuan, atau pelatihan dari pemerintah daerah.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">3. Keamanan Data</h2>
          <p>
            Kami menggunakan protokol keamanan standar enkripsi berlapis untuk melindungi data kredensial dan informasi finansial Anda dari akses yang tidak sah. Akses terhadap basis data hanya diberikan kepada petugas Disperindag yang berwenang.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">4. Berbagi Informasi</h2>
          <p>
            Kami <strong>tidak akan menjual, menyewakan, atau mendistribusikan</strong> data pribadi maupun rahasia dagang Anda kepada pihak ketiga komersial mana pun. Kami hanya dapat membagikan data agregat (statistik umum) kepada lembaga negara lainnya dalam kerangka Satu Data Indonesia.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">5. Kontak Kami</h2>
          <p>
            Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini atau ingin melakukan penghapusan data IKM Anda dari platform, silakan hubungi kami di <strong>disperindag@garutkab.go.id</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
