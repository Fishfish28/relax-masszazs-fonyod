import React from "react";
import { CONTACT_INFO } from "../data";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="kapcsolat" className="py-20 md:py-28 bg-[#FAF6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-800/10 border border-emerald-850/10 text-emerald-950 rounded-full text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-emerald-800" />
            <span>Kapcsolatfelvétel</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-serif-display text-emerald-950 tracking-tight">
            Időpont &amp; Elérhetőség
          </h2>
          <div className="w-16 h-1 bg-amber-600 mx-auto rounded-full" />
          <p className="text-stone-600 text-sm leading-relaxed max-w-lg mx-auto">
            Kérdése van, vagy időpontot egyeztetne? Hívjon fel közvetlenül a lenti elérhetőségek egyikén!
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          
          {/* LEFT CARD: Contact details */}
          <div className="bg-white border border-stone-200/50 p-6 md:p-8 rounded-3xl shadow-sm space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold font-serif-display text-emerald-950 mb-4">
                Kapcsolati adatok
              </h3>
              
              <div className="space-y-4 font-sans">
                {/* Phone Dial Card */}
                <a
                  href={`tel:${CONTACT_INFO.phoneDial}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-stone-50 hover:bg-emerald-50/50 hover:border-emerald-800/20 border border-stone-100 transition-all group"
                >
                  <div className="w-10 h-10 bg-emerald-800 text-white rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 fill-emerald-200/10" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400">Mobiltelefonszám (Hívás közvetlenül)</span>
                    <span className="text-base font-extrabold text-emerald-950 group-hover:text-emerald-900 transition-colors">
                      {CONTACT_INFO.phoneNumber}
                    </span>
                    <span className="block text-[10px] text-stone-500 mt-0.5">Kattintson az azonnali híváshoz és egyeztetéshez!</span>
                  </div>
                </a>

                {/* Email Address */}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-100 transition-colors"
                >
                  <div className="w-10 h-10 bg-amber-500/10 text-amber-800 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400">E-mail cím</span>
                    <span className="text-sm font-semibold text-stone-800 break-all">{CONTACT_INFO.email}</span>
                  </div>
                </a>

                {/* Address Physical Location */}
                <a
                  href={CONTACT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-100 transition-colors group"
                >
                  <div className="w-10 h-10 bg-amber-500/10 text-amber-800 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400">Szalon címe</span>
                    <span className="text-sm font-semibold text-stone-800 leading-tight block">
                      {CONTACT_INFO.address}
                    </span>
                    <span className="text-[10px] text-amber-700 font-bold group-hover:underline mt-1 block">Útvonaltervezés indítása →</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT CARD: Opening Hours */}
          <div className="bg-emerald-950 text-white p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold font-serif-display text-white">Nyitvatartás</h3>
              </div>
              <p className="text-[11px] text-stone-300 leading-relaxed mb-4">A kezelések kizárólag előzetes telefonos bejelentkezés alapján történnek.</p>
              <div className="w-full h-px bg-emerald-900/60 mb-4" />
              
              <div className="space-y-2 font-sans text-xs">
                {CONTACT_INFO.openingHours.map((row) => (
                  <div key={row.day} className="flex justify-between items-center py-1">
                    <span className="text-stone-300 font-medium">{row.day}</span>
                    <span className="font-bold text-stone-100">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Balaton proximity badge */}
            <div className="mt-8 pt-4 border-t border-emerald-900/60 flex items-center justify-between text-[11px]">
              <span className="text-amber-400 font-bold uppercase tracking-wider">Fonyód - Béke Utca</span>
              <span className="text-stone-300">Parkolás a szalon előtt ingyenes</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
