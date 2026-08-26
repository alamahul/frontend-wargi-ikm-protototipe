import { Link } from "react-router";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { motion } from "framer-motion";

export function WaitingVerification() {
  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-950 p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-100/40 via-slate-50/10 to-slate-50 dark:from-teal-900/20 dark:via-slate-950/10 dark:to-slate-950"></div>
        <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-teal-400/20 dark:bg-teal-600/10 blur-[100px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[500px] z-10 glass bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-8 md:p-12 text-center"
      >
        <div className="relative mx-auto w-24 h-24 mb-6">
          <div className="absolute inset-0 bg-teal-100 dark:bg-teal-900/50 rounded-full animate-ping opacity-70"></div>
          <div className="relative w-full h-full bg-teal-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-teal-500/30">
            <Mail className="w-10 h-10" />
            <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-900 rounded-full p-1">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
            </div>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">
          Periksa Email Anda
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed text-sm md:text-base">
          Kami telah mengirimkan tautan verifikasi ke alamat email yang Anda daftarkan. Silakan klik tautan tersebut untuk menyelesaikan proses pendaftaran IKM Anda.
        </p>

        <div className="bg-slate-100 dark:bg-slate-800/50 rounded-xl p-4 mb-8 text-left border border-slate-200 dark:border-slate-700">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1 uppercase tracking-wider">Langkah Selanjutnya:</p>
          <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-2">
            <li className="flex gap-2">
              <span className="text-teal-500 font-bold">1.</span> Buka kotak masuk email (termasuk folder Spam/Junk)
            </li>
            <li className="flex gap-2">
              <span className="text-teal-500 font-bold">2.</span> Cari email dari <strong>WARGI IKM</strong>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-500 font-bold">3.</span> Klik tombol <strong>"Verifikasi Email Saya"</strong>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-6 rounded-xl shadow-lg transition-all active:scale-[0.98] font-bold">
            Saya Sudah Verifikasi
          </Button>
          
          <Link to="/" className="block">
            <Button variant="ghost" className="w-full text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 py-6 rounded-xl transition-colors">
              Kembali ke Beranda
            </Button>
          </Link>
        </div>
        
        <p className="mt-8 text-xs text-slate-500 dark:text-slate-500">
          Belum menerima email? <button className="font-semibold text-teal-600 dark:text-teal-400 hover:underline">Kirim ulang tautan</button>
        </p>
      </motion.div>
    </div>
  );
}
