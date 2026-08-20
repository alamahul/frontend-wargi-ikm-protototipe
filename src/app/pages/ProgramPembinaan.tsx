import { Link } from "react-router";
import { Button } from "../components/ui/button";
import {
  CalendarDays, Rocket, Package, Globe, Award,
  DollarSign, ChevronRight, MapPin, Clock, ArrowRight,
  Users, Tag, Sparkles
} from "lucide-react";

export function ProgramPembinaan() {
  const programs = [
    {
      icon: Globe,
      title: "Pelatihan Digital Marketing",
      description: "Pelatihan strategi pemasaran digital, pengelolaan media sosial, dan optimasi marketplace untuk IKM.",
      status: "Pendaftaran Dibuka",
      statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      date: "September 2026",
      quota: "Sisa 15 Kuota",
      criteria: "Semua Kategori",
    },
    {
      icon: Package,
      title: "Workshop Kemasan Produk",
      description: "Workshop desain kemasan modern yang menarik konsumen dan memenuhi standar regulasi.",
      status: "Segera Dibuka",
      statusColor: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
      date: "Oktober 2026",
      quota: "Kuota: 50 IKM",
      criteria: "Makanan/Minuman",
    },
    {
      icon: Award,
      title: "Sertifikasi Halal MUI",
      description: "Fasilitasi pengurusan sertifikasi halal secara gratis bagi IKM makanan dan minuman.",
      status: "Pendaftaran Dibuka",
      statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      date: "Agustus 2026",
      quota: "Sisa 8 Kuota",
      criteria: "Khusus Makanan",
    },
    {
      icon: DollarSign,
      title: "Akses Pembiayaan UMKM",
      description: "Bimbingan penyusunan proposal dan penghubung ke lembaga keuangan untuk modal usaha.",
      status: "Berjalan",
      statusColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      date: "Berkelanjutan",
      quota: "Tidak Terbatas",
      criteria: "Semua Kategori",
    },
    {
      icon: Rocket,
      title: "Inkubasi Bisnis IKM",
      description: "Program inkubasi 3 bulan untuk IKM terpilih: mentoring, ruang kerja, dan akses investor.",
      status: "Selesai/Ditutup",
      statusColor: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
      date: "November 2026",
      quota: "Penuh",
      criteria: "IKM Terpilih",
    },
    {
      icon: Award,
      title: "Expo IKM Garut",
      description: "Pameran produk IKM Garut tahunan yang dihadiri pembeli dari seluruh Indonesia.",
      status: "Persiapan",
      statusColor: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
      date: "Desember 2026",
      quota: "Sisa 20 Kuota",
      criteria: "Produk Unggulan",
    },
  ];

  const agenda = [
    { date: "20 Agustus 2026", title: "Sosialisasi Program Sertifikasi Halal", location: "Aula Disperindag Garut", time: "09:00 WIB", isFull: false },
    { date: "5 September 2026", title: "Pelatihan Dasar Digital Marketing", location: "Hotel Santika Garut", time: "08:30 WIB", isFull: true },
    { date: "12 September 2026", title: "Workshop Fotografi Produk", location: "Co-Working Space WARGI", time: "13:00 WIB", isFull: false },
    { date: "28 Oktober 2026", title: "Workshop Desain Kemasan Modern", location: "Aula Disperindag Garut", time: "09:00 WIB", isFull: false },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-[30%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-orange-500/10 blur-3xl"></div>
          <div className="absolute -bottom-[20%] -right-[10%] w-[40vw] h-[40vw] rounded-full bg-teal-500/10 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block glass px-4 py-2 rounded-full">
                <span className="text-sm text-orange-500 font-medium flex items-center gap-2">
                  <CalendarDays className="w-4 h-4" />
                  Program & Agenda Pembinaan
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                Program Pembinaan untuk <br />
                <span className="text-orange-500">IKM Garut Naik Kelas</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Ikuti berbagai program pelatihan, workshop, dan agenda pembinaan yang dirancang khusus untuk meningkatkan daya saing IKM Kabupaten Garut.
              </p>
            </div>

            {/* SVG Illustration - Workshop / Training */}
            <div className="flex items-center justify-center">
              <svg viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-md drop-shadow-xl">
                {/* Gear Background */}
                <circle cx="200" cy="140" r="80" fill="#1e3a5f" opacity="0.1"/>
                {/* Big Gear */}
                <circle cx="200" cy="140" r="50" fill="none" stroke="#14b8a6" strokeWidth="3" opacity="0.4"/>
                <circle cx="200" cy="140" r="20" fill="none" stroke="#14b8a6" strokeWidth="2"/>
                <circle cx="200" cy="140" r="6" fill="#14b8a6"/>
                {/* Gear teeth */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                  const rad = (angle * Math.PI) / 180;
                  const x1 = 200 + 47 * Math.cos(rad);
                  const y1 = 140 + 47 * Math.sin(rad);
                  const x2 = 200 + 58 * Math.cos(rad);
                  const y2 = 140 + 58 * Math.sin(rad);
                  return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#14b8a6" strokeWidth="6" strokeLinecap="round" opacity="0.4"/>;
                })}

                {/* Small Gear */}
                <circle cx="280" cy="90" r="25" fill="none" stroke="#f97316" strokeWidth="2" opacity="0.5"/>
                <circle cx="280" cy="90" r="10" fill="none" stroke="#f97316" strokeWidth="1.5"/>
                <circle cx="280" cy="90" r="3" fill="#f97316"/>
                {[0, 60, 120, 180, 240, 300].map((angle) => {
                  const rad = (angle * Math.PI) / 180;
                  const x1 = 280 + 23 * Math.cos(rad);
                  const y1 = 90 + 23 * Math.sin(rad);
                  const x2 = 280 + 30 * Math.cos(rad);
                  const y2 = 90 + 30 * Math.sin(rad);
                  return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f97316" strokeWidth="4" strokeLinecap="round" opacity="0.5"/>;
                })}

                {/* Growth Plant */}
                <path d="M90 270 C90 230 100 210 110 190" fill="none" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="110" cy="185" r="12" fill="#14b8a6" opacity="0.2"/>
                <circle cx="85" cy="220" r="10" fill="#14b8a6" opacity="0.15"/>
                <circle cx="100" cy="200" r="8" fill="#14b8a6" opacity="0.2"/>
                {/* Leaves */}
                <ellipse cx="105" cy="195" rx="15" ry="8" fill="#14b8a6" opacity="0.25" transform="rotate(-30 105 195)"/>
                <ellipse cx="95" cy="215" rx="12" ry="7" fill="#14b8a6" opacity="0.2" transform="rotate(20 95 215)"/>

                {/* Award/Certificate */}
                <rect x="280" y="200" width="80" height="60" rx="8" fill="#1e3a5f" stroke="#f97316" strokeWidth="2"/>
                <circle cx="320" cy="220" r="12" fill="#f97316" opacity="0.3"/>
                <polygon points="320,210 323,218 332,218 325,224 327,232 320,228 313,232 315,224 308,218 317,218" fill="#f97316" opacity="0.6"/>
                <line x1="295" y1="248" x2="345" y2="248" stroke="#f97316" strokeWidth="1.5" opacity="0.3"/>

                {/* People silhouettes */}
                <circle cx="150" cy="250" r="12" fill="#14b8a6" opacity="0.3"/>
                <path d="M138 275 C138 268 162 268 162 275" fill="#14b8a6" opacity="0.2"/>
                <circle cx="200" cy="245" r="14" fill="#f97316" opacity="0.3"/>
                <path d="M186 275 C186 266 214 266 214 275" fill="#f97316" opacity="0.2"/>
                <circle cx="250" cy="250" r="12" fill="#14b8a6" opacity="0.3"/>
                <path d="M238 275 C238 268 262 268 262 275" fill="#14b8a6" opacity="0.2"/>

                {/* Ground */}
                <line x1="50" y1="280" x2="360" y2="280" stroke="#14b8a6" strokeWidth="1" opacity="0.2"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Program List */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/30">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Program Pembinaan Aktif</h2>
            <p className="text-muted-foreground">Pilih program yang sesuai dengan kebutuhan pengembangan usaha Anda.</p>
          </div>

          {/* AI Smart Banner */}
          <div className="max-w-4xl mx-auto mb-12 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-center gap-4 shadow-sm">
            <div className="w-12 h-12 shrink-0 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Rekomendasi Cerdas</h4>
              <p className="text-sm text-blue-800/80 dark:text-blue-200/80">
                Login ke portal IKM Anda untuk mendapatkan rekomendasi program yang paling cocok dengan rapor potensi usaha Anda (didukung oleh AI WARGI).
              </p>
            </div>
            <Link to="/sign-in" className="shrink-0 mt-2 md:mt-0 w-full md:w-auto">
              <Button variant="default" className="bg-blue-600 hover:bg-blue-700 text-white w-full">
                Login Portal
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((prog, i) => (
              <div key={i} className="glass p-6 rounded-2xl border border-border/30 hover:border-orange-500/30 hover:shadow-lg transition-all duration-300 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg">
                    <prog.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${prog.statusColor}`}>
                    {prog.status}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{prog.title}</h3>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-medium text-slate-600 dark:text-slate-300">
                    <Tag className="w-3 h-3" /> {prog.criteria}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{prog.description}</p>
                
                <div className="flex flex-col gap-3 pt-4 border-t border-border/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <CalendarDays className="w-3.5 h-3.5 text-orange-500" /> {prog.date}
                    </span>
                    <span className="text-xs font-medium flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                       <Users className="w-3.5 h-3.5 text-teal-500" /> {prog.quota}
                    </span>
                  </div>
                  
                  <div className="flex justify-end mt-2">
                    {prog.status === "Pendaftaran Dibuka" ? (
                      <Link to="/sign-up" className="text-xs text-orange-600 font-semibold hover:text-orange-700 flex items-center gap-1">
                        Daftar <ChevronRight className="w-3 h-3" />
                      </Link>
                    ) : (
                      <Link to="/program/detail" className="text-xs text-slate-500 font-medium hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 flex items-center gap-1">
                        Lihat Detail <ChevronRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agenda Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Agenda Mendatang</h2>
            <p className="text-muted-foreground">Jadwal kegiatan pembinaan yang akan datang. Pastikan Anda tidak ketinggalan.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {agenda.map((item, i) => (
              <div key={i} className={`glass p-5 rounded-2xl border border-border/30 hover:border-teal-500/30 transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center ${item.isFull ? 'opacity-70 grayscale-[0.2]' : ''}`}>
                <div className="shrink-0 w-20 text-center">
                  <div className="text-xs text-teal-600 dark:text-teal-400 font-bold uppercase">{item.date.split(" ")[1]}</div>
                  <div className="text-3xl font-bold text-foreground">{item.date.split(" ")[0]}</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{item.title}</h4>
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.time}</span>
                  </div>
                </div>
                
                {item.isFull ? (
                  <Button size="sm" variant="outline" className="text-xs shrink-0 bg-slate-100 text-slate-500 cursor-not-allowed border-slate-200" disabled>
                    Penuh/Closed
                  </Button>
                ) : (
                  <Link to="/sign-up">
                    <Button size="sm" variant="outline" className="text-xs shrink-0 hover:bg-teal-50 hover:text-teal-600 hover:border-teal-200">
                      Daftar
                    </Button>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-amber-500 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -bottom-[50%] -left-[20%] w-[70vw] h-[70vw] rounded-full bg-white/5 blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Jangan Lewatkan Kesempatan Ini!</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Segera daftarkan IKM Anda untuk mengikuti program pembinaan terbaru dari Disperindag Garut.
          </p>
          <Link to="/sign-up">
            <Button size="lg" className="px-8 bg-white text-orange-600 hover:bg-white/90 shadow-xl font-semibold h-14">
              Daftar Program Sekarang
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
