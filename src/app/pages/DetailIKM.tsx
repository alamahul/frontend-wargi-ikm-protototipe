import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  ArrowLeft, MapPin, Users, BadgeCheck, Briefcase, Phone,
  Mail, Globe, Package, Award, ChevronRight, ExternalLink,
  Calendar, TrendingUp, ShieldCheck, Factory, Share2, X
} from 'lucide-react';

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

// ─── Shared Mock Data (idealnya di-import dari satu file data bersama) ────────
const ALL_IKM = [
  {
    id: 1,
    name: "Sentra Kuliner Mawar",
    owner: "Ibu Ratna Dewi",
    sector: "Makanan & Minuman",
    kbli: "10799",
    kbliLabel: "Industri Makanan Lainnya",
    location: "Kec. Tarogong Kidul",
    address: "Jl. Mawar No. 12, Tarogong Kidul, Kab. Garut, Jawa Barat 44151",
    employees: 12,
    founded: 2015,
    phone: "+62 812-3456-7890",
    email: "sentrakulinermawar@gmail.com",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    tags: ["Halal", "PIRT"],
    products: [
      { name: "Karedok Spesial", price: "Rp 25.000", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&auto=format&fit=crop" },
      { name: "Lotek Garut", price: "Rp 20.000", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&auto=format&fit=crop" },
      { name: "Tumis Sayuran", price: "Rp 18.000", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&auto=format&fit=crop" },
    ],
    description: "Sentra Kuliner Mawar adalah usaha kuliner autentik yang mengangkat cita rasa masakan sunda tradisional khas Kabupaten Garut. Didirikan sejak 2015, kami berkomitmen menggunakan bahan-bahan lokal berkualitas tinggi dari petani sekitar.",
    revenue: "Rp 45 Juta / Bulan",
    capacity: "200 Porsi / Hari",
    exportTarget: "Tidak Ada",
    legalitas: [
      { name: "PIRT", number: "2153209033005-22", issued: "2022" },
      { name: "Halal MUI", number: "ID00000000000010000", issued: "2023" },
    ],
    coords: { lat: -7.2168, lng: 107.9026 }
  },
  {
    id: 2,
    name: "Kerajinan Kulit Sukaregang",
    owner: "Bapak Asep Sulaeman",
    sector: "Kerajinan",
    kbli: "15111",
    kbliLabel: "Industri Kulit dan Barang dari Kulit",
    location: "Kec. Garut Kota",
    address: "Jl. Sukaregang No. 45, Garut Kota, Kab. Garut, Jawa Barat 44111",
    employees: 45,
    founded: 2000,
    phone: "+62 813-9876-5432",
    email: "kulit.sukaregang@gmail.com",
    image: "https://images.unsplash.com/photo-1473042904451-00171c69419d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    tags: ["Ekspor", "SNI"],
    products: [
      { name: "Jaket Kulit Domba", price: "Rp 850.000", image: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=400&auto=format&fit=crop" },
      { name: "Tas Kulit Wanita", price: "Rp 450.000", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&auto=format&fit=crop" },
      { name: "Dompet Kulit", price: "Rp 120.000", image: "https://images.unsplash.com/photo-1606503153255-59d5e417b9e9?w=400&auto=format&fit=crop" },
    ],
    description: "Kerajinan Kulit Sukaregang adalah sentra industri kulit terkemuka di Kabupaten Garut yang telah diwariskan dari generasi ke generasi. Produk kami telah diekspor ke berbagai negara di Asia Tenggara dan Eropa.",
    revenue: "Rp 280 Juta / Bulan",
    capacity: "500 Unit / Bulan",
    exportTarget: "Malaysia, Singapura, Jerman",
    legalitas: [
      { name: "SNI", number: "SNI ISO 9001:2015", issued: "2021" },
      { name: "Sertifikat Ekspor", number: "EXP-2023-1234", issued: "2023" },
    ],
    coords: { lat: -7.2178, lng: 107.9050 }
  },
  {
    id: 3,
    name: "Batik Tulis Garutan",
    owner: "Koperasi Batik Garutan",
    sector: "Tekstil",
    kbli: "13134",
    kbliLabel: "Industri Batik",
    location: "Kec. Tarogong Kidul",
    address: "Jl. Patingtrang No. 3, Tarogong Kidul, Kab. Garut",
    employees: 25,
    founded: 1998,
    phone: "+62 822-1111-2222",
    email: "batikgarutan@koperasi.co.id",
    image: "https://images.unsplash.com/photo-1606722590583-6951b5ea92da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    tags: ["Warisan Budaya", "Koperasi"],
    products: [
      { name: "Kain Batik Tulis Motif Lereng", price: "Rp 350.000", image: "https://images.unsplash.com/photo-1584306670957-acf935f5033c?w=400&auto=format&fit=crop" },
      { name: "Kemeja Batik Garutan", price: "Rp 180.000", image: "https://images.unsplash.com/photo-1529720317453-c8da503f2051?w=400&auto=format&fit=crop" },
    ],
    description: "Batik Tulis Garutan merupakan warisan budaya leluhur Garut yang memiliki kekhasan motif dan corak yang berbeda dari batik daerah lain. Koperasi ini menaungi para pengrajin batik tulis tradisional untuk menjaga keberlangsungan warisan budaya.",
    revenue: "Rp 85 Juta / Bulan",
    capacity: "300 Lembar / Bulan",
    exportTarget: "Tidak Ada",
    legalitas: [
      { name: "Sertifikat Warisan Budaya", number: "WB-KR-2019-0055", issued: "2019" },
    ],
    coords: { lat: -7.2300, lng: 107.8980 }
  },
  {
    id: 4,
    name: "Kopi Garut Asli",
    owner: "Kang Yayan Supriyatna",
    sector: "Minuman",
    kbli: "10761",
    kbliLabel: "Industri Pengolahan Kopi",
    location: "Kec. Cikajang",
    address: "Jl. Cikajang No. 88, Cikajang, Kab. Garut",
    employees: 8,
    founded: 2019,
    phone: "+62 895-3344-5566",
    email: "kopigaru.asli@gmail.com",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    tags: ["Organik", "PIRT"],
    products: [
      { name: "Kopi Arabika Papandayan", price: "Rp 120.000 / 250gr", image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&auto=format&fit=crop" },
      { name: "Kopi Robusta Garut", price: "Rp 75.000 / 250gr", image: "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=400&auto=format&fit=crop" },
    ],
    description: "Kopi Garut Asli menghadirkan kopi single-origin dari lereng Gunung Papandayan dengan ketinggian di atas 1.400 mdpl. Proses pengolahan natural dan honey kami menghasilkan profil rasa yang unik dengan aroma bunga dan fruity yang khas.",
    revenue: "Rp 22 Juta / Bulan",
    capacity: "100 Kg / Bulan",
    exportTarget: "Tidak Ada",
    legalitas: [
      { name: "PIRT", number: "2153209021001-22", issued: "2022" },
      { name: "Sertifikasi Organik", number: "ORG-2022-5678", issued: "2022" },
    ],
    coords: { lat: -7.3700, lng: 107.8200 }
  },
  {
    id: 5,
    name: "Akar Wangi Jaya",
    owner: "Bapak Deni Saepudin",
    sector: "Kerajinan",
    kbli: "16293",
    kbliLabel: "Industri Barang dari Anyaman",
    location: "Kec. Samarang",
    address: "Desa Samarang, Kec. Samarang, Kab. Garut",
    employees: 15,
    founded: 2010,
    phone: "+62 856-7788-9900",
    email: "akarwangijaya@gmail.com",
    image: "",
    tags: ["Ramah Lingkungan"],
    products: [
      { name: "Tikar Akar Wangi", price: "Rp 250.000", image: "https://images.unsplash.com/photo-1616423641405-b016db6b3dcc?w=400&auto=format&fit=crop" },
      { name: "Hiasan Dinding", price: "Rp 180.000", image: "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=400&auto=format&fit=crop" },
    ],
    description: "Akar Wangi Jaya memproduksi kerajinan berbahan baku akar wangi (vetiver) — tumbuhan endemik Garut yang memiliki aroma khas dan nilai ekonomi tinggi. Setiap produk kami dibuat dengan tangan oleh pengrajin lokal terampil.",
    revenue: "Rp 18 Juta / Bulan",
    capacity: "80 Pcs / Bulan",
    exportTarget: "Tidak Ada",
    legalitas: [
      { name: "Sertifikat Ramah Lingkungan", number: "ECO-2021-1122", issued: "2021" },
    ],
    coords: { lat: -7.2800, lng: 107.8500 }
  },
  {
    id: 6,
    name: "Dodol Garut Picnic",
    owner: "PT Picnic Garut",
    sector: "Makanan & Minuman",
    kbli: "10793",
    kbliLabel: "Industri Makanan dari Gula",
    location: "Kec. Tarogong Kidul",
    address: "Jl. Pasundan No. 125, Garut Kota, Kab. Garut",
    employees: 120,
    founded: 1950,
    phone: "+62 262-123456",
    email: "info@picnic-garut.co.id",
    image: "https://images.unsplash.com/photo-1582293041079-7814c2f12063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    tags: ["Halal", "BPOM", "Legenda"],
    products: [
      { name: "Dodol Original", price: "Rp 35.000 / Boks", image: "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=400&auto=format&fit=crop" },
      { name: "Dodol Stroberi", price: "Rp 40.000 / Boks", image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400&auto=format&fit=crop" },
      { name: "Wajit Garut", price: "Rp 30.000 / Boks", image: "https://images.unsplash.com/photo-1564093497595-593b96d80180?w=400&auto=format&fit=crop" },
    ],
    description: "Dodol Garut Picnic adalah ikon oleh-oleh legendaris Kabupaten Garut yang telah berdiri sejak tahun 1950. Selama lebih dari 7 dekade, kami menjaga kualitas dan cita rasa autentik dodol Garut menggunakan resep tradisional yang diwarisi turun-temurun.",
    revenue: "Rp 1,2 Miliar / Bulan",
    capacity: "10.000 Boks / Bulan",
    exportTarget: "Kalimantan, Sulawesi, Papua",
    legalitas: [
      { name: "BPOM", number: "MD 812210001015", issued: "2023" },
      { name: "Halal MUI", number: "ID00000012345600001", issued: "2023" },
      { name: "PIRT", number: "2153209011006-22", issued: "2022" },
    ],
    coords: { lat: -7.2120, lng: 107.8990 }
  },
  {
    id: 7,
    name: "Pandai Besi Cibatu",
    owner: "Pak Ujang Hermawan",
    sector: "Logam",
    kbli: "25931",
    kbliLabel: "Industri Alat Potong, Alat Pertanian Tangan",
    location: "Kec. Cisaat",
    address: "Kp. Cibatu, Kec. Cisaat, Kab. Garut",
    employees: 35,
    founded: 2005,
    phone: "+62 877-5566-7788",
    email: "cibatubesi@gmail.com",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    tags: ["SNI"],
    products: [
      { name: "Golok Garut", price: "Rp 150.000", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop" },
      { name: "Cangkul Pertanian", price: "Rp 85.000", image: "https://images.unsplash.com/photo-1599598425947-5202edd56fde?w=400&auto=format&fit=crop" },
    ],
    description: "Pandai Besi Cibatu adalah industri pembuatan alat pertanian dan alat potong tradisional khas Garut. Dengan keahlian tempa besi yang diwariskan selama generasi, kami memproduksi golok dan cangkul berkualitas tinggi yang dikenal kuat dan tahan lama.",
    revenue: "Rp 55 Juta / Bulan",
    capacity: "300 Unit / Bulan",
    exportTarget: "Tidak Ada",
    legalitas: [
      { name: "SNI", number: "SNI 0178:2020", issued: "2020" },
    ],
    coords: { lat: -7.2650, lng: 107.8800 }
  },
  {
    id: 8,
    name: "Jaket Kulit Astiga",
    owner: "Bapak Rizal Mustofa",
    sector: "Kulit",
    kbli: "14111",
    kbliLabel: "Industri Pakaian Jadi dari Kulit",
    location: "Kec. Garut Kota",
    address: "Jl. Astiga No. 17, Garut Kota, Kab. Garut",
    employees: 55,
    founded: 2008,
    phone: "+62 821-8899-0011",
    email: "jaketkulit.astiga@gmail.com",
    image: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    tags: ["Ekspor", "Halal"],
    products: [
      { name: "Jaket Kulit Pria Classic", price: "Rp 1.200.000", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&auto=format&fit=crop" },
      { name: "Jaket Kulit Wanita", price: "Rp 950.000", image: "https://images.unsplash.com/photo-1548536928-d3eb0ead4d63?w=400&auto=format&fit=crop" },
      { name: "Vest Kulit Custom", price: "Rp 750.000", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&auto=format&fit=crop" },
    ],
    description: "Jaket Kulit Astiga adalah brand premium dari Garut yang menggunakan bahan kulit domba Garut pilihan. Dengan teknik jahit tangan berkualitas tinggi, produk kami telah mendapat kepercayaan dari pelanggan di dalam dan luar negeri.",
    revenue: "Rp 320 Juta / Bulan",
    capacity: "400 Unit / Bulan",
    exportTarget: "Belanda, Jepang, Australia",
    legalitas: [
      { name: "Halal MUI", number: "ID00000099887700001", issued: "2022" },
      { name: "Sertifikat Ekspor", number: "EXP-2022-5678", issued: "2022" },
    ],
    coords: { lat: -7.2190, lng: 107.9060 }
  }
];

function getCertColor(tag: string) {
  switch (tag.toLowerCase()) {
    case 'halal': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30';
    case 'pirt': return 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30';
    case 'bpom': return 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30';
    case 'sni': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30';
    case 'ekspor': return 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30';
    case 'legenda': return 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300 border border-orange-200 dark:border-orange-500/30';
    default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700';
  }
}

function getSkala(employees: number) {
  if (employees < 20) return { label: 'Mikro', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/40' };
  if (employees < 100) return { label: 'Kecil', color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800/40' };
  return { label: 'Menengah', color: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800/40' };
}

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

export function DetailIKM() {
  const { id } = useParams<{ id: string }>();
  const ikm = ALL_IKM.find(i => i.id === Number(id));
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);

  if (!ikm) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <Factory className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">IKM Tidak Ditemukan</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">Data IKM dengan ID tersebut tidak tersedia di direktori kami.</p>
        <Link to="/direktori-ikm" className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Direktori
        </Link>
      </div>
    );
  }

  const skala = getSkala(ikm.employees);

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* ── Hero Banner ─────────────────────────────── */}
      <div className="relative h-80 md:h-[420px] overflow-hidden">
        {ikm.image ? (
          <img src={ikm.image} alt={ikm.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
            <Factory className="w-24 h-24 text-slate-500 opacity-30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent" />

        {/* Breadcrumb */}
        <div className="absolute top-0 left-0 right-0 pt-28 pb-4 px-4 lg:px-8 z-10">
          <div className="container mx-auto">
            <div className="inline-flex items-center gap-2 text-sm text-white/80 bg-slate-900/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <Link to="/" className="hover:text-white transition-colors">Beranda</Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              <Link to="/direktori-ikm" className="hover:text-white transition-colors">Direktori IKM</Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              <span className="text-white font-medium truncate max-w-[200px] sm:max-w-none">{ikm.name}</span>
            </div>
          </div>
        </div>

        {/* Hero Info */}
        <div className="absolute bottom-0 left-0 right-0 px-4 lg:px-8 pb-8">
          <div className="container mx-auto">
            <div className="flex flex-wrap items-end gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/30">
                    {ikm.sector}
                  </span>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-emerald-500/90 text-white border border-emerald-400/50`}>
                    <BadgeCheck className="w-3.5 h-3.5" /> Terverifikasi Dinas
                  </span>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full ${skala.bg} ${skala.color}`}>
                    {skala.label}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-1 line-clamp-2">{ikm.name}</h1>
                <p className="text-white/70 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {ikm.address}
                </p>
              </div>
              <button className="shrink-0 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md text-white text-sm rounded-full border border-white/20 hover:bg-white/20 transition-colors">
                <Share2 className="w-4 h-4" />
                Bagikan
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────── */}
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── LEFT COLUMN ─────── */}
          <div className="lg:col-span-2 space-y-8">

            {/* Statistik Cepat */}
            <motion.div variants={containerVariants} initial="hidden" animate="show">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: <Users className="w-5 h-5 text-blue-500" />, label: "Tenaga Kerja", value: `${ikm.employees} Orang`, bg: "bg-blue-50 dark:bg-blue-900/10" },
                  { icon: <Briefcase className="w-5 h-5 text-emerald-500" />, label: "Fokus Komoditas", value: ikm.sector, bg: "bg-emerald-50 dark:bg-emerald-900/10" },
                  { icon: <Package className="w-5 h-5 text-violet-500" />, label: "Kapasitas", value: ikm.capacity, bg: "bg-violet-50 dark:bg-violet-900/10" },
                  { icon: <Calendar className="w-5 h-5 text-orange-500" />, label: "Tahun Berdiri", value: String(ikm.founded), bg: "bg-orange-50 dark:bg-orange-900/10" },
                ].map((stat, i) => (
                  <div key={i} className={`${stat.bg} border border-slate-200 dark:border-slate-800 rounded-2xl p-4`}>
                    <div className="mb-2">{stat.icon}</div>
                    <div className="font-bold text-slate-900 dark:text-white text-sm leading-tight">{stat.value}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tentang IKM */}
            <motion.div variants={containerVariants} initial="hidden" animate="show" transition={{ delay: 0.1 }}>
              <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Factory className="w-5 h-5 text-blue-500" />
                  Tentang Usaha
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{ikm.description}</p>

                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-1">Kode KBLI</div>
                    <div className="font-semibold text-slate-800 dark:text-slate-200">{ikm.kbli} — {ikm.kbliLabel}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-1">Cakupan Pasar</div>
                    <div className="font-semibold text-slate-800 dark:text-slate-200">{ikm.exportTarget === "Tidak Ada" ? "Lokal (Garut)" : ikm.exportTarget}</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Produk Unggulan */}
            <motion.div variants={containerVariants} initial="hidden" animate="show" transition={{ delay: 0.2 }}>
              <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
                  <Package className="w-5 h-5 text-violet-500" />
                  Produk Unggulan
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {ikm.products.map((prod, i) => (
                    <div
                      key={i}
                      className="group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-blue-400/50 dark:hover:border-blue-500/30 transition-all hover:-translate-y-1 shadow-sm hover:shadow-md cursor-pointer"
                      onClick={() => setSelectedProduct(prod)}
                    >
                      <div className="h-40 overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-3">
                        <div className="font-medium text-slate-900 dark:text-white text-sm line-clamp-1">{prod.name}</div>
                        <div className="text-blue-600 dark:text-blue-400 text-sm font-bold mt-0.5">{prod.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Legalitas & Sertifikasi */}
            <motion.div variants={containerVariants} initial="hidden" animate="show" transition={{ delay: 0.3 }}>
              <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  Legalitas & Sertifikasi
                </h2>
                <div className="space-y-3">
                  {ikm.legalitas.map((leg, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center shrink-0">
                          <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white text-sm">{leg.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">{leg.number}</div>
                        </div>
                      </div>
                      <div className="text-xs px-2.5 py-1 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 rounded-full font-medium">
                        {leg.issued}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN ─────── */}
          <div className="space-y-6">

            {/* Pemilik */}
            <motion.div variants={containerVariants} initial="hidden" animate="show" transition={{ delay: 0.1 }}>
              <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Profil Pemilik</h2>
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(ikm.owner)}&background=0D8ABC&color=fff&size=80&font-size=0.35`}
                    alt={ikm.owner}
                    className="w-16 h-16 rounded-full border-2 border-slate-200 dark:border-slate-700 shadow-sm"
                  />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{ikm.owner}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Pemilik / Pengelola</div>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href={`https://wa.me/${ikm.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm shadow-emerald-500/20"
                  >
                    <Phone className="w-4 h-4" />
                    Hubungi via WhatsApp
                  </a>
                  <a href={`mailto:${ikm.email}`} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="truncate">{ikm.email}</span>
                  </a>
                  <div className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span className="leading-relaxed">{ikm.address}</span>
                  </div>
                </div>
              </div>
            </motion.div>



            {/* CTA ke Admin */}
            <motion.div variants={containerVariants} initial="hidden" animate="show" transition={{ delay: 0.3 }}>
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-900/30">
                <Globe className="w-6 h-6 mb-3 opacity-80" />
                <h3 className="font-bold text-lg mb-1">Platform WARGI IKM</h3>
                <p className="text-sm text-blue-100 mb-4 leading-relaxed">Data ini dikelola oleh Dinas Perindustrian dan Perdagangan Kabupaten Garut.</p>
                <Link
                  to="/tentang-kami"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white text-blue-700 text-sm font-semibold rounded-xl hover:bg-blue-50 transition-colors"
                >
                  Pelajari Lebih Lanjut <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>

        </div>


      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              onClick={() => setSelectedProduct(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 z-10"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors z-10 backdrop-blur-sm"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{selectedProduct.name}</h3>
                    <div className="text-blue-600 dark:text-blue-400 font-bold mt-1 text-lg">{selectedProduct.price}</div>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  {selectedProduct.desc || `Produk unggulan berkualitas persembahan dari ${ikm.name}. Diproduksi dengan standar kualitas tinggi untuk menjamin kepuasan pelanggan.`}
                </p>

                <a
                  href={`https://wa.me/${ikm.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Halo ${ikm.owner}, saya melihat produk ${selectedProduct.name} di Direktori WARGI IKM Garut. Apakah saya bisa memesan / bertanya lebih lanjut?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors shadow-sm shadow-emerald-500/20"
                >
                  <Phone className="w-4 h-4" />
                  Pesan via WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
