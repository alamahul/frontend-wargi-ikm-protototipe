import { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  TrendingUp, Factory, MapPin, Users, Briefcase, BarChart3,
  ArrowRight, ChevronRight, Layers, Zap, Target, Award,
  Building2, Package, Gem, Flame, Leaf, ShieldCheck,
  Star, PieChart, ArrowUpRight, Eye, ChevronDown
} from 'lucide-react';
import { Button } from '../components/ui/button';

// ─── Animation Variants ──────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 20 } }
};
const stagger: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } }
};

// ─── Mock Data — Sektor Unggulan Garut ───────────────────────
const SEKTOR_UNGGULAN = [
  {
    id: 1,
    name: 'Industri Kulit & Produk Kulit',
    icon: Gem,
    gradient: 'from-amber-500 to-orange-600',
    bgLight: 'bg-amber-50 dark:bg-amber-900/10',
    borderColor: 'border-amber-200 dark:border-amber-800/40',
    iconColor: 'text-amber-600 dark:text-amber-400',
    totalIkm: 342,
    totalPekerja: 4_850,
    kontribusiPdb: 28.5,
    lq: 3.42,
    unggulan: ['Jaket Kulit', 'Tas Kulit', 'Dompet'],
    daerah: 'Sukaregang, Garut Kota',
    description: 'Sektor unggulan utama Kabupaten Garut yang telah dikenal secara nasional dan internasional. Sentra industri kulit Sukaregang menjadi ikon perekonomian daerah.',
  },
  {
    id: 2,
    name: 'Makanan & Minuman Olahan',
    icon: Flame,
    gradient: 'from-red-500 to-rose-600',
    bgLight: 'bg-red-50 dark:bg-red-900/10',
    borderColor: 'border-red-200 dark:border-red-800/40',
    iconColor: 'text-red-600 dark:text-red-400',
    totalIkm: 578,
    totalPekerja: 3_200,
    kontribusiPdb: 22.3,
    lq: 2.18,
    unggulan: ['Dodol Garut', 'Kopi Garut', 'Kerupuk'],
    daerah: 'Tarogong Kidul, Cikajang',
    description: 'Sektor dengan jumlah IKM terbanyak, mencakup oleh-oleh khas Garut seperti dodol, wajit, dan kopi single-origin dari lereng Papandayan.',
  },
  {
    id: 3,
    name: 'Tekstil & Batik Garutan',
    icon: Layers,
    gradient: 'from-violet-500 to-purple-600',
    bgLight: 'bg-violet-50 dark:bg-violet-900/10',
    borderColor: 'border-violet-200 dark:border-violet-800/40',
    iconColor: 'text-violet-600 dark:text-violet-400',
    totalIkm: 185,
    totalPekerja: 2_100,
    kontribusiPdb: 15.7,
    lq: 1.95,
    unggulan: ['Batik Tulis Garutan', 'Tenun Sutra', 'Kain Motif'],
    daerah: 'Tarogong Kidul, Garut Kota',
    description: 'Warisan budaya leluhur dengan motif khas Garutan yang dilindungi sebagai Indikasi Geografis. Batik Garut memiliki corak dan teknik yang unik.',
  },
  {
    id: 4,
    name: 'Kerajinan & Anyaman',
    icon: Leaf,
    gradient: 'from-emerald-500 to-teal-600',
    bgLight: 'bg-emerald-50 dark:bg-emerald-900/10',
    borderColor: 'border-emerald-200 dark:border-emerald-800/40',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    totalIkm: 210,
    totalPekerja: 1_750,
    kontribusiPdb: 12.4,
    lq: 1.78,
    unggulan: ['Akar Wangi', 'Anyaman Bambu', 'Kerajinan Kayu'],
    daerah: 'Samarang, Bayongbong',
    description: 'Kerajinan akar wangi (vetiver) adalah produk endemik Garut yang bernilai ekonomi tinggi. Selain akar wangi, anyaman bambu juga menjadi komoditas unggulan.',
  },
  {
    id: 5,
    name: 'Logam & Alat Pertanian',
    icon: Factory,
    gradient: 'from-slate-500 to-zinc-600',
    bgLight: 'bg-slate-50 dark:bg-slate-800/20',
    borderColor: 'border-slate-200 dark:border-slate-700/40',
    iconColor: 'text-slate-600 dark:text-slate-400',
    totalIkm: 95,
    totalPekerja: 980,
    kontribusiPdb: 8.2,
    lq: 1.52,
    unggulan: ['Golok Garut', 'Cangkul', 'Alat Pertanian'],
    daerah: 'Cibatu, Cisaat',
    description: 'Industri pandai besi tradisional yang memproduksi alat pertanian dan alat potong berkualitas tinggi dengan teknik tempa turun-temurun.',
  },
  {
    id: 6,
    name: 'Fesyen & Konveksi',
    icon: Star,
    gradient: 'from-pink-500 to-fuchsia-600',
    bgLight: 'bg-pink-50 dark:bg-pink-900/10',
    borderColor: 'border-pink-200 dark:border-pink-800/40',
    iconColor: 'text-pink-600 dark:text-pink-400',
    totalIkm: 130,
    totalPekerja: 1_420,
    kontribusiPdb: 9.8,
    lq: 1.35,
    unggulan: ['Kaos Distro', 'Rajut', 'Pakaian Muslim'],
    daerah: 'Garut Kota, Tarogong Kaler',
    description: 'Industri fesyen yang berkembang pesat, terutama konveksi rajut dan pakaian muslim yang memasok pasar Jawa Barat dan nasional.',
  },
];

// ─── Klaster Industri per Kecamatan ──────────────────────────
const KLASTER_DATA = [
  { kecamatan: 'Garut Kota', totalIkm: 245, sektorUtama: 'Kulit & Fesyen', lq: 3.42, potentialIndex: 92, color: 'bg-amber-500' },
  { kecamatan: 'Tarogong Kidul', totalIkm: 312, sektorUtama: 'Makanan & Batik', lq: 2.18, potentialIndex: 88, color: 'bg-red-500' },
  { kecamatan: 'Cikajang', totalIkm: 156, sektorUtama: 'Kopi & Makanan', lq: 1.85, potentialIndex: 78, color: 'bg-emerald-500' },
  { kecamatan: 'Samarang', totalIkm: 128, sektorUtama: 'Kerajinan', lq: 1.78, potentialIndex: 75, color: 'bg-teal-500' },
  { kecamatan: 'Bayongbong', totalIkm: 98, sektorUtama: 'Anyaman & Kayu', lq: 1.55, potentialIndex: 70, color: 'bg-blue-500' },
  { kecamatan: 'Cisaat', totalIkm: 82, sektorUtama: 'Logam', lq: 1.52, potentialIndex: 68, color: 'bg-slate-500' },
  { kecamatan: 'Tarogong Kaler', totalIkm: 115, sektorUtama: 'Konveksi', lq: 1.35, potentialIndex: 72, color: 'bg-pink-500' },
  { kecamatan: 'Leles', totalIkm: 76, sektorUtama: 'Makanan', lq: 1.20, potentialIndex: 65, color: 'bg-orange-500' },
];

// ─── Dimensi Indeks Potensi ──────────────────────────────────
const DIMENSI_POTENSI = [
  {
    title: 'Ketersediaan Bahan Baku (Hulu)',
    score: 85,
    icon: Target,
    color: 'from-blue-500 to-cyan-500',
    description: 'Didukung LQ & CVv. Mengevaluasi kuantitas, kontinuitas, konsentrasi, mutu, dan harga bahan baku.',
  },
  {
    title: 'Daya Saing & Kualitas (Hilir)',
    score: 72,
    icon: Zap,
    color: 'from-emerald-500 to-teal-500',
    description: 'Didukung QCR & HHI. Mengukur konsentrasi pasar dan daya saing mutu produk di tingkat hilir.',
  },
  {
    title: 'Kelayakan Harga & Pasar',
    score: 90,
    icon: TrendingUp,
    color: 'from-orange-500 to-amber-500',
    description: 'Didukung CPI & TVPA. Memvalidasi penerimaan pasar dan elastisitas harga terhadap daya beli.',
  },
  {
    title: 'Rasio Nilai Tambah',
    score: 68,
    icon: ShieldCheck,
    color: 'from-violet-500 to-purple-500',
    description: 'Menggunakan Metode Hayami untuk mengukur rasio peningkatan nilai tambah dari bahan mentah ke barang jadi.',
  },
  {
    title: 'Dampak Makro Ekonomi',
    score: 78,
    icon: Award,
    color: 'from-pink-500 to-rose-500',
    description: 'Multiplier Effect. Menilai dampak eksistensi industri terhadap penyerapan tenaga kerja dan kontribusi PDB daerah.',
  },
];

// ─── Component ────────────────────────────────────────────────
export function PotensiIndustri() {
  const [expandedSektor, setExpandedSektor] = useState<number | null>(null);
  const [showAllClusters, setShowAllClusters] = useState(false);

  const displayedClusters = showAllClusters ? KLASTER_DATA : KLASTER_DATA.slice(0, 5);

  const totalIkm = SEKTOR_UNGGULAN.reduce((sum, s) => sum + s.totalIkm, 0);
  const totalPekerja = SEKTOR_UNGGULAN.reduce((sum, s) => sum + s.totalPekerja, 0);

  return (
    <div className="min-h-screen">

      {/* ═══════════════════ HERO SECTION ═══════════════════ */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-[30%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-blue-500/8 blur-[120px]" />
          <div className="absolute -bottom-[20%] -left-[15%] w-[50vw] h-[50vw] rounded-full bg-violet-400/8 blur-[120px]" />
          <div className="absolute top-[30%] left-[40%] w-[30vw] h-[30vw] rounded-full bg-amber-400/6 blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left — Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full">
                <BarChart3 className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Analisis Potensi Industri</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.15]">
                Peta Potensi{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400">
                  Industri Garut
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Eksplorasi data-driven tentang sektor industri unggulan yang dianalisis menggunakan 
                gabungan Metodologi Ekonomi Regional (LQ, HHI, Hayami) dan diproses secara instan 
                oleh Machine Learning (AI) WARGI.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link to="/direktori-ikm">
                  <Button className="px-7 h-12 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 group">
                    Jelajahi Direktori IKM
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/kbli">
                  <Button variant="outline" className="px-7 h-12 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800">
                    Lihat Klasifikasi KBLI
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right — SVG Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex items-center justify-center"
            >
              <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-md drop-shadow-xl">
                {/* Base Grid */}
                <rect x="40" y="30" width="340" height="260" rx="16" fill="currentColor" className="text-slate-100 dark:text-slate-800/50" />
                <rect x="55" y="50" width="310" height="220" rx="8" fill="currentColor" className="text-white dark:text-slate-900/80" />

                {/* Chart Bars — Rising */}
                <rect x="80" y="190" width="30" height="60" rx="4" fill="#3b82f6" opacity="0.5">
                  <animate attributeName="height" from="0" to="60" dur="0.8s" fill="freeze" />
                  <animate attributeName="y" from="250" to="190" dur="0.8s" fill="freeze" />
                </rect>
                <rect x="125" y="160" width="30" height="90" rx="4" fill="#3b82f6" opacity="0.65">
                  <animate attributeName="height" from="0" to="90" dur="0.8s" begin="0.1s" fill="freeze" />
                  <animate attributeName="y" from="250" to="160" dur="0.8s" begin="0.1s" fill="freeze" />
                </rect>
                <rect x="170" y="140" width="30" height="110" rx="4" fill="#3b82f6" opacity="0.8">
                  <animate attributeName="height" from="0" to="110" dur="0.8s" begin="0.2s" fill="freeze" />
                  <animate attributeName="y" from="250" to="140" dur="0.8s" begin="0.2s" fill="freeze" />
                </rect>
                <rect x="215" y="110" width="30" height="140" rx="4" fill="#6366f1" opacity="0.85">
                  <animate attributeName="height" from="0" to="140" dur="0.8s" begin="0.3s" fill="freeze" />
                  <animate attributeName="y" from="250" to="110" dur="0.8s" begin="0.3s" fill="freeze" />
                </rect>
                <rect x="260" y="80" width="30" height="170" rx="4" fill="#8b5cf6" opacity="0.9">
                  <animate attributeName="height" from="0" to="170" dur="0.8s" begin="0.4s" fill="freeze" />
                  <animate attributeName="y" from="250" to="80" dur="0.8s" begin="0.4s" fill="freeze" />
                </rect>
                <rect x="305" y="65" width="30" height="185" rx="4" fill="#f59e0b">
                  <animate attributeName="height" from="0" to="185" dur="0.8s" begin="0.5s" fill="freeze" />
                  <animate attributeName="y" from="250" to="65" dur="0.8s" begin="0.5s" fill="freeze" />
                </rect>

                {/* Trend Line */}
                <polyline
                  points="95,185 140,155 185,135 230,105 275,75 320,60"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="300"
                  strokeDashoffset="300"
                >
                  <animate attributeName="stroke-dashoffset" from="300" to="0" dur="1.2s" begin="0.6s" fill="freeze" />
                </polyline>

                {/* Trend Arrow */}
                <circle cx="320" cy="60" r="6" fill="#f97316" opacity="0">
                  <animate attributeName="opacity" from="0" to="1" dur="0.3s" begin="1.5s" fill="freeze" />
                </circle>

                {/* Label: POTENSI INDUSTRI */}
                <text x="210" y="290" textAnchor="middle" fill="currentColor" className="text-slate-400" fontSize="11" fontWeight="600" letterSpacing="0.1em">
                  INDEKS POTENSI INDUSTRI
                </text>
              </svg>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ KEY METRICS ═══════════════════ */}
      <section className="py-4 -mt-4 relative z-10">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          >
            {[
              { icon: Factory, label: 'Total IKM Terdaftar', value: totalIkm.toLocaleString('id-ID'), suffix: 'Unit', gradient: 'from-blue-500 to-indigo-500' },
              { icon: Users, label: 'Tenaga Kerja Terserap', value: totalPekerja.toLocaleString('id-ID'), suffix: 'Orang', gradient: 'from-emerald-500 to-teal-500' },
              { icon: Layers, label: 'Klaster Industri', value: '8', suffix: 'Wilayah', gradient: 'from-violet-500 to-purple-500' },
              { icon: TrendingUp, label: 'Sektor Unggulan', value: '6', suffix: 'Komoditas', gradient: 'from-amber-500 to-orange-500' },
            ].map((metric, i) => (
              <motion.div key={i} variants={fadeUp} className="glass border border-border/30 rounded-2xl p-5 md:p-6 group hover:border-blue-500/30 transition-all">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${metric.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <metric.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl md:text-3xl font-bold tracking-tight">{metric.value}</span>
                  <span className="text-sm text-muted-foreground font-medium">{metric.suffix}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{metric.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ SEKTOR UNGGULAN ═══════════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 text-sm font-medium mb-5">
              <PieChart className="w-4 h-4" />
              Sektor Industri
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Sektor Unggulan Kabupaten Garut
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Enam sektor industri dominan yang membentuk tulang punggung perekonomian IKM Garut,
              dianalisis berdasarkan Location Quotient dan kontribusi PDB regional.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {SEKTOR_UNGGULAN.map((sektor) => (
              <motion.div
                key={sektor.id}
                variants={scaleIn}
                className={`group relative bg-white dark:bg-slate-900/50 border ${sektor.borderColor} rounded-2xl overflow-hidden hover:shadow-xl dark:hover:shadow-blue-900/10 transition-all duration-300`}
              >
                {/* Header Gradient Strip */}
                <div className={`h-1.5 bg-gradient-to-r ${sektor.gradient}`} />

                <div className="p-6">
                  {/* Icon & Title */}
                  <div className="flex items-start gap-4 mb-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${sektor.gradient} flex items-center justify-center shadow-lg shrink-0 group-hover:scale-110 transition-transform`}>
                      <sektor.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-slate-900 dark:text-white text-lg leading-tight">{sektor.name}</h3>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="truncate">{sektor.daerah}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-5">
                    <div className={`${sektor.bgLight} rounded-xl p-3 text-center`}>
                      <div className="text-lg font-bold text-slate-900 dark:text-white">{sektor.totalIkm}</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">IKM</div>
                    </div>
                    <div className={`${sektor.bgLight} rounded-xl p-3 text-center`}>
                      <div className="text-lg font-bold text-slate-900 dark:text-white">{(sektor.totalPekerja / 1000).toFixed(1)}K</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">Pekerja</div>
                    </div>
                    <div className={`${sektor.bgLight} rounded-xl p-3 text-center`}>
                      <div className={`text-lg font-bold ${sektor.iconColor}`}>{sektor.lq.toFixed(2)}</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">LQ</div>
                    </div>
                  </div>

                  {/* Product Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {sektor.unggulan.map(item => (
                      <span key={item} className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Kontribusi Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="text-muted-foreground font-medium">Kontribusi PDB Regional</span>
                      <span className="font-bold text-slate-900 dark:text-white">{sektor.kontribusiPdb}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${sektor.kontribusiPdb}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                        className={`h-full bg-gradient-to-r ${sektor.gradient} rounded-full`}
                      />
                    </div>
                  </div>

                  {/* Expandable Description */}
                  <button
                    onClick={() => setExpandedSektor(expandedSektor === sektor.id ? null : sektor.id)}
                    className="flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {expandedSektor === sektor.id ? 'Sembunyikan' : 'Selengkapnya'}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expandedSektor === sektor.id ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {expandedSektor === sektor.id && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="text-sm text-muted-foreground leading-relaxed overflow-hidden mt-3"
                      >
                        {sektor.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ KLASTER INDUSTRI ═══════════════════ */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/30">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

            {/* Left — Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 text-sm font-medium mb-5">
                <Layers className="w-4 h-4" />
                Location Quotient
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Klaster Industri per Kecamatan
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Analisis klaster menggunakan metode <strong className="text-slate-700 dark:text-slate-200">Location Quotient (LQ)</strong> untuk
                mengidentifikasi konsentrasi industri di setiap kecamatan. Nilai LQ {'>'} 1 menunjukkan
                bahwa suatu sektor lebih terkonsentrasi di wilayah tersebut dibandingkan rata-rata regional.
              </p>

              <div className="space-y-4">
                <div className="glass border border-border/30 rounded-xl p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shrink-0">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white">LQ {'>'} 1.5 = Basis Ekonomi Kuat</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Sektor tersebut menjadi keunggulan komparatif dan memasok pasar di luar wilayah.</p>
                  </div>
                </div>
                <div className="glass border border-border/30 rounded-xl p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white">Indeks Potensi Industri</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Skor komposit dari 5 dimensi penilaian yang dihasilkan oleh pipeline AI WARGI.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right — Cluster Table */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-2 px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <div className="col-span-4">Kecamatan</div>
                  <div className="col-span-3">Sektor Utama</div>
                  <div className="col-span-2 text-center">IKM</div>
                  <div className="col-span-3 text-right">Potensi</div>
                </div>

                {/* Table Rows */}
                {displayedClusters.map((cluster, i) => (
                  <motion.div
                    key={cluster.kecamatan}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="grid grid-cols-12 gap-2 px-5 py-4 items-center border-b border-slate-100 dark:border-slate-800/50 last:border-b-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                  >
                    <div className="col-span-4 flex items-center gap-2.5">
                      <div className={`w-2.5 h-2.5 rounded-full ${cluster.color} shrink-0`} />
                      <span className="font-semibold text-sm text-slate-900 dark:text-white">{cluster.kecamatan}</span>
                    </div>
                    <div className="col-span-3">
                      <span className="text-xs text-muted-foreground">{cluster.sektorUtama}</span>
                    </div>
                    <div className="col-span-2 text-center">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{cluster.totalIkm}</span>
                    </div>
                    <div className="col-span-3 flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden hidden sm:block">
                        <div
                          className={`h-full ${cluster.color} rounded-full`}
                          style={{ width: `${cluster.potentialIndex}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-slate-900 dark:text-white w-8 text-right">{cluster.potentialIndex}</span>
                    </div>
                  </motion.div>
                ))}

                {/* Show more */}
                {KLASTER_DATA.length > 5 && (
                  <div className="px-5 py-3 text-center">
                    <button
                      onClick={() => setShowAllClusters(!showAllClusters)}
                      className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium inline-flex items-center gap-1.5"
                    >
                      {showAllClusters ? 'Tampilkan Lebih Sedikit' : `Lihat Semua (${KLASTER_DATA.length} Kecamatan)`}
                      <ChevronDown className={`w-4 h-4 transition-transform ${showAllClusters ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ INDEKS POTENSI (5 Dimensi) ═══════════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 text-sm font-medium mb-5">
              <TrendingUp className="w-4 h-4" />
              Decision Intelligence
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              5 Dimensi Indeks Potensi Industri
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Setiap IKM dinilai berdasarkan 5 parameter ekonomi regional oleh pipeline AI WARGI menggunakan
              metode <strong className="text-slate-700 dark:text-slate-200">TOPSIS + Random Forest</strong> untuk menghasilkan
              rekomendasi pembinaan yang objektif, sah secara birokrasi, dan dapat dijelaskan (Explainable AI).
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5"
          >
            {DIMENSI_POTENSI.map((dim, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="glass border border-border/30 rounded-2xl p-5 text-center group hover:border-blue-500/30 transition-all"
              >
                <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${dim.color} flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform`}>
                  <dim.icon className="w-7 h-7 text-white" />
                </div>

                {/* Circular Score */}
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                    <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeWidth="6" />
                    <motion.circle
                      cx="40" cy="40" r="34"
                      fill="none"
                      stroke="url(#grad)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 34}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                      whileInView={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - dim.score / 100) }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.1, ease: 'easeOut' }}
                    />
                    <defs>
                      <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-slate-900 dark:text-white">{dim.score}</span>
                  </div>
                </div>

                <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2 leading-tight">{dim.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{dim.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ HOW IT WORKS — AI PIPELINE ═══════════════════ */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/30">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-sm font-medium mb-5">
              <Zap className="w-4 h-4" />
              Pipeline Analisis
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Bagaimana Potensi Dianalisis?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Kami memadukan pendekatan keilmuan ekonomi dengan kecepatan komputasi. 
              Model AI kami tidak belajar dari ruang hampa, melainkan diprogram secara ketat 
              menggunakan parameter baku untuk mencegah &quot;Black Box&quot; dalam pengambilan keputusan birokrasi.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Fase 1: Hulu */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 hover:shadow-xl dark:hover:shadow-emerald-900/10 transition-shadow"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shrink-0">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">Fase 1: Filter Hulu</h3>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">Bahan Baku (Input)</p>
                </div>
              </div>
              
              <div className="space-y-5">
                {[
                  { title: 'Kuantitas', desc: 'Ketersediaan volume pasokan bahan baku.' },
                  { title: 'Kontinuitas', desc: 'Kestabilan pasokan di berbagai musim.' },
                  { title: 'Konsentrasi', desc: 'Pemusatan sumber bahan baku (LQ).' },
                  { title: 'Mutu', desc: 'Standarisasi kualitas bahan mentah.' },
                  { title: 'Harga', desc: 'Kelayakan dan fluktuasi harga beli.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Fase 2: Hilir */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 hover:shadow-xl dark:hover:shadow-blue-900/10 transition-shadow"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shrink-0">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">Fase 2: Uji Hilir</h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Produk & Daya Saing (Output)</p>
                </div>
              </div>
              
              <div className="space-y-5">
                {[
                  { title: 'Validasi Pasar', desc: 'Tingkat penyerapan produk di masyarakat.' },
                  { title: 'Daya Saing Kualitas', desc: 'Kompetisi mutu dengan produk sejenis (QCR).' },
                  { title: 'Daya Saing Harga', desc: 'Keterjangkauan harga jual akhir (CPI).' },
                  { title: 'Nilai Tambah Hayami', desc: 'Rasio profitabilitas pengolahan bahan.' },
                  { title: 'Dampak Makro', desc: 'Multiplier effect pada ekonomi daerah.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-10 text-center bg-blue-50/80 dark:bg-blue-900/20 border border-blue-200/60 dark:border-blue-800/50 rounded-2xl p-5 max-w-4xl mx-auto shadow-sm"
          >
            <p className="text-sm md:text-base font-medium text-blue-900 dark:text-blue-200 leading-relaxed">
              💡 <strong className="font-bold">Explainable AI (XAI):</strong> Seluruh fase uji (Pos 1 hingga 5) dieksekusi 
              secara otomatis oleh Algoritma AI (Random Forest & TOPSIS) kami dalam hitungan detik.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ CTA SECTION ═══════════════════ */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-[50%] -right-[20%] w-[70vw] h-[70vw] rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-[30%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-indigo-400/10 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Temukan IKM dengan Potensi Terbaik
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto leading-relaxed">
              Jelajahi direktori lengkap IKM Kabupaten Garut dan temukan peluang kolaborasi
              dengan industri unggulan yang telah terverifikasi oleh Disperindag.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/direktori-ikm">
                <Button size="lg" className="px-8 bg-white text-blue-700 hover:bg-white/90 shadow-xl font-semibold h-14 group">
                  Buka Direktori IKM
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/kbli">
                <Button size="lg" variant="outline" className="px-8 text-blue-700 border-white/30 hover:bg-white/10 hover:border-white/50 h-14 font-semibold">
                  Klasifikasi KBLI
                  <ArrowUpRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
