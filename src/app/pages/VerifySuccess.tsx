import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function VerifySuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] rounded-full bg-green-500/10 blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md px-4 py-8">
        <div className="glass p-10 rounded-3xl shadow-2xl border border-green-500/30 text-center relative overflow-hidden">
          {/* Confetti or decorative elements could go here */}
          
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-500/10 mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          
          <h1 className="text-3xl font-bold text-foreground mb-4">Verifikasi Berhasil!</h1>
          
          <p className="text-muted-foreground text-base leading-relaxed mb-8">
            Selamat! Akun IKM Anda telah diverifikasi oleh Dinas dan kini aktif. Anda sekarang memiliki akses penuh ke layanan pendampingan dan fasilitasi dari Disperindag Kabupaten Garut.
          </p>
          
          <Link to="/sign-in" className="block w-full">
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/30 py-6 rounded-xl font-semibold text-lg group transition-all">
              Masuk ke Dashboard
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
