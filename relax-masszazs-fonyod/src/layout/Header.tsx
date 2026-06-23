import React, { useState, useEffect } from "react";
import { Phone, Menu, X, Sparkles } from "lucide-react";
import { CONTACT_INFO } from "../data";

interface HeaderProps {
  onOpenCallback: () => void;
}

export default function Header({ onOpenCallback }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle header background transition on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FCFAF7]/95 backdrop-blur-md shadow-md border-b border-stone-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, "hero")}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-emerald-800 text-white rounded-full flex items-center justify-center shadow-md group-hover:bg-emerald-750 transition-colors">
            <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300/20" />
          </div>
          <div>
            <h1 className="text-lg font-bold font-serif-display text-emerald-950 tracking-tight leading-none">
              Relax Masszázs
            </h1>
            <p className="text-[10px] font-mono text-amber-700 tracking-wider uppercase font-semibold leading-none mt-1">
              Szalon &amp; Tape · Fonyód
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#szolgaltatasok"
            onClick={(e) => handleNavClick(e, "szolgaltatasok")}
            className="text-stone-600 hover:text-emerald-800 text-sm font-medium tracking-wide transition-colors"
          >
            Szolgáltatások &amp; Árak
          </a>
          <a
            href="#miert-mi"
            onClick={(e) => handleNavClick(e, "miert-mi")}
            className="text-stone-600 hover:text-emerald-800 text-sm font-medium tracking-wide transition-colors"
          >
            Miért válasszon minket?
          </a>
          <a
            href="#velemenyek"
            onClick={(e) => handleNavClick(e, "velemenyek")}
            className="text-stone-600 hover:text-emerald-800 text-sm font-medium tracking-wide transition-colors"
          >
            Vélemények
          </a>
          <a
            href="#kapcsolat"
            onClick={(e) => handleNavClick(e, "kapcsolat")}
            className="text-stone-600 hover:text-emerald-800 text-sm font-medium tracking-wide transition-colors"
          >
            Kapcsolat
          </a>
        </nav>

        {/* Action Button: Dial Directly */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${CONTACT_INFO.phoneDial}`}
            className="flex items-center gap-2 py-2.5 px-5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-sm leading-none transition-all shadow-md shadow-emerald-900/10 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Phone className="w-4 h-4 text-emerald-200 fill-emerald-200/20" />
            <span>{CONTACT_INFO.phoneNumber}</span>
          </a>
        </div>

        {/* Hamburger Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-stone-600 hover:text-emerald-950 bg-stone-100/60 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
          aria-label="Menü megnyitása"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div id="mobile-menu-overlay" className="md:hidden fixed inset-x-0 top-[70px] bg-[#FCFAF7] border-b border-stone-100 shadow-xl z-20 py-6 px-4 space-y-4 animate-fade-in">
          <div className="flex flex-col gap-4">
            <a
              href="#szolgaltatasok"
              onClick={(e) => handleNavClick(e, "szolgaltatasok")}
              className="py-3 px-4 text-stone-700 hover:text-emerald-900 font-semibold text-lg hover:bg-stone-50 rounded-lg transition-colors"
            >
              Szolgáltatások &amp; Árak
            </a>
            <a
              href="#miert-mi"
              onClick={(e) => handleNavClick(e, "miert-mi")}
              className="py-3 px-4 text-stone-700 hover:text-emerald-900 font-semibold text-lg hover:bg-stone-50 rounded-lg transition-colors"
            >
              Miért válasszon minket?
            </a>
            <a
              href="#velemenyek"
              onClick={(e) => handleNavClick(e, "velemenyek")}
              className="py-3 px-4 text-stone-700 hover:text-emerald-900 font-semibold text-lg hover:bg-stone-50 rounded-lg transition-colors"
            >
              Vélemények
            </a>
            <a
              href="#kapcsolat"
              onClick={(e) => handleNavClick(e, "kapcsolat")}
              className="py-3 px-4 text-stone-700 hover:text-emerald-900 font-semibold text-lg hover:bg-stone-50 rounded-lg transition-colors"
            >
              Kapcsolat
            </a>
          </div>

          <div className="pt-4 border-t border-stone-100 flex flex-col gap-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenCallback();
              }}
              className="w-full py-3 border border-emerald-800 text-emerald-900 font-semibold rounded-xl text-center cursor-pointer"
            >
              Ingyenes visszahívás kérése
            </button>
            <a
              href={`tel:${CONTACT_INFO.phoneDial}`}
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-emerald-800 text-white font-bold rounded-xl text-center shadow-md shadow-emerald-800/15"
            >
              <Phone className="w-5 h-5 fill-white/10" />
              <span>Hívás: {CONTACT_INFO.phoneNumber}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
