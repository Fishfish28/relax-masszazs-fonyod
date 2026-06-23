import React from "react";
import { Phone, Calendar, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { CONTACT_INFO } from "../data";

interface HeroProps {
  onOpenCallback: () => void;
}

export default function Hero({ onOpenCallback }: HeroProps) {
  const handleScrollToServices = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("szolgaltatasok");
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 md:pt-32 pb-16 md:pb-24 flex items-center bg-[#FAF6F0] overflow-hidden"
    >
      {/* Background Graphic elements */}
      <div className="absolute right-[-10%] top-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-800/5 blur-3xl pointer-events-none" />
      <div className="absolute left-[-5%] bottom-[-5%] w-[400px] h-[400px] rounded-full bg-amber-600/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-800/10 border border-emerald-850/10 text-emerald-950 rounded-full text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-4 h-4 text-emerald-800 fill-emerald-800/10" />
              <span>14 Év Tapasztalat · Fonyód</span>
            </div>

            {/* Powerful Master Headline */}
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-serif-display text-emerald-950 leading-tight tracking-tight">
                Mély ellazulás, feszültségmentes <span className="text-emerald-850">hétköznapok</span>
              </h2>
              <p className="text-lg md:text-xl font-medium font-serif-display text-stone-700 max-w-2xl mx-auto lg:mx-0">
                Relax Masszázs Szalon &amp; Kinesio Tape Terápia Fonyódon, a Balaton legszebb partján.
              </p>
            </div>

            {/* Prominent Value Offering Quote */}
            <div className="relative p-5 border-l-4 border-amber-600 bg-[#FCFAF7] rounded-r-xl shadow-xs max-w-2xl mx-auto lg:mx-0 text-left">
              <span className="absolute top-2 right-4 text-6xl font-serif text-stone-200/50 leading-none select-none">„</span>
              <p className="text-stone-700 font-serif text-base italic leading-relaxed">
                „Egy csipet megelőzés többet ér, mint száz mázsa gyógyítás.”
              </p>
              <p className="text-xs font-mono font-medium tracking-wider text-amber-700 uppercase mt-2">
                — Személyre szabott fizioterápiás és masszázsgyógyászat
              </p>
            </div>

            <p className="text-stone-600 text-sm md:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Fáj a dereka a sok üléstől? Összehúzódtak a hátizmai, vagy sportsérülésből lábadozik? 
              <strong> Horváth Katalin</strong> okleveles terapeuta kezei alatt a testi panaszok megszűnnek, és a lélek is teljes nyugalomra lel. Nincs sablonmasszázs – minden kezelés az Ön aktuális fájdalompontjaira épül.
            </p>

            {/* Powerful Call Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              
              {/* PRIMARY CALL ACTION */}
              <a
                id="hero-call-now"
                href={`tel:${CONTACT_INFO.phoneDial}`}
                className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-lg transition-all shadow-xl shadow-emerald-900/15 hover:scale-[1.03] active:scale-98"
              >
                <Phone className="w-5 h-5 fill-emerald-200/20 text-emerald-200" />
                <span>Hívás és Időpont: {CONTACT_INFO.phoneNumber}</span>
              </a>

            </div>

            {/* Low-friction indicators */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 pt-2 text-stone-600 text-xs">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-800" /> Szakképzett terapeuta
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-800" /> Ingyenes parkolás
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-800" /> 100% Személyre szabott figyelem
              </span>
            </div>

          </div>

          {/* Hero graphic / Image mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[380px] sm:max-w-[450px]">
              {/* Decorative border frames to give high class premium publication vibe */}
              <div className="absolute -inset-3 rounded-2xl border-2 border-dashed border-amber-600/30 -rotate-3 z-0" />
              
              <div className="relative z-10 bg-white p-4 rounded-2xl shadow-2xl overflow-hidden -rotate-1 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop"
                  alt="Relax Masszázs Szalon és Kinesio tape terápia Fonyód"
                  className="rounded-xl w-full h-[300px] sm:h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float tags */}
                <div className="absolute top-8 left-8 bg-emerald-950/90 text-white p-3 rounded-lg shadow-md backdrop-blur-xs flex items-center gap-2">
                  <StarIcon className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <div className="text-left">
                    <p className="text-xs font-bold leading-none">5.0 / 5.0 Google</p>
                    <p className="text-[9px] text-stone-300">25+ hiteles vélemény</p>
                  </div>
                </div>

                <div className="absolute bottom-8 right-8 bg-[#FCFAF7]/95 text-stone-800 p-4 rounded-lg shadow-lg border border-stone-100 flex flex-col gap-1 items-start text-left">
                  <span className="text-[10px] font-mono font-semibold tracking-wider text-amber-700 uppercase leading-none">Címünk</span>
                  <span className="text-xs font-extrabold text-[#22372E] leading-tight">Fonyód, Béke utca</span>
                  <span className="text-[10px] text-stone-500">A Balaton parttól pár percre</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 17.27l6.18 3.73-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}
