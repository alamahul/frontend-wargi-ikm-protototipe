import { useState } from "react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { BarChart3, Eye, EyeOff, ArrowLeft, Check } from "lucide-react";

export function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Left: Illustration Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden items-center justify-center p-12">
        {/* Background effects */}
        <div className="absolute -top-[30%] -left-[20%] w-[60vw] h-[60vw] rounded-full bg-orange-500/10 blur-3xl"></div>
        <div className="absolute -bottom-[30%] -right-[20%] w-[50vw] h-[50vw] rounded-full bg-teal-500/10 blur-3xl"></div>

        <div className="relative z-10 max-w-lg text-center space-y-8">
          {/* Inline SVG Illustration - Growth & Collaboration */}
          <svg viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-md mx-auto drop-shadow-2xl">
            {/* Bar Chart / Growth */}
            <rect x="60" y="200" width="35" height="60" rx="4" fill="#14b8a6" opacity="0.6"/>
            <rect x="105" y="170" width="35" height="90" rx="4" fill="#14b8a6" opacity="0.75"/>
            <rect x="150" y="140" width="35" height="120" rx="4" fill="#14b8a6"/>
            <rect x="195" y="110" width="35" height="150" rx="4" fill="#f97316" opacity="0.9"/>

            {/* Growth Arrow */}
            <polyline points="70,195 120,165 165,135 210,105" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <polygon points="215,98 220,108 210,108" fill="#ffffff"/>

            {/* Person 1 - Collaborator */}
            <circle cx="290" cy="130" r="18" fill="#1e3a5f" stroke="#14b8a6" strokeWidth="2"/>
            <circle cx="290" cy="124" r="8" fill="#14b8a6" opacity="0.5"/>
            <path d="M274 160 C274 148 306 148 306 160" fill="#14b8a6" opacity="0.3"/>

            {/* Person 2 - Business Owner */}
            <circle cx="340" cy="150" r="18" fill="#1e3a5f" stroke="#f97316" strokeWidth="2"/>
            <circle cx="340" cy="144" r="8" fill="#f97316" opacity="0.5"/>
            <path d="M324 180 C324 168 356 168 356 180" fill="#f97316" opacity="0.3"/>

            {/* Handshake Symbol */}
            <path d="M300 190 L310 200 L330 185 L320 175 Z" fill="none" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>

            {/* Document / Certificate */}
            <rect x="270" y="210" width="60" height="50" rx="6" fill="#1e3a5f" stroke="#f97316" strokeWidth="1.5"/>
            <line x1="282" y1="225" x2="318" y2="225" stroke="#f97316" strokeWidth="1.5" opacity="0.5"/>
            <line x1="282" y1="235" x2="310" y2="235" stroke="#f97316" strokeWidth="1.5" opacity="0.3"/>
            <line x1="282" y1="245" x2="305" y2="245" stroke="#f97316" strokeWidth="1.5" opacity="0.2"/>

            {/* Star / Badge */}
            <polygon points="300,80 305,95 320,95 308,105 312,120 300,112 288,120 292,105 280,95 295,95" fill="#f97316" opacity="0.7"/>
            <circle cx="300" cy="100" r="5" fill="#f97316"/>

            {/* Ground Line */}
            <line x1="40" y1="260" x2="370" y2="260" stroke="#14b8a6" strokeWidth="1" opacity="0.3"/>

            {/* Small plant/growth icons */}
            <path d="M55 260 C55 250 60 245 65 240" fill="none" stroke="#14b8a6" strokeWidth="1.5" opacity="0.4"/>
            <circle cx="66" cy="238" r="3" fill="#14b8a6" opacity="0.3"/>
            <path d="M350 260 C350 252 355 248 358 243" fill="none" stroke="#14b8a6" strokeWidth="1.5" opacity="0.4"/>
            <circle cx="359" cy="241" r="3" fill="#14b8a6" opacity="0.3"/>
          </svg>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Bergabung dengan IKM Garut</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Daftarkan usaha Anda untuk mendapatkan akses pembinaan, pendampingan, dan peluang pasar yang lebih luas bersama Disperindag Garut.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-left">
            {["Pendampingan Usaha", "Sertifikasi Produk", "Akses Pembiayaan", "Pelatihan Digital"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-slate-400 text-xs">
                <div className="w-4 h-4 rounded-full bg-teal-500/20 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 text-teal-400" />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Registration Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 md:px-16 py-12 bg-background relative overflow-y-auto">
        {/* Back to Home */}
        <div className="absolute top-6 left-6">
          <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
        </div>

        <div className="w-full max-w-md space-y-6 mt-8">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 bg-white/10 p-1 flex items-center justify-center shadow-md rounded-xl">
              <img src="/lambang-garut.webp" alt="Logo Garut" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="font-bold tracking-tight text-lg leading-tight block">WARGI IKM</span>
              <span className="text-[10px] text-muted-foreground uppercase font-semibold tracking-wider">Garut Industri</span>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Daftarkan Usaha Anda</h1>
            <p className="text-muted-foreground text-sm">Isi data berikut untuk memulai pendaftaran IKM.</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label htmlFor="nama_usaha" className="text-sm font-medium">Nama Usaha / IKM</label>
              <input
                id="nama_usaha"
                type="text"
                placeholder="CV. Maju Bersama"
                className="w-full px-4 py-3 rounded-xl border border-border/60 bg-background focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="email_reg" className="text-sm font-medium">Email</label>
                <input
                  id="email_reg"
                  type="email"
                  placeholder="email@contoh.com"
                  className="w-full px-4 py-3 rounded-xl border border-border/60 bg-background focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-sm"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium">No. Telepon / WA</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="0812xxxxxxxx"
                  className="w-full px-4 py-3 rounded-xl border border-border/60 bg-background focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password_reg" className="text-sm font-medium">Kata Sandi</label>
              <div className="relative">
                <input
                  id="password_reg"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimal 8 karakter"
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

            <div className="space-y-2">
              <label htmlFor="confirm_password" className="text-sm font-medium">Konfirmasi Kata Sandi</label>
              <div className="relative">
                <input
                  id="confirm_password"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Ulangi kata sandi"
                  className="w-full px-4 py-3 rounded-xl border border-border/60 bg-background focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-sm pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input id="agree" type="checkbox" className="rounded border-border accent-teal-500 mt-0.5" />
              <label htmlFor="agree" className="text-xs text-muted-foreground leading-relaxed">
                Saya menyetujui <Link to="/terms-of-service" className="text-teal-600 font-medium hover:underline">Syarat & Ketentuan</Link> serta <Link to="/privacy-policy" className="text-teal-600 font-medium hover:underline">Kebijakan Privasi</Link> WARGI IKM.
              </label>
            </div>

            <Button className="w-full rounded-xl h-12 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold text-sm shadow-lg shadow-orange-500/20 transition-all">
              Daftar IKM Sekarang
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Sudah punya akun?{" "}
            <Link to="/login-ikm" className="text-teal-600 hover:text-teal-700 font-semibold">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
