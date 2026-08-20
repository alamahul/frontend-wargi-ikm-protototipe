import { useRef } from "react";
import { Link } from "react-router";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChevronRight, Database, Shield, BarChart3 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { EnergyImageGallery } from "./EnergyImageGallery";

export function HeroSection() {
  const { language } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Industry imagery specifically for Garut IKM
  const energyImages = [
    {
      src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
      alt: "Industri Manufaktur Garut",
      caption: "Manufaktur & Produksi"
    },
    {
      src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2072&auto=format&fit=crop",
      alt: "Pusat Bisnis IKM",
      caption: "Pengembangan Bisnis"
    },
    {
      src: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?q=80&w=2069&auto=format&fit=crop",
      alt: "Data Analysis and Monitoring",
      caption: "Decision Intelligence"
    },
    {
      src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
      alt: "Digitalisasi Industri",
      caption: "Digitalisasi IKM"
    }
  ];

  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden relative">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-[30%] -right-[10%] w-[50vw] h-[50vw] rounded-full bg-primary/10 blur-3xl opacity-60"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[40vw] h-[40vw] rounded-full bg-blue-400/10 blur-3xl opacity-60"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 max-w-xl">
            <div className="inline-block glass px-4 py-2 rounded-full">
              <span className="text-sm text-primary font-medium flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Kabupaten Garut
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl tracking-tight font-bold leading-tight">
              Platform Digital Terpadu untuk IKM Garut Naik Kelas
            </h1>
            <p className="text-lg text-muted-foreground">
              Wadah Analisis dan Rekomendasi Garut Industri (WARGI). Platform digital terpadu untuk mempermudah pendaftaran, pelayanan, dan pembinaan Industri Kecil Menengah agar lebih maju dan berdaya saing.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/direktori-ikm">
                <Button size="lg" className="glass bg-orange-500 hover:bg-orange-600 px-8 group text-white">
                  <span>Lihat Direktori IKM</span>
                  <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/tentang-kami">
                <Button size="lg" variant="outline" className="glass px-8">
                  Pelajari Lebih Lanjut
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 flex items-center justify-center">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-medium">Data Terpusat</div>
                  <div className="text-xs text-muted-foreground">Integrasi OSS & IKM</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400 flex items-center justify-center">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-medium">Didukung Kecerdasan Buatan (AI)</div>
                  <div className="text-xs text-muted-foreground">Rekomendasi Pintar & Terarah</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Enhanced Energy Visualization - Using dedicated component */}
          <div 
            ref={containerRef}
            className="mx-auto w-full max-w-[500px] aspect-square relative select-none"
          >
            {/* Ambient glow effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/30 to-blue-400/30 blur-2xl opacity-60 pulse-glow"></div>
            
            {/* Main image container */}
            <div className="relative w-full h-full rounded-full overflow-hidden glass border-4 border-white/20 shadow-xl">
              <EnergyImageGallery images={energyImages} autoPlayInterval={6000} />
            </div>
            
            {/* Information cards */}
            <div className="absolute -top-4 -right-4 glass px-3 py-2 rounded-xl shadow-lg hover-3d">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-medium">
                    Analisis Kinerja
                  </div>
                  <div className="flex gap-1 mt-1">
                    <span className="inline-block h-1.5 w-8 rounded-full bg-blue-500" title="Data"></span>
                    <span className="inline-block h-1.5 w-6 rounded-full bg-indigo-500" title="AI"></span>
                    <span className="inline-block h-1.5 w-10 rounded-full bg-purple-500" title="Rekomendasi"></span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 glass px-3 py-2 rounded-xl shadow-lg hover-3d">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-medium">
                    Data Tervalidasi
                  </div>
                  <div className="text-xs text-muted-foreground">
                    ISO/IEC 25012
                  </div>
                </div>
              </div>
            </div>
            
            {/* WARGI Logo element */}
            <div className="absolute -bottom-4 right-10 glass px-3 py-2 rounded-xl shadow-lg hover-3d">
              <div className="flex items-center justify-center">
                <div className="w-8 h-8 relative flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-primary opacity-20 pulse-glow"></div>
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs font-bold ml-1 tracking-tight">WARGI IKM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}