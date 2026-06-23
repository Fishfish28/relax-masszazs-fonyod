import { ADVANTAGES, TARGET_AUDIENCE_REASONS, CONTACT_INFO } from "../data";
import { Award, Sparkles, Layers, Compass, CheckCircle2, Quote, Phone } from "lucide-react";

interface WhyChooseUsProps {
  onOpenCallback: () => void;
}

export default function WhyChooseUs({ onOpenCallback }: WhyChooseUsProps) {
  // Map icons from string to Lucide React components
  const renderIcon = (name: string) => {
    switch (name) {
      case "Award":
        return <Award className="w-6 h-6 text-amber-700" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-amber-700" />;
      case "Layers":
        return <Layers className="w-6 h-6 text-amber-700" />;
      case "Compass":
        return <Compass className="w-6 h-6 text-amber-700" />;
      default:
        return <Sparkles className="w-6 h-6 text-amber-700" />;
    }
  };

  return (
    <section id="miert-mi" className="py-20 md:py-28 bg-[#FCFAF7] relative overflow-hidden">
      {/* Absolute decorative textures */}
      <div className="absolute left-[-15%] top-[20%] w-[450px] h-[450px] rounded-full bg-emerald-850/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-800/10 border border-emerald-850/10 text-emerald-950 rounded-full text-xs font-semibold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-800" />
            <span>Garancia a Minőségre</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-serif-display text-emerald-950 tracking-tight">
            Miért Válasszon Minket?
          </h2>
          <div className="w-16 h-1 bg-amber-600 mx-auto rounded-full" />
          <p className="text-stone-600 text-sm leading-relaxed max-w-xl mx-auto">
            14 éve fáradhatatlanul azon dolgozom, hogy minden hozzám látogató vendég könnyebb, feszültségmentesebb testtel távozzon.
          </p>
        </div>

        {/* Outer Box structure: Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT PANEL: Advantages Card List + Quote */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Slogan block wrapped beautifully as Quote */}
            <div className="bg-emerald-950 text-emerald-50 p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden select-none">
              <Quote className="absolute right-6 top-6 w-24 h-24 text-emerald-900/45 stroke-[1]" />
              <div className="relative z-10 space-y-3">
                <p className="text-amber-400 font-mono text-xs uppercase tracking-widest font-bold">Hitvallásunk</p>
                <blockquote className="text-xl md:text-2xl font-serif-display font-medium italic leading-relaxed">
                  „Egy csipet megelőzés többet ér, mint száz mázsa gyógyítás.”
                </blockquote>
                <p className="text-stone-300 text-xs">
                  A rendszeres masszázs és ízületi karbantartás nem luxus, hanem a fájdalommentes, aktív élet alapköve.
                </p>
              </div>
            </div>

            {/* Grid of Advantages (4-6 advantages) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ADVANTAGES.map((adv) => (
                <div
                  key={adv.id}
                  className="bg-white border border-stone-100 p-6 rounded-2xl shadow-xs hover:shadow-md transition-all group hover:border-[#C2A578]/45"
                >
                  <div className="w-12 h-12 bg-amber-500/10 text-amber-800 group-hover:bg-amber-600 group-hover:text-white rounded-xl flex items-center justify-center mb-4 transition-colors">
                    {renderIcon(adv.iconName)}
                  </div>
                  <h4 className="text-base font-bold text-emerald-950 font-serif-display mb-2">{adv.title}</h4>
                  <p className="text-stone-600 text-xs leading-relaxed">{adv.description}</p>
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT PANEL: Therapist Bio + AJÁNLOM, HA panel */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Horváth Katalin Profile card */}
            <div className="bg-white border border-stone-205/60 rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden">
              <div className="flex items-center gap-4 mb-6">
                {/* Visual Avatar fallback - high resolution therapist imagery */}
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-800/15 flex items-center justify-center overflow-hidden shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=150"
                    alt="Horváth Katalin masszőr"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-bold font-serif-display text-emerald-950">Horváth Katalin</h4>
                  <p className="text-xs font-medium font-mono text-amber-700 uppercase tracking-wider">
                    masszőr és kenezio tape terapeuta
                  </p>
                  <p className="text-[10px] text-stone-400 font-semibold mt-0.5">14 év szakmai tapasztalat</p>
                </div>
              </div>

              <div className="space-y-3 text-stone-600 text-xs leading-relaxed">
                <p>
                  „Szeretettel köszöntöm! Hiszem, hogy a testünk a legcsodálatosabb templomunk. A kezeléseim során nincsenek sémák. Nincs két egyforma masszázs, ahogy két egyforma probléma sincs.”
                </p>
                <p className="font-semibold text-[#22372E] italic">
                  „A kezelések személyre szabottak, a panasz gyökerét keressük és szüntetjük meg közösen.”
                </p>
              </div>
            </div>

            {/* Target Audience: AJÁNLOM, HA section */}
            <div className="bg-emerald-950 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
              {/* Top flower pattern accent as emoji */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">🌸</span>
                <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Szeretettel ajánlom, ha:
                </h4>
              </div>

              {/* Checks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {TARGET_AUDIENCE_REASONS.map((reason, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    <span className="text-amber-400 text-sm mt-0.5 shrink-0">✦</span>
                    <span className="text-stone-200 text-xs font-medium leading-tight">{reason}</span>
                  </div>
                ))}
              </div>

              {/* Call to action inside box */}
              <div className="mt-8 pt-6 border-t border-emerald-900 text-center space-y-3">
                <p className="text-xs font-serif-display font-medium text-stone-300">
                  Ismerős valamelyik szituáció? Tegyen az egészségéért még ma!
                </p>
                <div className="text-sm font-serif-display text-white font-extrabold flex items-center justify-center gap-1">
                  <span>Keressen bizalommal! 🌸</span>
                </div>
                
                <a
                  href={`tel:${CONTACT_INFO.phoneDial}`}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs transition-colors shadow-lg shadow-amber-900/10 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Azonnali Bejelentkezés: {CONTACT_INFO.phoneNumber}</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
