import { Link } from "react-router";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-slate-900 dark:bg-slate-950 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[50%] -right-[10%] w-[70vw] h-[70vw] rounded-full bg-primary/10 blur-3xl opacity-30"></div>
        <div className="absolute -bottom-[50%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-teal-500/10 blur-3xl opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Siap Bawa Usaha Anda Naik Kelas?
          </h2>
          <p className="text-xl text-slate-300">
            Bergabunglah dengan ribuan IKM Garut lainnya untuk mendapatkan pendampingan, legalitas, dan akses pasar yang lebih luas.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Link to="/sign-up">
              <Button size="lg" className="px-8 bg-orange-500 hover:bg-orange-600 text-white border-0 h-14 text-lg w-full sm:w-auto shadow-lg shadow-orange-500/20">
                Daftar IKM Sekarang
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/direktori-ikm">
              <Button size="lg" variant="outline" className="px-8 bg-transparent text-white border-white/30 hover:bg-white/10 h-14 text-lg w-full sm:w-auto">
                Cari Direktori IKM
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
