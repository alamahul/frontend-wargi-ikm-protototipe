import { Link } from "react-router";
import { Button } from "../components/ui/button";
import {
  Target, Eye, Users, Building2, Award, BarChart3,
  ArrowRight, BookOpen, Scale, Database, Cpu, User
} from "lucide-react";

export function TentangKami() {

  const team = [
    { name: "Ir. H. Ahmad Sutisna, M.Si", role: "Kepala Dinas Perindustrian dan Perdagangan", avatar: "AS" },
    { name: "Drs. Budi Hermawan, MM", role: "Sekretaris Dinas", avatar: "BH" },
    { name: "Hj. Siti Nurjanah, S.E.", role: "Kabid. Industri Kecil Menengah", avatar: "SN" },
    { name: "Ir. Dedi Kurniawan", role: "Kabid. Perdagangan", avatar: "DK" },
    { name: "Rina Agustina, S.T.", role: "Kabid. Pengawasan & Standardisasi", avatar: "RA" },
    { name: "Dr. Asep Supriatna", role: "Kabid. Perencanaan & Data", avatar: "AS" },
  ];

  const milestones = [
    { year: "2018", event: "Pembentukan Bidang Khusus IKM di Disperindag Garut" },
    { year: "2020", event: "Digitalisasi data IKM pertama untuk 500+ pelaku usaha" },
    { year: "2022", event: "Peluncuran program Garut IKM Go Digital" },
    { year: "2024", event: "Integrasi sistem OSS dan database IKM terpadu" },
    { year: "2026", event: "Peluncuran platform WARGI IKM dengan Decision Intelligence" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-[30%] -right-[10%] w-[50vw] h-[50vw] rounded-full bg-primary/10 blur-3xl"></div>
          <div className="absolute -bottom-[20%] -left-[10%] w-[40vw] h-[40vw] rounded-full bg-teal-500/10 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block glass px-4 py-2 rounded-full">
                <span className="text-sm text-primary font-medium flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Profil Dinas
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                Dinas Perindustrian dan Perdagangan{" "}
                <span className="text-teal-600 dark:text-teal-400">Kabupaten Garut</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Berkomitmen penuh untuk membina, mendampingi, dan memajukan seluruh pelaku Industri Kecil Menengah (IKM) di Kabupaten Garut menuju kemandirian ekonomi.
              </p>

              <div className="mt-8 pt-8 border-t border-border/50 max-w-xl">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 text-foreground">
                  <Eye className="w-6 h-6 text-teal-500" />
                  Visi
                </h3>
                <p className="text-muted-foreground leading-relaxed italic mb-8 border-l-4 border-teal-500 pl-4 py-1 bg-teal-500/5">
                  "Terwujudnya Garut Hebat dan Berkelanjutan melalui sektor industri kecil menengah."
                </p>

                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 text-foreground">
                  <Target className="w-6 h-6 text-teal-500" />
                  Misi
                </h3>
                <ul className="space-y-3">
                  {[
                    "Meningkatkan daya saing dan nilai tambah produk IKM Garut.",
                    "Mewujudkan sumber daya manusia IKM yang unggul, inovatif, dan adaptif.",
                    "Mendorong pemanfaatan teknologi digital dan otomatisasi produksi.",
                    "Meningkatkan akses permodalan dan fasilitasi legalitas usaha.",
                    "Memperluas jaringan pemasaran di tingkat nasional dan internasional."
                  ].map((item, j) => (
                    <li key={j} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* SVG Illustration - Team Collaboration */}
            <div className="flex items-center justify-center">
              <img src="/lambang-garut.webp" alt="Logo Garut" className="w-100 h-100 object-contain" />
            </div>
          </div>
        </div>
      </section>



      {/* Mengenal WARGI IKM */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-teal-50/50 dark:to-teal-950/20"></div>
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              {/* Illustration for Decision Intelligence */}
              <div className="relative w-full max-w-md mx-auto aspect-square rounded-full border border-teal-500/20 bg-teal-500/5 flex items-center justify-center p-8">
                <div className="absolute inset-0 rounded-full border border-dashed border-teal-500/40 animate-[spin_60s_linear_infinite]"></div>
                <div className="absolute inset-4 rounded-full border border-dashed border-primary/30 animate-[spin_40s_linear_infinite_reverse]"></div>
                <div className="grid grid-cols-2 gap-4 relative z-10">
                  <div className="glass p-6 rounded-2xl border border-teal-500/30 flex flex-col items-center justify-center text-center gap-3">
                    <Database className="w-8 h-8 text-teal-500" />
                    <span className="text-xs font-semibold">Integrasi Data</span>
                  </div>
                  <div className="glass p-6 rounded-2xl border border-primary/30 flex flex-col items-center justify-center text-center gap-3 translate-y-6">
                    <Cpu className="w-8 h-8 text-primary" />
                    <span className="text-xs font-semibold">AI & Machine Learning</span>
                  </div>
                  <div className="glass p-6 rounded-2xl border border-blue-500/30 flex flex-col items-center justify-center text-center gap-3 -translate-y-6">
                    <BarChart3 className="w-8 h-8 text-blue-500" />
                    <span className="text-xs font-semibold">Analisis Prediktif</span>
                  </div>
                  <div className="glass p-6 rounded-2xl border border-emerald-500/30 flex flex-col items-center justify-center text-center gap-3">
                    <Target className="w-8 h-8 text-emerald-500" />
                    <span className="text-xs font-semibold">Rekomendasi Presisi</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <div className="inline-block glass px-4 py-2 rounded-full">
                <span className="text-sm text-teal-600 dark:text-teal-400 font-medium flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Tentang Platform
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Mengenal <span className="text-teal-600 dark:text-teal-400">WARGI IKM</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">WARGI</strong> merupakan singkatan dari <strong>Wadah Analisis dan Rekomendasi Garut Industri</strong>.
                </p>
                <p>
                  Platform ini lahir dari kebutuhan mendesak akan <em>Decision Intelligence</em> di lingkungan pemerintahan. Kami menyadari bahwa pembinaan IKM tidak lagi bisa mengandalkan insting semata, melainkan harus digerakkan oleh data yang akurat dan analisis yang tajam (Data-Driven).
                </p>
                <p>
                  Melalui pendekatan cerdas ini, WARGI IKM membantu pembuat kebijakan dan pendamping IKM untuk memberikan intervensi yang tepat sasaran, mulai dari fasilitasi legalitas, bantuan alat produksi, hingga strategi perluasan pasar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manfaat & Target Pembinaan */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/30">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Manfaat & Target Pembinaan</h2>
            <p className="text-muted-foreground">Program kami dirancang untuk memberikan dampak nyata bagi kemajuan dan kesejahteraan IKM Garut.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="glass p-8 rounded-2xl border border-border/30 text-center hover:border-teal-500/30 transition-all hover:-translate-y-1 duration-300">
              <div className="w-16 h-16 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-xl mb-3 text-foreground">Peningkatan Omzet</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">Melalui optimalisasi produksi dan pendampingan bisnis, target kami adalah peningkatan omzet IKM secara berkesinambungan.</p>
            </div>

            <div className="glass p-8 rounded-2xl border border-border/30 text-center hover:border-blue-500/30 transition-all hover:-translate-y-1 duration-300">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-xl mb-3 text-foreground">Perluasan Pasar</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">Membantu IKM menjangkau pasar yang lebih luas melalui pemasaran digital, pameran, dan kemitraan dengan retail modern.</p>
            </div>

            <div className="glass p-8 rounded-2xl border border-border/30 text-center hover:border-orange-500/30 transition-all hover:-translate-y-1 duration-300">
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-xl mb-3 text-foreground">Standarisasi Kualitas</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">Fasilitasi legalitas dan sertifikasi (Halal, PIRT, SNI) untuk meningkatkan daya saing dan kepercayaan konsumen.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Landasan Hukum */}
      <section className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Scale className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">Landasan Hukum</h2>
            </div>

            <div className="space-y-4">
              {[
                "Undang-Undang Republik Indonesia Nomor 3 Tahun 2014 tentang Perindustrian.",
                "Peraturan Pemerintah Nomor 29 Tahun 2018 tentang Pemberdayaan Industri.",
                "Peraturan Bupati Garut Nomor 45 Tahun 2022 tentang Sistem Pemerintahan Berbasis Elektronik (SPBE).",
                "Keputusan Kepala Dinas Perindustrian dan Perdagangan Kabupaten Garut Nomor 188.4/Kep.05-Disperindag/2024 tentang Pembentukan Platform Pembinaan IKM Terpadu."
              ].map((item, i) => (
                <div key={i} className="glass p-5 rounded-xl border border-border/30 flex gap-4 hover:border-primary/30 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold text-sm">
                    {i + 1}
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed pt-1">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sejarah / Milestone Timeline */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/30">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Perjalanan Kami</h2>
            <p className="text-muted-foreground">Tonggak pencapaian dalam upaya memajukan IKM Garut.</p>
          </div>

          <div className="max-w-2xl mx-auto space-y-0">
            {milestones.map((item, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shrink-0 group-hover:scale-110 transition-transform">
                    {item.year}
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-0.5 h-full min-h-[50px] bg-gradient-to-b from-primary/50 to-transparent"></div>
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-sm text-muted-foreground pt-4">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-[50%] -right-[20%] w-[70vw] h-[70vw] rounded-full bg-white/5 blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Mari Bersama Memajukan IKM Garut</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Hubungi kami atau daftarkan usaha Anda untuk mulai mendapatkan manfaat dari platform WARGI IKM.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/kontak">
              <Button size="lg" className="px-8 bg-white text-primary hover:bg-white/90 shadow-xl font-semibold h-14">
                Hubungi Kami
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/sign-up">
              <Button size="lg" variant="outline" className="px-8 bg-transparent text-white border-white/30 hover:bg-white/10 h-14 font-semibold">
                Daftar IKM
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
