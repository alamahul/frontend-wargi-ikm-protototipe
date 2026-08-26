import { Link } from "react-router";
import { Button } from "../components/ui/button";
import {
  MapPin, Phone, Mail, Clock, Send, Building2
} from "lucide-react";

export function Kontak() {
  const contactInfo = [
    {
      icon: Building2,
      title: "Alamat Kantor",
      value: "Jl. Patriot No. 7, Tarogong Kidul, Kabupaten Garut, Jawa Barat 44151",
      color: "from-teal-500 to-emerald-500",
    },
    {
      icon: Phone,
      title: "Telepon / Fax",
      value: "(0262) 231-XXX",
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: Mail,
      title: "Email",
      value: "disperindag@garutkab.go.id",
      color: "from-orange-500 to-amber-500",
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      value: "Senin – Jumat: 08.00 – 16.00 WIB",
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-[30%] -right-[10%] w-[50vw] h-[50vw] rounded-full bg-teal-500/10 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-block glass px-4 py-2 rounded-full mb-6">
            <span className="text-sm text-teal-500 font-medium flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Hubungi Kami
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Ada Pertanyaan? <br />
            <span className="text-teal-600 dark:text-teal-400">Kami Siap Membantu</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Silakan hubungi Dinas Perindustrian dan Perdagangan Kabupaten Garut melalui informasi di bawah ini, atau kirimkan pesan langsung.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="pb-12">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((info, i) => (
              <div key={i} className="glass p-5 rounded-2xl border border-border/30 hover:border-teal-500/30 transition-all text-center group">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <info.icon className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-sm mb-1">{info.title}</h4>
                <p className="text-xs text-muted-foreground">{info.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Map + Photo */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <div className="glass p-8 rounded-2xl border border-border/30">
              <h3 className="text-xl font-bold mb-2">Kirim Pesan</h3>
              <p className="text-sm text-muted-foreground mb-6">Isi formulir berikut dan tim kami akan segera merespons.</p>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="contact_name" className="text-sm font-medium">Nama Lengkap</label>
                    <input
                      id="contact_name"
                      type="text"
                      placeholder="Nama Anda"
                      className="w-full px-4 py-3 rounded-xl border border-border/60 bg-background focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact_email" className="text-sm font-medium">Email</label>
                    <input
                      id="contact_email"
                      type="email"
                      placeholder="email@contoh.com"
                      className="w-full px-4 py-3 rounded-xl border border-border/60 bg-background focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact_subject" className="text-sm font-medium">Subjek</label>
                  <input
                    id="contact_subject"
                    type="text"
                    placeholder="Perihal pesan Anda"
                    className="w-full px-4 py-3 rounded-xl border border-border/60 bg-background focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact_message" className="text-sm font-medium">Pesan</label>
                  <textarea
                    id="contact_message"
                    rows={5}
                    placeholder="Tulis pesan Anda di sini..."
                    className="w-full px-4 py-3 rounded-xl border border-border/60 bg-background focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all text-sm resize-none"
                  />
                </div>
                <Button className="w-full rounded-xl h-12 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold shadow-lg shadow-teal-500/20">
                  <Send className="w-4 h-4 mr-2" />
                  Kirim Pesan
                </Button>
              </form>
            </div>

            {/* Map + Photo */}
            <div className="flex flex-col gap-6">
              {/* Google Maps Embed */}
              <div className="glass rounded-2xl overflow-hidden border border-border/30 flex-1 min-h-[300px]">
                <iframe
                  title="Lokasi Disperindag Garut"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2084.815512233558!2d107.90180632560329!3d-7.194385551489859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68b0fdb3dd744b%3A0x54ec882fde715fd6!2sDisperindag!5e0!3m2!1sid!2sid!4v1787707663019!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "300px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              {/* Photo of Building */}
              <div className="glass rounded-2xl overflow-hidden border border-border/30 relative group">
                <img
                  src="/images/gedung-disperindag.jfif"
                  alt="Gedung Disperindag Kabupaten Garut"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white text-sm font-medium">Kantor Disperindag Kabupaten Garut</p>
                  <p className="text-white/70 text-xs">Jl. Patriot No. 7, Tarogong Kidul</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
