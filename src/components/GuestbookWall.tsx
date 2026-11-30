import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Heart, Sparkles, RefreshCw } from 'lucide-react';
import { RSVPSubmission } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface GuestbookWallProps {
  wishes: RSVPSubmission[];
  onRefresh?: () => Promise<void>;
}

function formatWishDate(rawDate: string): string {
  if (!rawDate) return '';
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
}

export const GuestbookWall: React.FC<GuestbookWallProps> = ({ wishes, onRefresh }) => {
  const { lang } = useLanguage();
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter only items with messages
  const itemsWithMessage = wishes.filter((w) => w.wishes && w.wishes.trim().length > 0);

  const handleRefresh = async () => {
    if (!onRefresh || isRefreshing) return;
    setIsRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-5xl mx-auto relative select-none overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,500px)] h-[min(90vw,500px)] bg-[radial-gradient(circle,rgba(218,167,100,0.14)_0%,transparent_70%)] rounded-full pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-16 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-4 sm:mb-5 shadow-sm md:backdrop-blur-sm">
          <MessageSquare className="w-3.5 h-3.5 text-gold-400" />
          <span>Guestbook &amp; Wishes ({itemsWithMessage.length})</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>

        <h2 className="font-moulpali text-2xl min-[380px]:text-3xl sm:text-4xl md:text-[42px] text-gold-gradient tracking-normal leading-relaxed sm:leading-loose pt-1 pb-2 mb-2 sm:mb-4 drop-shadow">
          {lang === 'kh' ? 'សៀវភៅជូនពរ' : 'Guestbook'}
        </h2>
        <p className="font-script text-2xl sm:text-3xl md:text-4xl text-gold-300 font-normal tracking-wide pt-1 pb-1">
          Warmest Wishes &amp; Blessings
        </p>

        <div className="flex items-center justify-center gap-3 my-4 sm:my-6 text-gold-500/60">
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
          <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>

        <p className="font-khmer-serif italic text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed mt-2">
          {lang === 'kh'
            ? 'សារជូនពរដ៏កក់ក្តៅ និងពោរពេញដោយអត្ថន័យពីសំណាក់ភ្ញៀវកិត្តិយសទាំងអស់'
            : 'Heartfelt blessings and messages shared by our cherished family and friends.'}
        </p>

        {onRefresh && (
          <div className="mt-4">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/75 border border-gold-400/30 text-[11px] text-gold-200 hover:border-gold-300 hover:bg-slate-800/80 transition-all cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3 h-3 text-gold-400 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>
                {isRefreshing
                  ? lang === 'kh'
                    ? 'កំពុងផ្ទុកសារ...'
                    : 'Refreshing...'
                  : lang === 'kh'
                  ? 'ផ្ទុកសារជូនពរថ្មីៗ'
                  : 'Refresh Wishes'}
              </span>
            </button>
          </div>
        )}
      </div>

      <div data-vine-anchor className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 relative z-10 pt-3">
        <span className="vine-section-eyelet vine-section-eyelet-rail" aria-hidden="true" />
        {itemsWithMessage.map((item, idx) => {
          const dateLabel = formatWishDate(item.submittedAt);
          return (
            <motion.div
              key={item.id || idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: (idx % 6) * 0.08 }}
              className="khmer-wish-card relative p-6 sm:p-7 md:backdrop-blur-md flex flex-col justify-between group"
            >
              <div className="relative z-[1]">
                <div className="flex items-center justify-between mb-3 text-gold-400/60">
                  <MessageSquare className="w-4 h-4 text-[#e7bd74]" />
                  <Heart className="w-3.5 h-3.5 text-[#e7bd74] fill-[#e7bd74]/25" />
                </div>
                <p className="text-xs sm:text-sm text-slate-200 font-khmer italic leading-relaxed">
                  "{item.wishes}"
                </p>
              </div>

              <div className="relative z-[1] mt-5">
                <div className="flex items-center gap-2 mb-3" aria-hidden="true">
                  <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#e7bd74]/45" />
                  <span className="text-[9px] leading-none text-[#e7bd74]/85">◆</span>
                  <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#e7bd74]/45" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-serif font-bold text-gold-300">
                    {item.guestName}
                  </span>
                  {dateLabel && (
                    <span className="text-[10px] text-slate-400">{dateLabel}</span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
