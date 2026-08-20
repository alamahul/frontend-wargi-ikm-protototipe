import {
  Zap,
  Lightbulb,
  LineChart,
  Battery,
  Leaf,
  ShieldCheck,
  Globe,
  Clock
} from "lucide-react";
import { motion } from "framer-motion";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../context/LanguageContext";

export function FeaturesSection() {
  const { t } = useLanguage();
  const features = [
    {
      icon: Lightbulb,
      title: "Pusat Data IKM",
      description: "Pengelolaan lengkap profil usaha, produk, legalitas, dan lokasi industri secara terpusat."
    },
    {
      icon: Clock,
      title: "Pembinaan Digital",
      description: "Digitalisasi proses kunjungan lapangan, pendampingan, program pembinaan, dan monitoring."
    },
    {
      icon: LineChart,
      title: "Rekomendasi Cerdas",
      description: "Analisis pintar berbasis AI untuk prioritas program pembinaan yang tepat sasaran."
    },
    {
      icon: ShieldCheck,
      title: "Katalog Publik IKM",
      description: "Direktori industri terpercaya yang dapat diakses oleh masyarakat umum."
    },
    {
      icon: Globe,
      title: "Integrasi Data Otomatis",
      description: "Integrasi data IKM dari berbagai sumber secara instan."
    },
    {
      icon: Zap,
      title: "Dashboard Eksekutif",
      description: "Visualisasi data strategis multi-role untuk pengambilan keputusan pimpinan."
    },
    {
      icon: Battery,
      title: "Pemetaan Potensi Daerah",
      description: "Analisis potensi unggulan komoditas tiap kecamatan."
    },
    {
      icon: Leaf,
      title: "Validasi & Standar",
      description: "Penjaminan keakuratan data usaha untuk memastikan program bantuan tepat sasaran."
    }
  ]

  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-primary/5 blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-blue-400/5 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 relative">
          <div className="inline-block glass px-4 py-2 rounded-full mb-4">
            <span className="text-sm text-teal-500 font-medium flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Fitur Utama
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-medium mb-6 tracking-tight">
            Modul & Layanan WARGI IKM
          </h2>
          <p className="text-muted-foreground">
            Platform kami menyediakan modul-modul yang saling terintegrasi untuk mendukung pembinaan IKM yang berkelanjutan dan berbasis data di Kabupaten Garut.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass p-6 rounded-2xl border border-white/10 hover:border-teal-500/20 transition-all duration-300 spatial"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500/90 to-emerald-400/90 flex items-center justify-center mb-6 shadow-lg">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

}