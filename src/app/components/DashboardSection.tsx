import { LineChart, Leaf, Battery } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function DashboardSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Energy Consumption Statistics */}
        <div className="glass rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
          <div className="absolute -bottom-12 -right-12 w-64 h-64 rounded-full bg-primary/10 blur-3xl"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <div className="inline-block glass px-4 py-2 rounded-full mb-4">
                <span className="text-sm text-teal-500 font-medium flex items-center gap-2">
                  <LineChart className="w-4 h-4" />
                  Statistik IKM
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-medium mb-6 tracking-tight">
                Mengelola <span className="gradient-text">Ribuan</span> IKM
              </h2>
              <p className="text-muted-foreground mb-6">
                Sebagai Dinas Perindustrian Kabupaten Garut, kami mendukung perkembangan industri kecil menengah 
                demi mewujudkan pertumbuhan ekonomi yang inklusif dan berkelanjutan.
              </p>
              <div className="flex flex-wrap gap-8 mt-8">
                <div>
                  <div className="text-4xl font-medium gradient-text mb-1">300+</div>
                  <div className="text-sm text-muted-foreground">IKM Terverifikasi</div>
                </div>
                <div>
                  <div className="text-4xl font-medium gradient-text mb-1">1.200+</div>
                  <div className="text-sm text-muted-foreground">Produk Lokal Unggulan</div>
                </div>
                <div>
                  <div className="text-4xl font-medium gradient-energy mb-1">42</div>
                  <div className="text-sm text-muted-foreground">Kecamatan Terjangkau</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="rounded-2xl overflow-hidden glass border border-white/10 shadow-xl aspect-[4/3]">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
                  alt="Dashboard Analyst Pembinaan IKM"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -top-6 -right-6 glass px-4 py-3 rounded-xl shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Pemantauan Mudah</div>
                    <div className="text-xs text-muted-foreground">Kinerja Real-time</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 glass px-4 py-3 rounded-xl shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                    <Battery className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Rekomendasi Cerdas</div>
                    <div className="text-xs text-muted-foreground">Berbasis Data</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
