import { useState, useMemo } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Link } from 'react-router';
import {
  Search, Filter, ChevronDown, X, LayoutGrid, List,
  BookOpen, Tag, Hash, CheckCircle2, XCircle, Info,
  TrendingUp, Building2, Layers, ArrowUpRight, ChevronLeft, ChevronRight, Download, ArrowUpDown
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
interface KbliEntry {
  id: number;
  kode: string;
  nama: string;
  deskripsi: string;
  seksi: string;
  seksiKode: string;
  divisi: string;
  versi: '2017' | '2020';
  isAktif: boolean;
  jumlahIkm: number;
  kategori: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_KBLI: KbliEntry[] = [
  { id: 1, kode: '10612', nama: 'Industri Penggilingan Beras', deskripsi: 'Kelompok ini mencakup usaha penggilingan padi menjadi beras, termasuk beras pecah kulit, beras sosoh, dan beras pratanak.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Makanan', versi: '2020', isAktif: true, jumlahIkm: 34, kategori: 'Makanan & Minuman' },
  { id: 2, kode: '10793', nama: 'Industri Makanan dari Campuran Tepung (Dodol, Wajik, dll.)', deskripsi: 'Kelompok ini mencakup usaha pembuatan makanan jajanan dari tepung seperti dodol, wajik, noga, opak, rangginang, dan sejenisnya.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Makanan', versi: '2020', isAktif: true, jumlahIkm: 58, kategori: 'Makanan & Minuman' },
  { id: 3, kode: '10799', nama: 'Industri Produk Makanan Lainnya', deskripsi: 'Kelompok ini mencakup pembuatan produk makanan yang belum tercakup dalam kelompok manapun, seperti makanan ringan, kerupuk, dan emping.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Makanan', versi: '2020', isAktif: true, jumlahIkm: 91, kategori: 'Makanan & Minuman' },
  { id: 4, kode: '10761', nama: 'Industri Pengolahan Kopi', deskripsi: 'Kelompok ini mencakup usaha pengolahan biji kopi menjadi produk kopi siap konsumsi, termasuk kopi bubuk, kopi instan, dan ekstrak kopi.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Makanan', versi: '2020', isAktif: true, jumlahIkm: 27, kategori: 'Makanan & Minuman' },
  { id: 5, kode: '11010', nama: 'Industri Minuman Beralkohol', deskripsi: 'Kelompok ini mencakup usaha pembuatan minuman beralkohol dari fermentasi dan destilasi buah-buahan, biji-bijian, atau bahan lainnya.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Minuman', versi: '2020', isAktif: false, jumlahIkm: 0, kategori: 'Makanan & Minuman' },
  { id: 6, kode: '13134', nama: 'Industri Kain Tenun Ikat dari Serat Alam', deskripsi: 'Kelompok ini mencakup usaha pembuatan kain tenun ikat menggunakan serat alam termasuk batik tulis dan cap.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Tekstil', versi: '2020', isAktif: true, jumlahIkm: 42, kategori: 'Tekstil & Fesyen' },
  { id: 7, kode: '14111', nama: 'Industri Pakaian Jadi dari Kulit', deskripsi: 'Kelompok ini mencakup usaha pembuatan pakaian jadi dari kulit hewan, termasuk jaket kulit, celana kulit, dan mantel kulit.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Pakaian Jadi', versi: '2020', isAktif: true, jumlahIkm: 65, kategori: 'Tekstil & Fesyen' },
  { id: 8, kode: '15111', nama: 'Industri Pengolahan Kulit Tersamak', deskripsi: 'Kelompok ini mencakup usaha pengolahan kulit mentah menjadi kulit tersamak dari sapi, kambing, domba, dan sejenisnya.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Kulit & Alas Kaki', versi: '2020', isAktif: true, jumlahIkm: 38, kategori: 'Kulit & Alas Kaki' },
  { id: 9, kode: '16293', nama: 'Industri Anyaman dari Rotan, Bambu, dan Tanaman Sejenisnya', deskripsi: 'Kelompok ini mencakup usaha pembuatan barang anyaman dari rotan, bambu, mendong seperti tikar, topi, keranjang, dan perabot anyaman.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Kayu', versi: '2020', isAktif: true, jumlahIkm: 22, kategori: 'Kerajinan' },
  { id: 10, kode: '23991', nama: 'Industri Gerabah/Keramik', deskripsi: 'Kelompok ini mencakup usaha pembuatan gerabah dan keramik hias, keramik artistik, dan benda seni dari tanah liat.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Pengolahan Bukan Logam', versi: '2020', isAktif: true, jumlahIkm: 17, kategori: 'Kerajinan' },
  { id: 11, kode: '25931', nama: 'Industri Alat Pertanian dari Logam', deskripsi: 'Kelompok ini mencakup usaha pembuatan peralatan pertanian dari logam seperti cangkul, sabit, parang, bajak, dan perkakas pertanian.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Logam Dasar', versi: '2020', isAktif: true, jumlahIkm: 29, kategori: 'Logam & Mesin' },
  { id: 12, kode: '32901', nama: 'Industri Kerajinan Ukiran Kayu', deskripsi: 'Kelompok ini mencakup usaha pembuatan barang kerajinan kayu dengan teknik ukir, pahatan, termasuk patung kayu dan furnitur ukir.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Pengolahan Lainnya', versi: '2020', isAktif: true, jumlahIkm: 11, kategori: 'Kerajinan' },
  { id: 13, kode: '13111', nama: 'Industri Persiapan Serat Tekstil', deskripsi: 'Kelompok ini mencakup usaha persiapan serat tekstil alam dan buatan untuk proses selanjutnya, termasuk pembersihan dan penyisiran serat.', seksi: 'Industri Pengolahan', seksiKode: 'C', divisi: 'Industri Tekstil', versi: '2017', isAktif: false, jumlahIkm: 3, kategori: 'Tekstil & Fesyen' },
  { id: 14, kode: '47721', nama: 'Perdagangan Eceran Produk Tekstil, Pakaian, Alas Kaki Khusus', deskripsi: 'Kelompok ini mencakup usaha perdagangan eceran khusus yang menjual produk tekstil, pakaian jadi, dan alas kaki melalui toko tetap.', seksi: 'Perdagangan Besar & Eceran', seksiKode: 'G', divisi: 'Perdagangan Eceran', versi: '2017', isAktif: true, jumlahIkm: 8, kategori: 'Perdagangan' },
];

// ─── Constants ────────────────────────────────────────────────────────────────
const KATEGORI_LIST = ['Semua Kategori', 'Makanan & Minuman', 'Tekstil & Fesyen', 'Kulit & Alas Kaki', 'Kerajinan', 'Logam & Mesin', 'Perdagangan'];
const VERSI_LIST = ['Semua Versi', '2020', '2017'];
const STATUS_LIST = ['Semua Status', 'Aktif', 'Non-Aktif'];
const ITEMS_PER_PAGE = 8;

const SEKSI_COLORS: Record<string, string> = {
  C: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 border-blue-200 dark:border-blue-500/30',
  G: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
};

const KATEGORI_COLORS: Record<string, string> = {
  'Makanan & Minuman': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  'Tekstil & Fesyen': 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300',
  'Kulit & Alas Kaki': 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  'Kerajinan': 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
  'Logam & Mesin': 'bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300',
  'Perdagangan': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300',
};

// ─── Animation Variants ───────────────────────────────────────────────────────
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 14 } },
};

const tableRowVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 140, damping: 16 } },
};

// ─── StatCard Component ───────────────────────────────────────────────────────
function StatCard({
  icon: Icon,
  value,
  label,
  color,
}: {
  icon: React.ElementType;
  value: string | number;
  label: string;
  color: string;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm backdrop-blur-sm"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900 dark:text-white leading-none">{value}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{label}</p>
      </div>
    </motion.div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export function KBLI() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeKategori, setActiveKategori] = useState('Semua Kategori');
  const [selectedVersi, setSelectedVersi] = useState('Semua Versi');
  const [selectedStatus, setSelectedStatus] = useState('Semua Status');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: keyof KbliEntry; direction: 'asc' | 'desc' } | null>(null);

  const handleDownloadCSV = () => {
    const headers = ['Kode', 'Nama', 'Divisi', 'Seksi', 'Kategori', 'Versi', 'Status', 'Jumlah IKM'];
    const csvContent = [
      headers.join(','),
      ...MOCK_KBLI.map(row => 
        `"${row.kode}","${row.nama}","${row.divisi}","${row.seksi}","${row.kategori}","${row.versi}","${row.isAktif ? 'Aktif' : 'Non-Aktif'}","${row.jumlahIkm}"`
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'data_kbli.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSort = (key: keyof KbliEntry) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // ── Filtering & Sorting ───────────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    let result = MOCK_KBLI.filter((item) => {
      const matchSearch =
        item.kode.includes(q) ||
        item.nama.toLowerCase().includes(q) ||
        item.divisi.toLowerCase().includes(q) ||
        item.seksi.toLowerCase().includes(q);
      const matchKategori = activeKategori === 'Semua Kategori' || item.kategori === activeKategori;
      const matchVersi = selectedVersi === 'Semua Versi' || item.versi === selectedVersi;
      const matchStatus =
        selectedStatus === 'Semua Status' ||
        (selectedStatus === 'Aktif' && item.isAktif) ||
        (selectedStatus === 'Non-Aktif' && !item.isAktif);
      return matchSearch && matchKategori && matchVersi && matchStatus;
    });

    if (sortConfig !== null) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [searchQuery, activeKategori, selectedVersi, selectedStatus, sortConfig]);

  // ── Pagination ─────────────────────────────────────────────────────────────
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const handleReset = () => {
    setSearchQuery('');
    setActiveKategori('Semua Kategori');
    setSelectedVersi('Semua Versi');
    setSelectedStatus('Semua Status');
    setCurrentPage(1);
  };

  const hasActiveFilters = selectedVersi !== 'Semua Versi' || selectedStatus !== 'Semua Status';
  const totalAktif = MOCK_KBLI.filter((k) => k.isAktif).length;
  const totalVersi2020 = MOCK_KBLI.filter((k) => k.versi === '2020').length;

  const changePage = (p: number) => {
    setCurrentPage(Math.max(1, Math.min(p, totalPages)));
    setExpandedId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeFilterCount =
    (selectedVersi !== 'Semua Versi' ? 1 : 0) + (selectedStatus !== 'Semua Status' ? 1 : 0);

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      {/* Ambient background orbs */}
      <div className="absolute top-[-8%] left-[-8%] w-[38%] h-[38%] rounded-full bg-violet-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-8%] w-[38%] h-[38%] rounded-full bg-blue-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-[45%] left-[50%] w-[25%] h-[25%] rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none" />

      <div className="pt-32 pb-20 md:pt-40 md:pb-28 container mx-auto px-4 lg:px-8 relative z-10">

        {/* ── Hero Section ─────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 text-sm font-medium mb-5 border border-violet-200 dark:border-violet-500/30">
            <BookOpen className="w-4 h-4" />
            <span>Klasifikasi Baku Lapangan Usaha Indonesia</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">
            Referensi{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600 dark:from-violet-400 dark:to-blue-400">
              KBLI
            </span>{' '}
            Industri
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Jelajahi kode klasifikasi lapangan usaha yang digunakan dalam pendataan dan pembinaan Industri Kecil dan Menengah di Kabupaten Garut.
          </p>
        </motion.div>

        {/* ── Stats Bar ────────────────────────────────────────────────────── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <StatCard
            icon={Hash}
            value={MOCK_KBLI.length}
            label="Total Kode KBLI"
            color="bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400"
          />
          <StatCard
            icon={CheckCircle2}
            value={totalAktif}
            label="Kode Aktif"
            color="bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
          />
          <StatCard
            icon={Layers}
            value={totalVersi2020}
            label="Versi 2020"
            color="bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400"
          />
          <StatCard
            icon={Building2}
            value={MOCK_KBLI.reduce((s, k) => s + k.jumlahIkm, 0)}
            label="Total IKM Terdaftar"
            color="bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400"
          />
        </motion.div>

        {/* ── Search & Controls ──────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row gap-3 mb-4">
            {/* Search */}
            <div className="relative flex-1 group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 group-focus-within:text-violet-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Cari kode KBLI, nama, atau divisi..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="block w-full pl-11 pr-4 py-3.5 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/50 backdrop-blur-md shadow-sm transition-all"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center gap-2 px-5 py-3.5 border rounded-2xl shadow-sm transition-all shrink-0 font-medium text-sm ${
                isFilterOpen || hasActiveFilters
                  ? 'bg-violet-50 dark:bg-violet-900/20 border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300'
                  : 'bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span>Filter</span>
              {hasActiveFilters && (
                <span className="w-5 h-5 bg-violet-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
              <ChevronDown className={`w-4 h-4 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* View Toggle & Download */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleDownloadCSV}
                className="flex items-center gap-2 px-4 py-3.5 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-2xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-medium text-sm"
                title="Unduh Data CSV"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Ekspor Data</span>
              </button>
              
              <div className="flex items-center gap-1 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-1 shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                title="Grid View"
                className={`p-2.5 rounded-xl transition-all ${
                  viewMode === 'grid'
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                title="Table View"
                className={`p-2.5 rounded-xl transition-all ${
                  viewMode === 'table'
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            </div>
          </div>

          {/* Advanced Filter Panel */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Versi */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Versi KBLI
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {VERSI_LIST.map((v) => (
                          <button
                            key={v}
                            onClick={() => { setSelectedVersi(v); setCurrentPage(1); }}
                            className={`px-4 py-2 text-sm rounded-xl border transition-all font-medium ${
                              selectedVersi === v
                                ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                                : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20'
                            }`}
                          >
                            {v === 'Semua Versi' ? v : `KBLI ${v}`}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Status */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Status
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {STATUS_LIST.map((s) => (
                          <button
                            key={s}
                            onClick={() => { setSelectedStatus(s); setCurrentPage(1); }}
                            className={`px-4 py-2 text-sm rounded-xl border transition-all font-medium ${
                              selectedStatus === s
                                ? s === 'Aktif'
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : s === 'Non-Aktif'
                                  ? 'bg-red-500 text-white border-red-500'
                                  : 'bg-violet-600 text-white border-violet-600'
                                : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {hasActiveFilters && (
                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                      <button
                        onClick={handleReset}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Reset Filter
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Category Tabs ─────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {KATEGORI_LIST.map((k) => (
            <button
              key={k}
              onClick={() => { setActiveKategori(k); setCurrentPage(1); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                activeKategori === k
                  ? 'bg-violet-600 text-white border-violet-600 shadow-md shadow-violet-500/20'
                  : 'bg-white dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-violet-500/50 hover:bg-violet-50 dark:hover:bg-violet-900/20'
              }`}
            >
              {k}
            </button>
          ))}
        </motion.div>

        {/* ── Result Meta ──────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between mb-6 text-sm text-slate-500 dark:text-slate-400">
          <p>
            Menampilkan{' '}
            <span className="font-semibold text-slate-900 dark:text-white">{filtered.length}</span>{' '}
            kode KBLI
            {activeKategori !== 'Semua Kategori' && (
              <>
                {' '}dalam kategori{' '}
                <span className="font-semibold text-violet-600 dark:text-violet-400">{activeKategori}</span>
              </>
            )}
          </p>
          {filtered.length > 0 && totalPages > 1 && (
            <p>Halaman {safePage} / {totalPages}</p>
          )}
        </div>

        {/* ── Empty State ──────────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-24"
            >
              <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Kode KBLI tidak ditemukan
              </h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
                Coba gunakan kata kunci lain atau reset filter untuk melihat semua data.
              </p>
              <button
                onClick={handleReset}
                className="px-6 py-2.5 bg-violet-600 text-white text-sm font-medium rounded-full hover:bg-violet-700 transition-colors shadow-md"
              >
                Reset Semua Filter
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Grid View ────────────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 && viewMode === 'grid' && (
            <motion.div
              key="grid"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {paginated.map((item) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  layout
                  className="group bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-violet-900/20 hover:border-violet-300 dark:hover:border-violet-700/50 transition-all duration-300 backdrop-blur-sm"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between p-5 pb-4">
                    <div className="flex items-center gap-3">
                      {/* Kode Badge */}
                      <div className="flex flex-col items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 shadow-md shadow-violet-500/25 shrink-0">
                        <span className="text-white text-xs font-bold tracking-wider uppercase leading-none mb-0.5">
                          KBLI
                        </span>
                        <span className="text-white text-sm font-extrabold leading-none">{item.kode}</span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                          {item.nama}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.divisi}</p>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold shrink-0 ml-2 ${
                        item.isAktif
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-300'
                      }`}
                    >
                      {item.isAktif ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5" />
                      )}
                      {item.isAktif ? 'Aktif' : 'Non-Aktif'}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="mx-5 border-t border-slate-100 dark:border-slate-800" />

                  {/* Meta Chips */}
                  <div className="flex flex-wrap items-center gap-2 px-5 py-3">
                    <span
                      className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg border ${
                        SEKSI_COLORS[item.seksiKode] ??
                        'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <Tag className="w-3 h-3" />
                      Seksi {item.seksiKode}
                    </span>
                    <span
                      className={`px-2.5 py-1 text-xs font-semibold rounded-lg ${
                        KATEGORI_COLORS[item.kategori] ?? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {item.kategori}
                    </span>
                    <span className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      KBLI {item.versi}
                    </span>
                  </div>

                  {/* Description (expandable) */}
                  <div className="px-5 pb-3">
                    <AnimatePresence>
                      {expandedId === item.id ? (
                        <motion.p
                          key="expanded"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed overflow-hidden"
                        >
                          {item.deskripsi}
                        </motion.p>
                      ) : (
                        <p className="text-xs text-slate-500 dark:text-slate-500 line-clamp-2 leading-relaxed">
                          {item.deskripsi}
                        </p>
                      )}
                    </AnimatePresence>
                    <button
                      onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                      className="flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline mt-1.5 transition-colors"
                    >
                      <Info className="w-3 h-3" />
                      {expandedId === item.id ? 'Sembunyikan' : 'Baca selengkapnya'}
                    </button>
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <TrendingUp className="w-4 h-4 text-violet-500" />
                      <span className="font-semibold text-slate-900 dark:text-white">{item.jumlahIkm}</span>
                      <span className="text-xs">IKM terdaftar</span>
                    </div>
                    <Link to={`/direktori-ikm?kbli=${item.kode}`} className="flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:gap-2 transition-all group/btn">
                      Lihat IKM
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Table View ───────────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 && viewMode === 'table' && (
            <motion.div
              key="table"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
                    <th 
                      onClick={() => handleSort('kode')}
                      className="px-5 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors group"
                    >
                      <div className="flex items-center gap-1">Kode <ArrowUpDown className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                    </th>
                    <th 
                      onClick={() => handleSort('nama')}
                      className="px-5 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors group"
                    >
                      <div className="flex items-center gap-1">Nama <ArrowUpDown className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                    </th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">
                      Kategori
                    </th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">
                      Versi
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">
                      Status
                    </th>
                    <th 
                      onClick={() => handleSort('jumlahIkm')}
                      className="px-5 py-4 text-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors group"
                    >
                      <div className="flex items-center justify-center gap-1">IKM <ArrowUpDown className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <motion.tbody
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800"
                >
                  {paginated.map((item) => (
                    <motion.tr
                      key={item.id}
                      variants={tableRowVariants}
                      className="hover:bg-violet-50/50 dark:hover:bg-violet-900/10 transition-colors group cursor-default"
                    >
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center justify-center px-3 py-1.5 bg-gradient-to-r from-violet-500 to-blue-600 text-white text-xs font-bold rounded-xl shadow-sm shadow-violet-500/20">
                          {item.kode}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors line-clamp-1">
                          {item.nama}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.divisi}</p>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-1 text-xs font-semibold rounded-lg ${
                            KATEGORI_COLORS[item.kategori] ?? 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {item.kategori}
                        </span>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          KBLI {item.versi}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center whitespace-nowrap">
                        <span
                          title={!item.isAktif ? "Tidak berlaku di KBLI 2020. Digantikan oleh versi terbaru." : undefined}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                            item.isAktif
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                              : 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-300 cursor-help'
                          }`}
                        >
                          {item.isAktif ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <XCircle className="w-3 h-3" />
                          )}
                          {item.isAktif ? 'Aktif' : 'Non-Aktif'}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className="font-bold text-slate-900 dark:text-white">{item.jumlahIkm}</span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <Link to={`/direktori-ikm?kbli=${item.kode}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-50 hover:bg-violet-100 dark:bg-violet-500/10 dark:hover:bg-violet-500/20 text-violet-700 dark:text-violet-300 text-xs font-semibold rounded-lg transition-colors group/btn">
                          Lihat
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </Link>
                      </td>
                    </motion.tr>
                  ))}
                </motion.tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Pagination ───────────────────────────────────────────────────── */}
        {filtered.length > 0 && totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-2 mt-10"
          >
            <button
              onClick={() => changePage(safePage - 1)}
              disabled={safePage === 1}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => changePage(p)}
                className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all border ${
                  p === safePage
                    ? 'bg-violet-600 text-white border-violet-600 shadow-md shadow-violet-500/25'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => changePage(safePage + 1)}
              disabled={safePage === totalPages}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {/* ── CTA Banner ───────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-16 bg-gradient-to-r from-violet-600 to-blue-600 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-violet-500/20 relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, white, transparent 60%)' }}
          />
          <div className="text-center md:text-left relative z-10">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
              Butuh informasi KBLI lebih lengkap?
            </h2>
            <p className="text-violet-100 text-sm leading-relaxed max-w-lg">
              Data KBLI di platform WARGI IKM bersumber dari BPS dan terintegrasi langsung dengan data OSS. Hubungi Dinas Perindustrian dan Perdagangan Kabupaten Garut untuk informasi lebih lanjut.
            </p>
          </div>
          <a
            href="/kontak"
            className="shrink-0 relative z-10 flex items-center gap-2 px-7 py-3.5 bg-white text-violet-700 font-semibold text-sm rounded-2xl hover:bg-violet-50 transition-colors shadow-md"
          >
            Hubungi Kami
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </div>
  );
}
