import { Link } from "react-router";
import { Button } from "../components/ui/button";
import {
  Users, ClipboardCheck, Briefcase, ShieldCheck, GraduationCap,
  BadgeCheck, ArrowRight, CheckCircle, ChevronRight, Sparkles, Activity,
  Quote, Calendar, Clock, CheckCircle2, Star, AlertCircle
} from "lucide-react";
import { motion } from "framer-motion";

export function PendampinganIKM() {
  const layanan = [
    {
      icon: ShieldCheck,
      title: "Konsultasi Legalitas",
      description: "Bantuan pengurusan NIB, izin usaha, sertifikasi halal, PIRT, dan dokumen legalitas lainnya secara mudah dan cepat.",
      color: "from-teal-400 to-emerald-600",
      shadow: "shadow-teal-500/20"
    },
    {
      icon: Briefcase,
      title: "Bimbingan Teknis Produksi",
      description: "Pendampingan komprehensif untuk peningkatan mutu produk, standarisasi proses produksi, dan efisiensi biaya operasional.",
      color: "from-blue-400 to-indigo-600",
      shadow: "shadow-blue-500/20"
    },
    {
      icon: GraduationCap,
      title: "Pendampingan Pemasaran",
      description: "Strategi jitu digital marketing, branding produk inovatif, fasilitasi akses marketplace, dan keikutsertaan pameran perdagangan.",
      color: "from-orange-400 to-red-500",
      shadow: "shadow-orange-500/20"
    },
    {
      icon: BadgeCheck,
      title: "Sertifikasi Produk",
      description: "Fasilitasi menyeluruh untuk sertifikasi SNI, halal, BPOM, dan rancangan label kemasan yang sesuai dengan regulasi terkini.",
      color: "from-purple-400 to-pink-600",
      shadow: "shadow-purple-500/20"
    },
  ];

  const testimonials = [
    {
      name: "Kang Yudi",
      business: "Pengrajin Jaket Kulit Sukaregang",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400",
      quote: "Awalnya bingung soal perizinan, tapi setelah didampingi tim WARGI, ngurus NIB dan izin usaha jadi gampang banget. Orderan sekarang bisa masuk ke instansi pemerintah karena legalitas sudah lengkap.",
    },
    {
      name: "Teh Nisa",
      business: "Kopi Mawar & Roastery",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
      quote: "Setelah didampingi Disperindag untuk sertifikasi Halal dan re-branding kemasan, omzet Kopi Mawar naik 300% dan produk kami berhasil tembus masuk ke rak minimarket lokal di Garut.",
    },
    {
      name: "Bapak Asep",
      business: "Sentra Dodol Asli Garut",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
      quote: "Ikut bimbingan teknis produksi benar-benar membuka mata. Sekarang standarisasi proses dapur produksi kami jauh lebih higienis dan umur simpan dodol jadi lebih panjang.",
    }
  ];

  const requirements = [
    "Warga Negara Indonesia (Ber-KTP Kabupaten Garut).",
    "Usaha IKM telah beroperasi secara aktif minimal 1 tahun.",
    "Memiliki NIB (Nomor Induk Berusaha) yang valid.",
    "Berkomitmen penuh mengikuti program pembinaan hingga tuntas."
  ];

  const steps = [
    { step: "01", title: "Pendaftaran Online", desc: "IKM mendaftar secara online melalui platform WARGI IKM dengan mengisi profil usaha dasar." },
    { step: "02", title: "Verifikasi Data & Kelayakan", desc: "Tim analis dinas memverifikasi kelengkapan data dan menilai kelayakan IKM berdasarkan matriks Intelligence." },
    { step: "03", title: "Penugasan Ahli Pendamping", desc: "Sistem mencocokkan dan menugaskan petugas pendamping yang paling sesuai dengan kebutuhan spesifik IKM." },
    { step: "04", title: "Pelaksanaan Intervensi", desc: "Kunjungan lapangan, bimbingan teknis intensif, dan pelatihan dilakukan secara terstruktur." },
    { step: "05", title: "Evaluasi & Peningkatan", desc: "Evaluasi hasil pendampingan berkelanjutan dan laporan perkembangan IKM untuk perbaikan ke depan." },
  ];

  const batches = [
    {
      title: "Bimbingan Teknis Digital Marketing",
      batch: "Gelombang III",
      quota: 50,
      remaining: 12,
      deadline: "30 Agustus 2026",
      status: "Pendaftaran Buka",
      colorLine: "bg-blue-500",
      colorBadgeBg: "bg-blue-100 dark:bg-blue-900/30",
      colorBadgeText: "text-blue-700 dark:text-blue-400",
      colorBar: "bg-blue-500",
      colorButton: "bg-blue-600 hover:bg-blue-700 text-white"
    },
    {
      title: "Fasilitasi Sertifikasi Halal Gratis",
      batch: "Gelombang IV",
      quota: 100,
      remaining: 5,
      deadline: "15 September 2026",
      status: "Hampir Penuh",
      colorLine: "bg-orange-500",
      colorBadgeBg: "bg-orange-100 dark:bg-orange-900/30",
      colorBadgeText: "text-orange-700 dark:text-orange-400",
      colorBar: "bg-orange-500",
      colorButton: "bg-orange-600 hover:bg-orange-700 text-white"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 selection:bg-teal-500/30">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Dynamic Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-teal-400/20 to-emerald-600/20 blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute -bottom-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-blue-400/20 to-indigo-600/20 blur-[100px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
          <div className="absolute top-[30%] left-[20%] w-[30vw] h-[30vw] rounded-full bg-gradient-to-br from-orange-400/10 to-red-500/10 blur-[80px]" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="space-y-8"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm">
                <Sparkles className="w-4 h-4 text-teal-500" />
                <span className="text-sm font-semibold bg-gradient-to-r from-teal-600 to-emerald-600 dark:from-teal-400 dark:to-emerald-400 bg-clip-text text-transparent">
                  Platform WARGI IKM
                </span>
              </motion.div>
              
              <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
                Akselerasi <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-600">
                  Pertumbuhan
                </span> <br />
                Industri Anda
              </motion.h1>
              
              <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Program pendampingan komprehensif dari Disperindag Kabupaten Garut. Dengan dukungan <strong>Algoritma AI WARGI</strong>, sistem akan mencocokkan secara cerdas permasalahan spesifik usaha Anda dengan Pakar Pendamping yang paling tepat.
              </motion.p>
              
              <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
                <Link to="/sign-up">
                  <Button className="h-14 px-8 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white shadow-xl shadow-teal-500/25 border-0 text-base font-semibold transition-all hover:scale-105 active:scale-95 group">
                    Daftar Pendampingan
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="#pelajari">
                  <Button variant="outline" className="h-14 px-8 rounded-xl border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur hover:bg-white dark:hover:bg-slate-900 text-base font-medium transition-all">
                    Pelajari Lebih Lanjut
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            {/* Premium Illustration / Card UI Showcase */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative perspective-1000"
            >
              <div className="relative w-full aspect-square max-w-md mx-auto">
                {/* Main Glass Card */}
                <div className="absolute inset-0 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl rounded-3xl border border-white/50 dark:border-slate-800/50 shadow-2xl overflow-hidden flex flex-col transform transition-transform hover:scale-[1.02] duration-500">
                  <div className="h-2 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-purple-500" />
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shadow-lg">
                            <Activity className="text-white w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900 dark:text-white">Skor Potensi</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Update Terkini</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-semibold">
                          +24%
                        </span>
                      </div>
                      
                      <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="h-12 w-full bg-slate-100/50 dark:bg-slate-800/50 rounded-xl overflow-hidden relative">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${85 - i * 15}%` }}
                              transition={{ duration: 1.5, delay: 0.5 + (i * 0.2) }}
                              className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-teal-400 to-blue-500 rounded-xl opacity-20"
                            />
                            <div className="absolute inset-0 flex items-center px-4">
                              <div className="h-2 w-2 rounded-full bg-teal-500 mr-3" />
                              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full w-1/3" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-8 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-2xl border border-teal-100 dark:border-teal-900/50 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-teal-100 dark:bg-teal-800 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">Rekomendasi Ahli</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Status kelayakan usaha Anda telah diverifikasi oleh sistem WARGI.</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-8 top-16 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-4 hidden sm:flex"
                >
                  <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                    <Users className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Total Pendamping</p>
                    <p className="font-bold text-slate-900 dark:text-white">124 Ahli</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -left-10 bottom-24 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-4 hidden sm:flex"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <ClipboardCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">IKM Dibina</p>
                    <p className="font-bold text-slate-900 dark:text-white">2.5k+ Usaha</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Layanan Pendampingan Grid */}
      <section id="pelajari" className="py-24 relative z-10">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-sm font-bold tracking-widest text-teal-600 dark:text-teal-400 uppercase mb-3">
              Layanan Unggulan
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              Solusi Komprehensif untuk <br className="hidden md:block" /> Kemajuan IKM
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Dukungan menyeluruh yang dirancang secara khusus untuk menjawab setiap tantangan operasional dan strategis bisnis Anda.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {layanan.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-slate-800 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl" />
                
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden">
                  <div className="absolute -inset-[1px] bg-gradient-to-br from-teal-500/20 via-transparent to-transparent z-0" />
                </div>

                <div className="relative z-10 p-8 h-full flex flex-col">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} ${item.shadow} shadow-lg flex items-center justify-center mb-6 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h4 className="text-xl font-bold mb-3 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm flex-1">
                    {item.description}
                  </p>
                  
                  <div className="mt-8 flex items-center text-sm font-semibold text-teal-600 dark:text-teal-400 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    Pelajari Detail <ChevronRight className="ml-1 w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni / Kisah Sukses (NEW) */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-teal-400 font-semibold tracking-wider uppercase text-sm mb-3">Bukti Nyata</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Kisah Sukses IKM Binaan</h3>
            <p className="text-slate-400 text-lg">
              Mereka telah membuktikan bahwa dengan pendampingan yang tepat, industri kecil bisa melangkah menjadi pemain besar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testi, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 relative group hover:border-teal-500/50 hover:bg-slate-800/80 transition-all duration-300 shadow-xl"
              >
                <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-700/30 group-hover:text-teal-500/20 transition-colors" />
                <div className="flex gap-1 mb-6 text-orange-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 leading-relaxed mb-8 relative z-10 italic">
                  "{testi.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-slate-600 group-hover:border-teal-400 transition-colors shrink-0">
                    <img src={testi.image} alt={testi.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{testi.name}</h4>
                    <p className="text-sm text-teal-400">{testi.business}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Syarat & Ketentuan Kelayakan (NEW) */}
      <section className="py-24 relative bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] shadow-xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-5">
              <div className="lg:col-span-2 bg-gradient-to-br from-teal-500 to-emerald-600 p-10 md:p-12 text-white flex flex-col justify-center relative overflow-hidden">
                {/* Decorative circle */}
                <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
                <AlertCircle className="w-12 h-12 text-teal-100 mb-6 relative z-10" />
                <h3 className="text-3xl font-bold mb-4 relative z-10">Syarat & Ketentuan Kelayakan</h3>
                <p className="text-teal-50 leading-relaxed relative z-10 text-lg">
                  Program ini memiliki kuota terbatas. Sistem AI kami akan menyeleksi dan memprioritaskan IKM yang paling memenuhi kriteria dasar ini.
                </p>
              </div>
              <div className="lg:col-span-3 p-10 md:p-12">
                <div className="space-y-6">
                  {requirements.map((req, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 font-medium text-lg leading-relaxed">
                        {req}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Alur Proses Pendampingan - Vertical Timeline */}
      <section className="py-24 bg-slate-100/50 dark:bg-slate-900/20 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Langkah Menuju Sukses</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Proses pendampingan terstruktur yang didesain untuk memberikan dampak maksimal pada pertumbuhan usaha Anda.
            </p>
          </motion.div>

          <div className="relative">
            {/* Main Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-500/20 via-blue-500/20 to-transparent -translate-x-1/2 rounded-full hidden md:block" />
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500/20 to-transparent md:hidden" />

            <div className="space-y-12 md:space-y-24 relative">
              {steps.map((item, i) => {
                const isEven = i % 2 === 0;
                return (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}
                  >
                    {/* Content */}
                    <div className={`md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                      <h4 className="text-xl md:text-2xl font-bold mb-3 text-slate-900 dark:text-white">
                        <span className="text-teal-500 font-black mr-2 md:hidden">{item.step}.</span>
                        {item.title}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    {/* Center Node */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white dark:bg-slate-900 border-4 border-slate-100 dark:border-slate-800 shadow-xl flex items-center justify-center relative z-10">
                        <div className="w-full h-full rounded-full bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-inner">
                          {item.step}
                        </div>
                        {/* Ping Animation */}
                        <div className="absolute inset-0 rounded-full bg-teal-500 opacity-20 animate-ping" />
                      </div>
                    </div>

                    {/* Empty Space for Grid Alignment on Desktop */}
                    <div className="hidden md:block md:w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Agenda Pembinaan Terdekat (NEW) */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950 relative">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-3">Agenda Pembinaan Terdekat</h2>
              <p className="text-slate-600 dark:text-slate-400">Segera amankan posisi Anda! Pendaftaran menggunakan sistem Gelombang (Batch).</p>
            </div>
            <Link to="/agenda" className="text-teal-600 dark:text-teal-400 font-semibold flex items-center hover:underline whitespace-nowrap">
              Lihat Semua Agenda <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {batches.map((batch, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden"
              >
                {/* Accent line */}
                <div className={`absolute top-0 left-0 w-full h-1.5 ${batch.colorLine}`} />
                
                <div className="flex justify-between items-start mb-6">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${batch.colorBadgeBg} ${batch.colorBadgeText}`}>
                    {batch.status}
                  </span>
                  <span className="text-sm font-semibold text-slate-500 flex items-center">
                    <Calendar className="w-4 h-4 mr-1.5" /> {batch.batch}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-6 pr-4 leading-tight">{batch.title}</h3>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 font-medium">Kuota Tersedia</span>
                    <span className="font-bold text-slate-900 dark:text-white">Sisa {batch.remaining} dari {batch.quota} Seat</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${((batch.quota - batch.remaining) / batch.quota) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`${batch.colorBar} h-full rounded-full`} 
                    />
                  </div>
                  
                  <div className="flex items-center text-sm text-red-500 dark:text-red-400 mt-2 font-medium bg-red-50 dark:bg-red-900/10 p-2.5 rounded-lg border border-red-100 dark:border-red-900/30">
                    <Clock className="w-4 h-4 mr-2" /> Ditutup pada {batch.deadline}
                  </div>
                </div>

                <Button className={`w-full h-12 rounded-xl text-base ${batch.colorButton}`}>
                  Daftar Gelombang Ini
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 px-6 py-20 md:p-24 text-center shadow-2xl"
          >
            {/* Decor */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-500/20 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/20 blur-[100px] rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
                Mulai Transformasi <br />
                Usaha Anda Hari Ini
              </h2>
              <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto">
                Bergabunglah dengan ribuan IKM lainnya di Kabupaten Garut yang telah membuktikan peningkatan kinerja bisnis melalui ekosistem pintar WARGI.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/sign-up">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-10 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold shadow-[0_0_40px_rgba(20,184,166,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_60px_rgba(20,184,166,0.6)]">
                    Daftar Sekarang Secara Gratis
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 px-10 rounded-xl border-slate-700 bg-white/5 hover:bg-white/10 text-white font-medium backdrop-blur transition-all">
                    Hubungi Call Center
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
