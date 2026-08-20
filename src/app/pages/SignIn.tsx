import { useState } from "react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { BarChart3, Eye, EyeOff, ArrowLeft } from "lucide-react";

export function SignIn() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Left: Illustration Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden items-center justify-center p-12">
        {/* Background effects */}
        <div className="absolute -top-[30%] -right-[20%] w-[60vw] h-[60vw] rounded-full bg-teal-500/10 blur-3xl"></div>
        <div className="absolute -bottom-[30%] -left-[20%] w-[50vw] h-[50vw] rounded-full bg-orange-500/10 blur-3xl"></div>

        <div className="relative z-10 max-w-lg text-center space-y-8">
          {/* Inline SVG Illustration - Smart Industry */}
          <svg viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-md mx-auto drop-shadow-2xl">
            {/* Factory Building */}
            <rect x="50" y="120" width="120" height="140" rx="8" fill="#1e3a5f" stroke="#14b8a6" strokeWidth="2"/>
            <rect x="70" y="145" width="30" height="30" rx="4" fill="#14b8a6" opacity="0.3"/>
            <rect x="120" y="145" width="30" height="30" rx="4" fill="#14b8a6" opacity="0.3"/>
            <rect x="70" y="195" width="30" height="30" rx="4" fill="#14b8a6" opacity="0.3"/>
            <rect x="120" y="195" width="30" height="30" rx="4" fill="#14b8a6" opacity="0.3"/>
            {/* Door */}
            <rect x="95" y="225" width="30" height="35" rx="4" fill="#14b8a6" opacity="0.5"/>
            {/* Chimney */}
            <rect x="60" y="90" width="20" height="35" rx="3" fill="#1e3a5f" stroke="#14b8a6" strokeWidth="1.5"/>
            <rect x="140" y="100" width="15" height="25" rx="3" fill="#1e3a5f" stroke="#14b8a6" strokeWidth="1.5"/>
            {/* Smoke */}
            <circle cx="70" cy="75" r="8" fill="#14b8a6" opacity="0.15"/>
            <circle cx="65" cy="60" r="6" fill="#14b8a6" opacity="0.1"/>
            <circle cx="72" cy="48" r="5" fill="#14b8a6" opacity="0.08"/>

            {/* Data Center / Server */}
            <rect x="230" y="140" width="120" height="120" rx="8" fill="#1e3a5f" stroke="#f97316" strokeWidth="2"/>
            <rect x="245" y="155" width="90" height="18" rx="3" fill="#0f172a"/>
            <circle cx="255" cy="164" r="3" fill="#14b8a6"/>
            <circle cx="265" cy="164" r="3" fill="#14b8a6" opacity="0.5"/>
            <rect x="280" y="161" width="40" height="6" rx="2" fill="#14b8a6" opacity="0.3"/>

            <rect x="245" y="183" width="90" height="18" rx="3" fill="#0f172a"/>
            <circle cx="255" cy="192" r="3" fill="#f97316"/>
            <circle cx="265" cy="192" r="3" fill="#f97316" opacity="0.5"/>
            <rect x="280" y="189" width="40" height="6" rx="2" fill="#f97316" opacity="0.3"/>

            <rect x="245" y="211" width="90" height="18" rx="3" fill="#0f172a"/>
            <circle cx="255" cy="220" r="3" fill="#14b8a6"/>
            <circle cx="265" cy="220" r="3" fill="#14b8a6" opacity="0.5"/>
            <rect x="280" y="217" width="40" height="6" rx="2" fill="#14b8a6" opacity="0.3"/>

            {/* Connection Lines */}
            <line x1="170" y1="190" x2="230" y2="190" stroke="#14b8a6" strokeWidth="2" strokeDasharray="6 3" opacity="0.6"/>
            <circle cx="200" cy="190" r="4" fill="#14b8a6" opacity="0.8"/>

            {/* Gear Icon */}
            <circle cx="200" cy="80" r="25" fill="#1e3a5f" stroke="#f97316" strokeWidth="2"/>
            <circle cx="200" cy="80" r="12" fill="none" stroke="#f97316" strokeWidth="2"/>
            <circle cx="200" cy="80" r="4" fill="#f97316"/>
            {/* Gear teeth */}
            <rect x="196" y="52" width="8" height="10" rx="2" fill="#f97316"/>
            <rect x="196" y="98" width="8" height="10" rx="2" fill="#f97316"/>
            <rect x="172" y="76" width="10" height="8" rx="2" fill="#f97316"/>
            <rect x="218" y="76" width="10" height="8" rx="2" fill="#f97316"/>

            {/* Ground Line */}
            <line x1="30" y1="260" x2="370" y2="260" stroke="#14b8a6" strokeWidth="1" opacity="0.3"/>

            {/* Growth Chart Arrow */}
            <polyline points="310,130 330,110 350,95" fill="none" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round"/>
            <polygon points="352,88 358,98 348,98" fill="#14b8a6"/>
          </svg>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Platform Digital IKM Garut</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Masuk ke sistem untuk mengelola data industri, mengakses program pembinaan, dan memantau perkembangan IKM Anda secara real-time.
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-teal-500"></div>
              Data Aman & Terenkripsi
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              Terdaftar Resmi
            </div>
          </div>
        </div>
      </div>

      {/* Right: Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 md:px-16 py-12 bg-background relative">
        {/* Back to Home */}
        <div className="absolute top-6 left-6">
          <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
        </div>

        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-md">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold tracking-tight text-lg leading-tight block">WARGI IKM</span>
              <span className="text-[10px] text-muted-foreground uppercase font-semibold tracking-wider">Garut Industri</span>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Masuk ke Akun Anda</h1>
            <p className="text-muted-foreground">Selamat datang kembali! Silakan masuk untuk melanjutkan.</p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Alamat Email</label>
              <input
                id="email"
                type="email"
                placeholder="contoh@email.com"
                className="w-full px-4 py-3 rounded-xl border border-border/60 bg-background focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-sm"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium">Kata Sandi</label>
                <Link to="#" className="text-xs text-teal-600 hover:text-teal-700 font-medium">Lupa Kata Sandi?</Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-border/60 bg-background focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-sm pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input id="remember" type="checkbox" className="rounded border-border accent-teal-500" />
              <label htmlFor="remember" className="text-sm text-muted-foreground">Ingat saya</label>
            </div>

            <Button className="w-full rounded-xl h-12 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold text-sm shadow-lg shadow-teal-500/20 transition-all">
              Masuk
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-background px-4 text-muted-foreground">atau</span>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Belum punya akun?{" "}
            <Link to="/sign-up" className="text-teal-600 hover:text-teal-700 font-semibold">
              Daftar IKM Sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
