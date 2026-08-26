// Navbar.jsx
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu, Sun, Moon, ChevronDown, BarChart3 } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger scroll check on route change to ensure correct initial state
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const navItems = [
    { label: "Beranda", href: "/" },
    {
      label: "Industri IKM",
      dropdown: [
        { label: "Direktori IKM", href: "/direktori-ikm" },
        { label: "KBLI", href: "https://oss.go.id/id/kbli", isExternal: true },
        { label: "Potensi Industri Garut", href: "/potensi-industri" }
      ]
    },
    {
      label: "Pembinaan & Fasilitasi",
      dropdown: [
        { label: "Pendampingan IKM", href: "/pendampingan-ikm" },
        { label: "Program dan Agenda Pembinaan", href: "/program-pembinaan" }
      ]
    },
    { label: "Tentang Kami", href: "/tentang-kami" },
    { label: "Kontak", href: "/kontak" }
  ];

  const renderDesktopMenuItem = (item) => {
    const isActive = location.pathname === item.href;

    // Teks standar menggunakan warna tema utama
    const textStyle = isActive ? "text-primary font-bold" : "text-foreground hover:text-primary";
    const underlineColor = "bg-primary";

    if (item.dropdown) {
      return (
        <div key={item.label} className="relative group">
          <button className={`flex items-center gap-1 transition-colors py-2 ${textStyle}`}>
            {item.label}
            <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${underlineColor}`}></span>
          </button>
          <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
            <div className="glass bg-background/95 backdrop-blur-xl border border-border/50 rounded-xl shadow-lg p-2 min-w-[240px] flex flex-col gap-1">
              {item.dropdown.map((dropItem) => {
                if (dropItem.isExternal) {
                  return (
                    <a
                      key={dropItem.label}
                      href={dropItem.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 hover:bg-secondary rounded-lg transition-colors text-sm text-foreground"
                    >
                      {dropItem.label}
                    </a>
                  );
                }
                return (
                  <Link
                    key={dropItem.label}
                    to={dropItem.href}
                    className={`px-4 py-2.5 hover:bg-secondary rounded-lg transition-colors text-sm ${location.pathname === dropItem.href ? "bg-secondary/80 text-primary font-medium" : "text-foreground"}`}
                  >
                    {dropItem.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    return (
      <Link
        key={item.label}
        to={item.href}
        className={`transition-colors relative group py-2 ${textStyle}`}
      >
        {item.label}
        <span className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"} ${underlineColor}`}></span>
      </Link>
    );
  };

  const renderMobileMenuItem = (item) => {
    if (item.dropdown) {
      return (
        <div key={item.label} className="flex flex-col gap-1 py-2">
          <div className="px-4 py-1 font-medium text-foreground/80">{item.label}</div>
          <div className="flex flex-col gap-1 pl-4 border-l-2 border-border/50 ml-4">
            {item.dropdown.map((dropItem) => {
              if (dropItem.isExternal) {
                return (
                  <a
                    key={dropItem.label}
                    href={dropItem.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-4 hover:bg-secondary/50 rounded-lg transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    {dropItem.label}
                  </a>
                );
              }
              return (
                <Link
                  key={dropItem.label}
                  to={dropItem.href}
                  className={`py-2 px-4 hover:bg-secondary/50 rounded-lg transition-colors text-sm ${location.pathname === dropItem.href ? "text-primary font-medium bg-primary/5" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  {dropItem.label}
                </Link>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <Link
        key={item.label}
        to={item.href}
        className={`py-3 px-4 hover:bg-secondary/50 rounded-lg transition-colors ${location.pathname === item.href ? "text-primary font-medium bg-primary/5" : ""}`}
        onClick={() => setIsOpen(false)}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <header
      className={`py-4 fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-white/75 dark:bg-slate-900/75 backdrop-blur-md border-b border-transparent"
        }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full flex items-center justify-center relative overflow-hidden">
            <img src="/lambang-garut.webp" alt="Logo Garut" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-lg leading-tight transition-colors text-foreground">
              WARGI IKM
            </span>
            <span className="text-[10px] uppercase font-semibold tracking-wider transition-colors text-muted-foreground">
              Garut Industri
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 lg:gap-8 text-sm">
          {navItems.map(renderDesktopMenuItem)}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleDarkMode}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-colors text-foreground hover:bg-secondary"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <div className="flex items-center gap-2">
            {/* Dropdown Login untuk Desktop */}
            <div className="relative group">
              <Button variant="ghost" className="hover:bg-secondary flex items-center gap-1 text-foreground px-4">
                Login
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </Button>
              <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="glass bg-background/95 backdrop-blur-xl border border-border/50 rounded-xl shadow-lg p-2 min-w-[160px] flex flex-col gap-1">
                  <Link to="/sign-in" className="px-4 py-2 hover:bg-secondary rounded-lg transition-colors text-sm text-foreground">
                    Login IKM
                  </Link>
                  <Link to="/login-petugas" className="px-4 py-2 hover:bg-secondary rounded-lg transition-colors text-sm text-foreground">
                    Login Petugas
                  </Link>
                </div>
              </div>
            </div>

            <Link to="/sign-up">
              <Button className="px-6 glass bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:-translate-y-0.5 transition-all border-none">
                Daftar IKM
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={toggleDarkMode}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-colors text-foreground hover:bg-secondary"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary text-foreground">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="glass w-[85vw] sm:w-[350px] border-none p-0">
              <div className="flex flex-col h-full overflow-y-auto bg-background/95">
                <div className="flex items-center justify-between p-6 pb-2">
                  <Link to="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center">
                      <BarChart3 className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold leading-tight text-foreground">WARGI IKM</span>
                    </div>
                  </Link>
                </div>
                <nav className="flex flex-col gap-1 p-4">
                  {navItems.map(renderMobileMenuItem)}
                </nav>
                <div className="mt-auto p-6 flex flex-col gap-3">
                  {/* Menu Login Mobile dipisah agar mudah diklik di HP */}
                  <Link to="/sign-in" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full border-border/50 text-foreground">
                      Login IKM
                    </Button>
                  </Link>
                  <Link to="/login-petugas" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full border-border/50 text-foreground">
                      Login Petugas
                    </Button>
                  </Link>
                  <Link to="/sign-up" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white shadow-md border-none">
                      Daftar IKM
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}