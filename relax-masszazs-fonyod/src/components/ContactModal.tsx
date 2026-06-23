import React, { useState } from "react";
import { X, Check, Phone } from "lucide-react";
import { CONTACT_INFO } from "../data";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  type?: "callback" | "review";
}

export default function ContactModal({ isOpen, onClose, initialService = "", type = "callback" }: ContactModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API storage / form sending
    setIsSubmitted(true);
  };

  return (
    <div id="contact-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        id="contact-modal-container" 
        className="relative w-full max-w-lg overflow-hidden bg-white rounded-2xl shadow-2xl border border-stone-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Top Accent Bar */}
        <div className="h-2 bg-emerald-800" />

        {/* Close Button */}
        <button
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 bg-stone-50 hover:bg-stone-100 rounded-full transition-colors"
          aria-label="Bezárás"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div className="p-6 md:p-8">
            <h3 className="text-2xl font-serif-display text-emerald-950 mb-2">
              {type === "review" ? "Vélemény írása" : "Kérjen visszahívást vagy egyeztessen időpontot"}
            </h3>
            <p className="text-sm text-stone-600 mb-6">
              {type === "review" 
                ? "Oszd meg tapasztalataidat a szalonról! Véleményed sokat jelent számunkra."
                : "Töltse ki az alábbi űrlapot, és Katalin hamarosan (általában pár órán belül) visszahívja Önt időpont-egyeztetés céljából."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Az Ön neve *</label>
                <input
                  type="text"
                  required
                  placeholder="Pl. Kovács Mária"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all font-sans"
                />
              </div>

              {type === "callback" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Telefonszáma *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Pl. +36 30 123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Választott kezelés</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all font-sans bg-white"
                    >
                      <option value="">-- Kérjük válasszon (Nem kötelező) --</option>
                      <option value="sved-sport">Svéd- és Sportmasszázs</option>
                      <option value="talpmasszazs">Reflexzónás Talpmasszázs</option>
                      <option value="lomilomi">Tradicionális Hawaii Lomilomi</option>
                      <option value="kopolyozas">Köpölyözés (Csúsztató és Száraz)</option>
                      <option value="kinesiotope">Kinezio Tape terápia</option>
                      <option value="triggerpoint-mrt">Triggerpont Terápia & MRT</option>
                    </select>
                  </div>
                </>
              )}

              {type === "review" && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Értékelés</label>
                  <div className="flex items-center gap-2 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <svg
                          className={`w-8 h-8 ${star <= rating ? "text-amber-400 fill-amber-400" : "text-stone-200"}`}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                      </button>
                    ))}
                    <span className="ml-2 font-semibold text-stone-700">{rating}.0 / 5.0</span>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                  {type === "review" ? "Vélemény szövege *" : "Üzenet / Különleges kérés"}
                </label>
                <textarea
                  rows={3}
                  placeholder={type === "review" ? "Írd le a tapasztalataidat..." : "Írja meg bátran, ha konkrét panasza van, vagy ha visszahívási időpontot javasolna..."}
                  value={message}
                  required={type === "review"}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition-all font-sans"
                />
              </div>

              <div className="text-[11px] text-stone-400">
                Az adatok megadásával hozzájárul, hogy Horváth Katalin privát módon kapcsolatba lépjen Önnel. Az adatokat harmadik félnek nem szolgáltatjuk ki.
              </div>

              <button
                id="submit-modal-btn"
                type="submit"
                className="w-full py-3 px-6 bg-emerald-800 text-white font-semibold rounded-xl hover:bg-emerald-900 transition-colors shadow-lg shadow-emerald-800/10 cursor-pointer flex items-center justify-center gap-2"
              >
                {type === "review" ? "Vélemény beküldése" : "Küldés és Visszahívás kérése"}
              </button>
            </form>
          </div>
        ) : (
          <div className="p-8 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-800 rounded-full flex items-center justify-center mb-6 animate-bounce">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            <h3 className="text-2xl font-serif-display text-emerald-950 mb-3">
              {type === "review" ? "Köszönjük a véleményed!" : "Sikeres kapcsolatfelvétel!"}
            </h3>

            <p className="text-stone-600 mb-8 max-w-sm">
              {type === "review" 
                ? "Nagyon hálásak vagyunk a visszajelzésedért! Segít mindenkinek rátalálni a balatoni feltöltődés szigetére."
                : "Köszönjük az érdeklődést! Horváth Katalin a lehető leghamarabb felveszi Önnel a kapcsolatot a megadott telefonszámon."}
            </p>

            <div className="w-full max-w-xs space-y-3">
              <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Azonnali segítségre van szüksége?</p>
              <a
                href={`tel:${CONTACT_INFO.phoneDial}`}
                className="flex items-center justify-center gap-2 w-full py-3.5 px-6 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl transition-all shadow-md active:scale-[0.98]"
              >
                <Phone className="w-5 h-5" />
                <span>Hívás indítása: {CONTACT_INFO.phoneNumber}</span>
              </a>
              <button
                onClick={onClose}
                className="w-full py-2.5 text-sm font-medium text-stone-500 hover:text-stone-800 bg-stone-50 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
              >
                Ablak bezárása
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
