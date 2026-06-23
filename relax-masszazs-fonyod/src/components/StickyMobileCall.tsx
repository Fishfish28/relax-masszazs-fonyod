import { Phone } from "lucide-react";
import { CONTACT_INFO } from "../data";

interface StickyMobileCallProps {
  onOpenCallback: () => void;
}

export default function StickyMobileCall({ onOpenCallback }: StickyMobileCallProps) {
  return (
    <div id="sticky-mobile-cta" className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-stone-100 p-3 px-4 flex items-center gap-3 shadow-[0_-8px_30px_rgb(0,0,0,0.06)] animate-fade-in">
      <button
        id="sticky-callback-btn"
        onClick={onOpenCallback}
        className="flex-1 py-3 text-center text-sm font-semibold text-stone-700 bg-stone-100 active:bg-stone-200 rounded-xl transition-colors cursor-pointer"
      >
        Visszahívás kérése
      </button>
      
      <a
        id="sticky-call-btn"
        href={`tel:${CONTACT_INFO.phoneDial}`}
        className="flex-[1.5] flex items-center justify-center gap-2 py-3 bg-emerald-800 active:bg-emerald-950 text-white font-bold rounded-xl shadow-lg shadow-emerald-800/20 text-sm transition-transform active:scale-95"
      >
        <Phone className="w-4 h-4" />
        <span>Hívás: {CONTACT_INFO.phoneNumber}</span>
      </a>
    </div>
  );
}
