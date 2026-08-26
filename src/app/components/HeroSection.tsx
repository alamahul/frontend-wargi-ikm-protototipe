import { useRef, useState, useEffect } from "react";
import { Link } from "react-router";
import { Button } from "./ui/button";
import { ChevronRight, Database, Shield, BarChart3 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function HeroSection() {
  const { language } = useLanguage();

  // Images for the masonry background
  const backgroundImages = [
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2072&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?q=80&w=2069&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=2069&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=2015&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?q=80&w=2073&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=2080&auto=format&fit=crop"
  ];

  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIdx((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-20 overflow-hidden">
      {/* Background Slider */}
      <div className="absolute inset-0 w-full h-full -z-20 overflow-hidden">
        {backgroundImages.map((src, idx) => (
          <div
            key={idx}
            // PERUBAHAN 1: Mengubah opacity-30 menjadi opacity-100 agar gambar dirender penuh
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentImageIdx ? "opacity-100 scale-105" : "opacity-0 scale-100"} transform`}
          >
            <img src={src} alt="Industri" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* Dark Transparent Overlay */}
      {/* PERUBAHAN 2: Mengurangi ketebalan warna gelap (dari /90 & /80 menjadi /60 & /40) */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/20 to-background/90 -z-10"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8 flex flex-col items-center">
          <div className="inline-block glass px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
            <span className="text-sm text-teal-300 font-medium flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Kabupaten Garut
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight font-extrabold leading-tight text-white drop-shadow-xl">
            Platform Digital Terpadu untuk <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">IKM Garut Naik Kelas</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-2xl font-light">
            Wadah Analisis dan Rekomendasi Garut Industri (WARGI). Platform digital terpadu untuk mempermudah pendaftaran, pelayanan, dan pembinaan Industri Kecil Menengah agar lebih maju dan berdaya saing.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-6">
            <Link to="/direktori-ikm">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 px-8 py-6 text-lg group text-white shadow-xl shadow-orange-500/20 border-none rounded-xl">
                <span>Lihat Direktori IKM</span>
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/tentang-kami">
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg text-white border-white/40 hover:bg-white hover:text-slate-900 bg-white/10 backdrop-blur-md rounded-xl transition-all">
                Pelajari Lebih Lanjut
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-10 md:gap-12 px-8 py-5 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 text-teal-400 flex items-center justify-center backdrop-blur-sm">
                <Database className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-white">Data Terpusat</div>
                <div className="text-xs text-slate-400">Integrasi OSS & IKM</div>
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-white/20"></div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 text-emerald-400 flex items-center justify-center backdrop-blur-sm">
                <Shield className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-white">Berbasis AI</div>
                <div className="text-xs text-slate-400">Rekomendasi Pintar</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}