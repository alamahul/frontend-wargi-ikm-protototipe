import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Home, Search } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-20">
      <div className="max-w-md text-center space-y-6">
        {/* SVG Illustration - Not Found */}
        <svg viewBox="0 0 300 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-64 mx-auto mb-4">
          {/* Person */}
          <circle cx="150" cy="80" r="25" fill="none" stroke="#14b8a6" strokeWidth="2"/>
          <circle cx="150" cy="73" r="10" fill="#14b8a6" opacity="0.3"/>
          <path d="M125 125 C125 108 175 108 175 125" fill="#14b8a6" opacity="0.2" stroke="#14b8a6" strokeWidth="1.5"/>
          
          {/* Magnifying Glass */}
          <circle cx="200" cy="100" r="22" fill="none" stroke="#f97316" strokeWidth="3"/>
          <line x1="216" y1="116" x2="235" y2="135" stroke="#f97316" strokeWidth="4" strokeLinecap="round"/>
          {/* Question mark inside */}
          <text x="200" y="108" textAnchor="middle" fill="#f97316" fontSize="22" fontWeight="bold" opacity="0.6">?</text>
          
          {/* Empty Folder */}
          <rect x="60" y="110" width="55" height="40" rx="4" fill="#1e3a5f" stroke="#14b8a6" strokeWidth="1.5"/>
          <rect x="65" y="105" width="30" height="10" rx="3" fill="#1e3a5f" stroke="#14b8a6" strokeWidth="1.5"/>
          {/* Empty lines inside folder */}
          <line x1="72" y1="125" x2="103" y2="125" stroke="#14b8a6" strokeWidth="1" opacity="0.3"/>
          <line x1="72" y1="133" x2="95" y2="133" stroke="#14b8a6" strokeWidth="1" opacity="0.2"/>
          <line x1="72" y1="141" x2="88" y2="141" stroke="#14b8a6" strokeWidth="1" opacity="0.15"/>
          
          {/* Scattered dots (representing missing content) */}
          <circle cx="50" cy="170" r="3" fill="#14b8a6" opacity="0.15"/>
          <circle cx="120" cy="180" r="2" fill="#f97316" opacity="0.15"/>
          <circle cx="220" cy="165" r="3" fill="#14b8a6" opacity="0.12"/>
          <circle cx="250" cy="180" r="2" fill="#f97316" opacity="0.12"/>
          <circle cx="80" cy="190" r="2" fill="#14b8a6" opacity="0.1"/>
          <circle cx="180" cy="185" r="3" fill="#f97316" opacity="0.1"/>
          
          {/* Ground */}
          <line x1="30" y1="200" x2="270" y2="200" stroke="#14b8a6" strokeWidth="1" opacity="0.2"/>
        </svg>

        {/* 404 Text */}
        <div>
          <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500 mb-2">
            404
          </div>
          <h1 className="text-2xl font-bold mb-2">Halaman Tidak Ditemukan</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Maaf, halaman yang Anda cari tidak ada atau sudah dipindahkan. Silakan kembali ke halaman utama.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link to="/">
            <Button className="px-6 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white shadow-lg shadow-teal-500/20">
              <Home className="w-4 h-4 mr-2" />
              Kembali ke Beranda
            </Button>
          </Link>
          <Link to="/direktori-ikm">
            <Button variant="outline" className="px-6 border-border/50">
              <Search className="w-4 h-4 mr-2" />
              Cari di Direktori
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
