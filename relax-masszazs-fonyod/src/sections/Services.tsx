import { SERVICES, PRICE_TIERS } from "../data";
import { Check, Clock, Phone, Sparkles } from "lucide-react";
import { CONTACT_INFO } from "../data";

interface ServicesProps {
  onOpenCallback: (serviceId?: string) => void;
}

export default function Services({ onOpenCallback }: ServicesProps) {
  return (
    <section id="szolgaltatasok" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-600/10 text-amber-900 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Kínálatunk</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-serif-display text-emerald-950 tracking-tight">
            Kezeléseink &amp; Terápiáink
          </h2>
          <div className="w-16 h-1 bg-amber-600 mx-auto rounded-full" />
          <p className="text-stone-600 text-sm md:text-base leading-relaxed">
            Fonyódi szalonunkban minden masszázs és kinesio tape rögzítés teljesen egyedi. 
            Az alábbi eljárásokat ötvözzük, és az Ön személyes panaszaira mérjük, hogy visszanyerhesse a fájdalommentes mozgás szabadságát.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group bg-[#FCFAF7] border border-stone-100 hover:border-emerald-800/20 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
            >


              {/* Card Body */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-serif-display text-emerald-950 group-hover:text-emerald-900 transition-colors mb-3">
                    {service.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  {/* Benefit items list */}
                  <ul className="space-y-2 mb-8">
                    {service.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-xs text-stone-700">
                        <Check className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Button */}
                <div className="pt-4 border-t border-stone-100/60 flex items-center justify-end gap-2">
                  <a
                    href={`tel:${CONTACT_INFO.phoneDial}`}
                    className="flex items-center gap-1.5 py-2 px-4 bg-emerald-800/10 hover:bg-emerald-800 text-emerald-950 hover:text-white rounded-lg text-xs font-bold transition-all"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Hívás</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic & Highly Visible Pricing Table */}
        <div id="arak" className="mt-20 max-w-4xl mx-auto bg-[#FCFAF7] border border-stone-200/80 rounded-3xl p-6 md:p-10 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold font-serif-display text-emerald-950">Egységes Időalapú Árjegyzék</h3>
            <p className="text-xs font-mono text-amber-700 font-semibold uppercase tracking-widest mt-1">Az árak minden masszázstípusra érvényesek</p>
            <div className="w-12 h-0.5 bg-amber-600 mx-auto mt-3" />
            <p className="text-stone-500 text-xs mt-2 max-w-md mx-auto">
              Nálunk az árak átláthatóak. Nem számítunk fel felárat a speciális technikákért (köpölyözés, triggerpont terápia, MRT). A kifizetett időkeretet teljesen a panasz megszüntetésére fordítjuk.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {PRICE_TIERS.map((tier) => (
              <div
                key={tier.duration}
                className="bg-white border border-stone-100 hover:border-amber-600/30 rounded-2xl p-5 text-center shadow-xs hover:shadow-md transition-all relative overflow-hidden group"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-emerald-800 invisible group-hover:visible" />
                <div className="flex justify-center items-center mb-2">
                  <Clock className="w-5 h-5 text-stone-400 mr-1.5 group-hover:text-emerald-800 transition-colors" />
                  <span className="font-bold text-stone-800 text-sm group-hover:text-emerald-900 transition-colors">
                    {tier.duration}
                  </span>
                </div>
                <div className="text-2xl font-extrabold text-emerald-950 font-serif-display mt-1">
                  {tier.price} <span className="text-xs text-stone-500 font-normal">Ft</span>
                </div>
                <span className="block text-[10px] text-stone-400 mt-2 font-mono">
                  Személyre szabott kezelés
                </span>
              </div>
            ))}
          </div>

          {/* Pricing disclaimer */}
          <div className="mt-8 pt-6 border-t border-stone-100 text-center space-y-2">
            <p className="text-stone-500 text-xs">
              * A Kinezio tape ragasztás ára anyagszükséglettől függően kismértékben eltérhet. Kérjük, egyeztessen Katival telefonon!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href={`tel:${CONTACT_INFO.phoneDial}`}
                className="flex items-center gap-2 py-3 px-6 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-sm shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-emerald-200 fill-emerald-200/20" />
                <span>Időpontfoglalás hívással: {CONTACT_INFO.phoneNumber}</span>
              </a>
              {/* Deleted callback button */}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
