import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Link, useSearchParams } from 'react-router';
import { 
  Search, MapPin, Users, Filter, ArrowRight, Building2, Briefcase, 
  ChevronDown, ChevronUp, BadgeCheck, X, Image as ImageIcon 
} from 'lucide-react';

const MOCK_IKM = [
  {
    id: 1,
    name: "Sentra Kuliner Mawar",
    owner: "Ibu Ratna",
    sector: "Makanan & Minuman",
    kbli: "10799",
    location: "Kec. Tarogong Kidul",
    employees: 12, // Mikro
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Halal", "PIRT"]
  },
  {
    id: 2,
    name: "Kerajinan Kulit Sukaregang",
    owner: "Bapak Asep",
    sector: "Kerajinan",
    kbli: "15111",
    location: "Kec. Garut Kota",
    employees: 45, // Kecil
    image: "https://images.unsplash.com/photo-1473042904451-00171c69419d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Ekspor", "SNI"]
  },
  {
    id: 3,
    name: "Batik Tulis Garutan",
    owner: "Koperasi Batik",
    sector: "Tekstil",
    kbli: "13134",
    location: "Kec. Tarogong Kidul",
    employees: 25, // Kecil
    image: "", // Fallback test
    tags: ["Warisan Budaya", "Koperasi"]
  },
  {
    id: 4,
    name: "Kopi Garut Asli",
    owner: "Kang Yayan",
    sector: "Minuman",
    kbli: "10761",
    location: "Kec. Cikajang",
    employees: 8, // Mikro
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Organik", "PIRT"]
  },
  {
    id: 5,
    name: "Akar Wangi Jaya",
    owner: "Bapak Deni",
    sector: "Kerajinan",
    kbli: "16293",
    location: "Kec. Samarang",
    employees: 15, // Mikro
    image: "", // Fallback test
    tags: ["Ramah Lingkungan"]
  },
  {
    id: 6,
    name: "Dodol Garut Picnic",
    owner: "PT Picnic",
    sector: "Makanan & Minuman",
    kbli: "10793",
    location: "Kec. Tarogong Kidul",
    employees: 120, // Menengah
    image: "https://images.unsplash.com/photo-1582293041079-7814c2f12063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Halal", "BPOM", "Legenda"]
  },
  {
    id: 7,
    name: "Pandai Besi Cibatu",
    owner: "Pak Ujang",
    sector: "Logam",
    kbli: "25931",
    location: "Kec. Cisaat",
    employees: 35, // Kecil
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["SNI"]
  },
  {
    id: 8,
    name: "Jaket Kulit Astiga",
    owner: "Bapak Rizal",
    sector: "Kulit",
    kbli: "14111",
    location: "Kec. Garut Kota",
    employees: 55, // Kecil
    image: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Ekspor", "Halal"]
  }
];

const MAIN_CATEGORIES = ["Semua Kategori", "Makanan & Minuman", "Kerajinan", "Tekstil"];
const OTHER_CATEGORIES = ["Minuman", "Logam", "Kulit", "Fesyen", "Lainnya"];
const KECAMATAN_LIST = ["Tarogong Kidul", "Garut Kota", "Cikajang", "Samarang", "Cisaat"];
const CERT_LIST = ["Halal", "PIRT", "BPOM", "SNI", "Ekspor", "Organik", "Warisan Budaya"];

function getSkalaIndustri(employees: number) {
  if (employees < 20) return "Mikro";
  if (employees < 100) return "Kecil";
  return "Menengah";
}

function getCertColor(tag: string) {
  switch (tag.toLowerCase()) {
    case 'halal': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30';
    case 'pirt': return 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 border-blue-200 dark:border-blue-500/30';
    case 'bpom': return 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300 border-purple-200 dark:border-purple-500/30';
    case 'sni': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30';
    case 'ekspor': return 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 border-amber-200 dark:border-amber-500/30';
    default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
  }
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
};

export function DirektoriIKM() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('kbli') || "");
  
  useEffect(() => {
    const kbli = searchParams.get('kbli');
    if (kbli) {
      setSearchQuery(kbli);
    }
  }, [searchParams]);

  const [activeCategory, setActiveCategory] = useState("Semua Kategori");
  const [showOtherCategories, setShowOtherCategories] = useState(false);
  const [isAdvancedFilterOpen, setIsAdvancedFilterOpen] = useState(false);
  
  const [selectedKecamatan, setSelectedKecamatan] = useState("");
  const [selectedCertifications, setSelectedCertifications] = useState<string[]>([]);
  
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredIKM = useMemo(() => {
    return MOCK_IKM.filter(ikm => {
      // 1. Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchSearch = 
        ikm.name.toLowerCase().includes(searchLower) ||
        ikm.sector.toLowerCase().includes(searchLower) ||
        ikm.kbli.includes(searchLower);

      // 2. Category filter
      const matchCategory = activeCategory === "Semua Kategori" || ikm.sector === activeCategory;

      // 3. Kecamatan filter
      const matchKecamatan = selectedKecamatan === "" || ikm.location.includes(selectedKecamatan);

      // 4. Certifications filter
      const matchCertifications = selectedCertifications.length === 0 || 
        selectedCertifications.every(cert => ikm.tags.includes(cert));

      return matchSearch && matchCategory && matchKecamatan && matchCertifications;
    });
  }, [searchQuery, activeCategory, selectedKecamatan, selectedCertifications]);

  const displayedIKM = filteredIKM.slice(0, visibleCount);
  const totalFiltered = filteredIKM.length;
  const isAllLoaded = visibleCount >= totalFiltered;

  const handleResetFilter = () => {
    setSearchQuery("");
    setActiveCategory("Semua Kategori");
    setSelectedKecamatan("");
    setSelectedCertifications([]);
    setVisibleCount(6);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      {/* Dynamic Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      
      <div className="pt-32 pb-20 md:pt-40 md:pb-28 container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
            <Building2 className="w-4 h-4" />
            <span>Direktori IKM Kabupaten Garut</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
            Eksplorasi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Potensi Industri</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            Temukan ribuan Industri Kecil dan Menengah unggulan di Kabupaten Garut, dari kuliner legendaris hingga kerajinan kulit yang mendunia.
          </p>

          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <div className="relative w-full md:w-[400px] group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Cari IKM, KBLI, atau sektor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-11 pr-4 py-4 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 backdrop-blur-md shadow-lg shadow-slate-200/20 dark:shadow-none transition-all"
              />
            </div>
            <button 
              onClick={() => setIsAdvancedFilterOpen(!isAdvancedFilterOpen)}
              className={`flex items-center gap-2 px-6 py-4 border rounded-2xl shadow-lg transition-all w-full md:w-auto justify-center ${
                isAdvancedFilterOpen || selectedKecamatan || selectedCertifications.length > 0
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 shadow-blue-500/10' 
                  : 'bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-slate-200/20 dark:shadow-none'
              }`}
            >
              <Filter className="w-5 h-5" />
              <span>Filter Lanjutan</span>
              {isAdvancedFilterOpen ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
            </button>
          </div>

          {/* Advanced Filter Panel */}
          <AnimatePresence>
            {isAdvancedFilterOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden w-full mx-auto mt-4"
              >
                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Kecamatan Dropdown */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Wilayah (Kecamatan)</label>
                      <div className="relative">
                        <select
                          value={selectedKecamatan}
                          onChange={(e) => setSelectedKecamatan(e.target.value)}
                          className="w-full appearance-none bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-300"
                        >
                          <option value="">Semua Kecamatan di Garut</option>
                          {KECAMATAN_LIST.map(kec => (
                            <option key={kec} value={kec}>{kec}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                    
                    {/* Sertifikasi Pills */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Sertifikasi & Legalitas</label>
                      <div className="flex flex-wrap gap-2">
                        {CERT_LIST.map(cert => (
                          <button
                            key={cert}
                            onClick={() => {
                              setSelectedCertifications(prev => 
                                prev.includes(cert) ? prev.filter(c => c !== cert) : [...prev, cert]
                              )
                            }}
                            className={`px-3.5 py-2 text-xs font-medium rounded-xl border transition-colors ${
                              selectedCertifications.includes(cert)
                                ? 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/30'
                                : 'bg-white text-slate-600 border-slate-200 dark:bg-slate-950 dark:text-slate-400 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                          >
                            {cert}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Filter Actions */}
                  <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                    <button 
                      onClick={handleResetFilter}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                      Reset Filter
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Categories */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center items-center gap-3 mb-12"
        >
          {MAIN_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => { setActiveCategory(category); setShowOtherCategories(false); setVisibleCount(6); }}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "bg-white dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-500/50 hover:bg-blue-50 dark:hover:bg-blue-900/20"
              }`}
            >
              {category}
            </button>
          ))}
          
          <div className="relative">
            <button
              onClick={() => setShowOtherCategories(!showOtherCategories)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                OTHER_CATEGORIES.includes(activeCategory)
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "bg-white dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-500/50 hover:bg-blue-50 dark:hover:bg-blue-900/20"
              }`}
            >
              <span>{OTHER_CATEGORIES.includes(activeCategory) ? activeCategory : "Kategori Lainnya"}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showOtherCategories ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showOtherCategories && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full mt-2 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-2 z-20 left-1/2 -translate-x-1/2"
                >
                  {OTHER_CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => { setActiveCategory(cat); setShowOtherCategories(false); setVisibleCount(6); }}
                      className={`w-full text-left px-4 py-2.5 text-sm rounded-lg transition-colors ${
                        activeCategory === cat 
                          ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium' 
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Empty State */}
        {filteredIKM.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Tidak ada IKM yang ditemukan</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
              Maaf, kami tidak menemukan IKM yang cocok dengan filter atau kata kunci pencarian Anda. Silakan coba dengan kata kunci lain.
            </p>
            <button 
              onClick={handleResetFilter}
              className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-full hover:bg-blue-700 transition-colors"
            >
              Reset Semua Filter
            </button>
          </motion.div>
        )}

        {/* Grid IKM */}
        {filteredIKM.length > 0 && (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {displayedIKM.map((ikm) => (
              <motion.div 
                key={ikm.id} 
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group flex flex-col bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-blue-900/20 transition-all duration-300 backdrop-blur-sm"
              >
                {/* Card Image / Fallback */}
                <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  {ikm.image ? (
                    <img 
                      src={ikm.image} 
                      alt={ikm.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 group-hover:scale-105 transition-transform duration-500">
                      <ImageIcon className="w-12 h-12 mb-2 opacity-50" />
                      <span className="text-xs font-medium uppercase tracking-wider">Tanpa Foto</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                  
                  {/* Sector Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/30">
                      {ikm.sector}
                    </span>
                  </div>

                  {/* Verification Badge (Replaced Rating) */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-emerald-500/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-emerald-400/50 shadow-sm">
                    <BadgeCheck className="w-4 h-4 text-white" />
                    <span className="text-white text-xs font-medium tracking-wide">Terverifikasi</span>
                  </div>

                  {/* Name & Location Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1 line-clamp-1">{ikm.name}</h3>
                    <div className="flex items-center gap-1.5 text-slate-300 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{ikm.location}</span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-100 dark:border-slate-800/50">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <Briefcase className="w-4 h-4 text-blue-500" />
                      <span>KBLI: {ikm.kbli}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                      <Users className="w-4 h-4 text-blue-500" />
                      <span className="font-medium text-xs uppercase tracking-wide">{getSkalaIndustri(ikm.employees)}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6 flex-1">
                    {ikm.tags.map(tag => (
                      <span 
                        key={tag} 
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${getCertColor(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                <Link
                    to={`/direktori-ikm/${ikm.id}`}
                    className="mt-auto w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-xl transition-all group/btn"
                  >
                    Lihat Profil
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Load More Section */}
        {filteredIKM.length > 0 && (
          <div className="mt-16 text-center flex flex-col items-center">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 font-medium">
              Menampilkan <span className="text-slate-900 dark:text-white">{displayedIKM.length}</span> dari <span className="text-slate-900 dark:text-white">{totalFiltered}</span> IKM
            </p>
            
            {!isAllLoaded ? (
              <button 
                onClick={() => setVisibleCount(prev => prev + 6)}
                className="inline-flex items-center justify-center px-8 py-3.5 border border-slate-200 dark:border-slate-700 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
              >
                Muat Lebih Banyak
              </button>
            ) : (
              <div className="inline-flex items-center justify-center px-8 py-3.5 bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-full text-sm font-medium text-slate-500 dark:text-slate-500 cursor-default">
                Seluruh data telah dimuat
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
