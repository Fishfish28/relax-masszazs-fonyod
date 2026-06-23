import React, { useState } from "react";
import Header from "./layout/Header";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import WhyChooseUs from "./sections/WhyChooseUs";
import Reviews from "./sections/Reviews";
import Contact from "./sections/Contact";
import StickyMobileCall from "./components/StickyMobileCall";
import ContactModal from "./components/ContactModal";
import { CONTACT_INFO } from "./data";
import { Sparkles, Phone, Mail, MapPin } from "lucide-react";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"callback" | "review">("callback");
  const [preselectedService, setPreselectedService] = useState("");

  const handleOpenCallback = (serviceId: string = "") => {
    setModalType("callback");
    setPreselectedService(serviceId);
    setIsModalOpen(true);
  };

  const handleOpenReview = () => {
    setModalType("review");
    setPreselectedService("");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleFooterNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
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
    <div className="relative min-h-screen bg-[#FAF8F5] text-stone-800 flex flex-col justify-between selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden">
      
      {/* Structural Header Navbar */}
      <Header onOpenCallback={() => handleOpenCallback()} />

      {/* Main Sections Body */}
      <main className="flex-grow">
        <Hero onOpenCallback={() => handleOpenCallback()} />
        <Services onOpenCallback={(sku) => handleOpenCallback(sku)} />
        <WhyChooseUs onOpenCallback={() => handleOpenCallback()} />
        <Reviews onOpenReviewModal={handleOpenReview} />
        <Contact />
      </main>

      {/* Premium Footer */}
      <footer id="main-footer" className="bg-emerald-950 text-stone-200 border-t border-emerald-900 font-sans text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            
            {/* Logo and Brand Bio column (md:col-span-5) */}
            <div className="md:col-span-5 space-y-4">
              <a href="#" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center shadow-xs">
                  <Sparkles className="w-4 h-4 text-amber-200 fill-amber-300/10" />
                </div>
                <div>
                  <h4 className="text-base font-bold font-serif-display text-white tracking-tight leading-none">
                    Relax Masszázs Fonyód
                  </h4>
                  <p className="text-[9px] font-mono text-amber-400 tracking-wider uppercase font-semibold leading-none mt-0.5">
                    Szalon &amp; Tape · Horváth Katalin
                  </p>
                </div>
              </a>
              <p className="text-stone-300 text-xs leading-relaxed max-w-sm">
                14 év szakmai tapasztalattal és szeretettel várom fonyódi szalonomban. Egyénre szabott, minőségi svéd-, sport- és kényeztető lomi-lomi kezelések, valamint gyógyszermentes kinezio tape ízületi kezelések megfizethető áron.
              </p>
            </div>

            {/* Quick Links column (md:col-span-3) */}
            <div className="md:col-span-3 space-y-4">
              <h5 className="font-bold text-white uppercase tracking-wider text-[11px] font-serif-display text-amber-500">
                Gyorslinkek
              </h5>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="#szolgaltatasok"
                    onClick={(e) => handleFooterNavClick(e, "szolgaltatasok")}
                    className="text-stone-300 hover:text-white transition-colors"
                  >
                    Szolgáltatások &amp; Árak
                  </a>
                </li>
                <li>
                  <a
                    href="#miert-mi"
                    onClick={(e) => handleFooterNavClick(e, "miert-mi")}
                    className="text-stone-300 hover:text-white transition-colors"
                  >
                    Miért válasszon minket?
                  </a>
                </li>
                <li>
                  <a
                    href="#velemenyek"
                    onClick={(e) => handleFooterNavClick(e, "velemenyek")}
                    className="text-stone-300 hover:text-white transition-colors"
                  >
                    Vendégvélemények
                  </a>
                </li>
                <li>
                  <a
                    href="#kapcsolat"
                    onClick={(e) => handleFooterNavClick(e, "kapcsolat")}
                    className="text-stone-300 hover:text-white transition-colors"
                  >
                    Kapcsolat &amp; Nyitvatartás
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Contacts column (md:col-span-4) */}
            <div className="md:col-span-4 space-y-4">
              <h5 className="font-bold text-white uppercase tracking-wider text-[11px] font-serif-display text-amber-500">
                Elérhetőségek
              </h5>
              <ul className="space-y-3 font-sans text-stone-300">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-stone-400">Időpontfoglalás telefonon:</span>
                    <a href={`tel:${CONTACT_INFO.phoneDial}`} className="font-bold text-white hover:text-amber-400">
                      {CONTACT_INFO.phoneNumber}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-stone-400">E-mail:</span>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-white hover:underline">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-stone-400">Helyszín:</span>
                    <span className="text-white font-medium">{CONTACT_INFO.address}</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Copyright line */}
          <div className="mt-12 pt-8 border-t border-emerald-900/60 text-center text-stone-400 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              &copy; {new Date().getFullYear()} Relax Masszázs Szalon, Fonyód. Minden jog fenntartva.
            </div>

          </div>
        </div>
      </footer>

      {/* Sticky Mobile Floating Call Action Trigger Bar */}
      <StickyMobileCall onOpenCallback={() => handleOpenCallback()} />

      {/* Shared Overlaid Modal Dialog */}
      <ContactModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        initialService={preselectedService}
        type={modalType}
      />

    </div>
  );
}
