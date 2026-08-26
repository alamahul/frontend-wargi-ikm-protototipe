import { useState } from "react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Factory, Mail, Lock, ArrowRight, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export function LoginIKM() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = "/";
    }, 1500);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-950 p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-200/40 via-slate-50/10 to-slate-50 dark:from-teal-900/40 dark:via-slate-950/10 dark:to-slate-950"></div>
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-teal-400/20 dark:bg-teal-600/10 blur-[100px]"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 dark:bg-blue-600/10 blur-[100px]"></div>

        {/* Abstract shapes / Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjEiIGZpbGw9InJnYmEoMjAsIDE4NCwgMTY2LCAwLjIpIi8+PC9zdmc+')] opacity-50 z-0"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-[1000px] z-10 flex flex-col md:flex-row bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-white/50 dark:border-slate-800/50 rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Left Side: Illustration / Brand */}
        <div className="w-full md:w-5/12 bg-teal-600 p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-teal-500 via-teal-600 to-teal-800"></div>

          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium text-sm">Kembali ke Beranda</span>
            </Link>
          </div>

          <div className="relative z-10 my-12 md:my-0">
            <div className="w-20 h-20 bg-white/20 p-2 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <img src="/lambang-garut.webp" alt="Logo Garut" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Kembangkan<br />Usaha IKM Anda
            </h1>
            <p className="text-teal-50 text-sm md:text-base leading-relaxed opacity-90 max-w-sm">
              Masuk ke WARGI IKM untuk mengakses program pendampingan, memantau legalitas, dan memperluas jaringan pasar Anda bersama Disperindag Garut.
            </p>
          </div>


        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-7/12 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
          <div className="w-full max-w-md mx-auto">
            <div className="mb-10 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">Selamat Datang Kembali</h2>
              <p className="text-slate-500 dark:text-slate-400">Silakan masuk ke akun IKM Anda</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Email Perusahaan</label>
                <div className="relative group">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-teal-500 transition-colors" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="contoh@perusahaan.com"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Kata Sandi</label>
                  <Link to="/lupa-sandi" className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-700 hover:underline">
                    Lupa sandi?
                  </Link>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-teal-500 transition-colors" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-2 pb-4">
                <Checkbox id="remember" className="rounded-md border-slate-300 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500" />
                <label htmlFor="remember" className="text-sm text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  Ingat saya di perangkat ini
                </label>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-6 bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-lg shadow-teal-500/30 transition-all active:scale-[0.98] font-bold text-base flex items-center justify-center gap-2 group"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Masuk ke Dashboard
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 text-center">
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Belum memiliki akun IKM?{" "}
                <Link to="/sign-up" className="font-bold text-teal-600 dark:text-teal-400 hover:underline">
                  Daftar Sekarang
                </Link>
              </p>
            </div>

            <div className="mt-4 text-center">
              <Link to="/login-petugas" className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
                Masuk sebagai Petugas Disperindag
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
