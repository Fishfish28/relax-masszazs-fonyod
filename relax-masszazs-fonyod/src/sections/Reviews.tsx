import { useState } from "react";
import { REVIEWS } from "../data";
import { Star, Search, ShieldAlert, MessageSquarePlus, Share2, ThumbsUp, Sparkles, Check } from "lucide-react";

interface ReviewsProps {
  onOpenReviewModal: () => void;
}

export default function Reviews({ onOpenReviewModal }: ReviewsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("relevant"); // "relevant" or "newest"
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  // Handler for liking reviews locally
  const handleLike = (id: string) => {
    setLikedReviews(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Filter and search reviews client-side
  const filteredReviews = REVIEWS.filter(review => {
    const textMatches = review.text.toLowerCase().includes(searchTerm.toLowerCase());
    const authorMatches = review.authorName.toLowerCase().includes(searchTerm.toLowerCase());
    return textMatches || authorMatches;
  });

  return (
    <section id="velemenyek" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-600/10 text-amber-900 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 text-amber-700 fill-amber-700" />
            <span>Vendégeink Írták</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-serif-display text-emerald-950 tracking-tight">
            Valós Ügyfélvélemények
          </h2>
          <div className="w-16 h-1 bg-amber-600 mx-auto rounded-full" />
          <p className="text-stone-600 text-sm leading-relaxed max-w-lg mx-auto">
            A fonyódi szalon iránti elkötelezettséget legjobban vendégeink őszinte szavai közvetítik. Olvasson bele legutóbbi értékeléseikbe!
          </p>
        </div>

        {/* Rating Dashboard Summary Card */}
        <div className="bg-[#FCFAF7] border border-stone-250/60 rounded-3xl p-6 md:p-8 shadow-sm max-w-4xl mx-auto mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Total score box */}
            <div className="md:col-span-6 text-center border-b md:border-b-0 md:border-r border-stone-200 pb-6 md:pb-0 md:pr-6">
              <span className="text-6xl font-extrabold text-emerald-950 font-serif-display block">5,0</span>
              
              {/* Stars rendering */}
              <div className="flex justify-center gap-1.5 mt-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-6 h-6 text-amber-500 fill-amber-500" />
                ))}
              </div>
              
              <span className="block text-sm font-semibold text-stone-700 mt-3">25 vélemény</span>
              
              <div className="flex items-center justify-center gap-1 mt-3 text-stone-400 text-[11px]">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>A vélemények nincsenek ellenőrizve</span>
              </div>
            </div>

            {/* Distribution chart bars */}
            <div className="md:col-span-6 space-y-1.5 px-3">
              {[
                { label: "5", percent: 100 },
                { label: "4", percent: 0 },
                { label: "3", percent: 0 },
                { label: "2", percent: 0 },
                { label: "1", percent: 0 }
              ].map((tier) => (
                <div key={tier.label} className="flex items-center gap-3 text-xs text-stone-600 font-medium">
                  <span className="w-3">{tier.label}</span>
                  <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
                    <div 
                      className="bg-amber-400 h-full rounded-full" 
                      style={{ width: `${tier.percent}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-stone-400">{tier.percent}%</span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Live Filter & Controls bar */}
        <div className="max-w-3xl mx-auto mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center">
          
          {/* Real-time search input */}
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Keresés a vélemények között..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800/10 focus:border-emerald-800 transition-all font-sans"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs shrink-0 font-sans"
              >
                Törlés
              </button>
            )}
          </div>

          {/* Sort selection */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-stone-400 uppercase tracking-wider font-semibold font-sans">Rendezés:</span>
            <div className="inline-flex rounded-lg border border-stone-200 p-0.5 bg-stone-50 font-sans">
              <button
                onClick={() => setSortBy("relevant")}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  sortBy === "relevant" ? "bg-white text-emerald-950 shadow-xs" : "text-stone-500 hover:text-stone-800"
                }`}
              >
                Legrelevánsabb
              </button>
              <button
                onClick={() => setSortBy("newest")}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  sortBy === "newest" ? "bg-white text-emerald-950 shadow-xs" : "text-stone-500 hover:text-stone-800"
                }`}
              >
                Legújabb
              </button>
            </div>
          </div>

        </div>

        {/* Filter results prompt */}
        {filteredReviews.length === 0 && (
          <div className="text-center py-12 bg-stone-50 rounded-2xl max-w-3xl mx-auto border border-dashed border-stone-200">
            <p className="text-stone-500 text-sm">Nincs találat a keresett kifejezésre: <strong>"{searchTerm}"</strong></p>
            <button 
              onClick={() => setSearchTerm("")} 
              className="mt-4 px-4 py-2 bg-emerald-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
            >
              Kereső alaphelyzetbe
            </button>
          </div>
        )}

        {/* Reviews Listing Grid */}
        <div className="max-w-3xl mx-auto space-y-6">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-[#FCFAF7] border border-stone-200/50 rounded-2xl p-6 md:p-8 shadow-xs hover:shadow-xs transition-shadow"
            >
              
              {/* Author bar Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex gap-3">
                  {/* Google-Style User Initials Avatar */}
                  <div className="w-10 h-10 rounded-full bg-emerald-800 text-emerald-50 flex items-center justify-center font-bold text-sm shrink-0 uppercase shadow-xs">
                    {review.authorName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-stone-800 text-sm leading-none">{review.authorName}</span>
                      {review.authorSubtitle && (
                        <span className="text-[11px] text-stone-500">({review.authorSubtitle})</span>
                      )}
                    </div>
                    
                    {/* Guider metadata indications */}
                    <div className="flex items-center gap-1.5 text-[10px] text-amber-800 mt-1 leading-none font-sans">
                      {review.isLocalGuide && <span className="font-bold text-amber-700">Helyi idegenvezető</span>}
                      {review.isLocalGuide && review.reviewCount && <span>·</span>}
                      {review.reviewCount && <span>{review.reviewCount} vélemény</span>}
                      {review.photoCount && (
                        <>
                          <span>·</span>
                          <span>{review.photoCount} fotó</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Rating & Date */}
                <div className="text-right">
                  <div className="flex justify-end gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-[10px] text-stone-400 block mt-1">{review.date}</span>
                </div>
              </div>

              {/* Review Text Body */}
              <p className="text-stone-700 text-xs md:text-sm leading-relaxed whitespace-pre-wrap ml-1 pl-12">
                {review.text}
              </p>



              {/* Interactivity Actions bar */}
              <div className="flex items-center gap-4 mt-6 ml-1 pl-12 pt-4 border-t border-stone-150/50 text-xs text-stone-600 font-sans">
                <button
                  onClick={() => handleLike(review.id)}
                  className={`flex items-center gap-1.5 hover:text-emerald-800 transition-colors cursor-pointer ${
                    likedReviews[review.id] ? "text-emerald-800 font-bold" : "text-stone-500"
                  }`}
                >
                  <ThumbsUp className={`w-3.5 h-3.5 ${likedReviews[review.id] ? "fill-emerald-800/10" : ""}`} />
                  <span>{likedReviews[review.id] ? "Megtetszett" : "Tetszik"}</span>
                </button>
                <span className="text-stone-300">|</span>
                <span className="text-stone-400">Megosztás</span>
              </div>

              {/* Nested Owner Reply (Válasz a tulajdonostól) if any */}
              {review.reply && (
                <div className="mt-4 ml-1 pl-12">
                  <div className="bg-[#FAF6F0] border-l-2 border-amber-600 p-4 rounded-r-xl rounded-bl-xl text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-950 font-serif-display">
                        Válasz a tulajdonostól
                      </span>
                      <span className="text-[10px] text-stone-400">{review.reply.date}</span>
                    </div>
                    <p className="text-stone-600 italic">
                      {review.reply.text}
                    </p>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
