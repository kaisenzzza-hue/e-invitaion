import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Copy, Check, ExternalLink, Sparkles, Heart } from 'lucide-react';
import { InvitationConfig } from '../types';
import { KhmerCardOrnaments } from './KhmerCardOrnaments';
import { useLanguage } from '../i18n/LanguageContext';

interface LocationCardProps {
  venue: InvitationConfig['event']['venue'];
}

export const LocationCard: React.FC<LocationCardProps> = ({ venue }) => {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [mapInteractive, setMapInteractive] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${venue.khmerName || venue.name}, ${venue.khmerAddress || venue.address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const mapQuery = venue.coordinates
    ? `${venue.coordinates.lat},${venue.coordinates.lng}`
    : encodeURIComponent(venue.address);

  return (
    <section className="py-12 sm:py-16 md:py-20 pl-4 pr-7 sm:px-8 max-w-4xl mx-auto relative select-none">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,500px)] h-[min(90vw,500px)] bg-[radial-gradient(circle,rgba(218,167,100,0.14)_0%,transparent_70%)] rounded-full" />
      </div>

      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-16 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-4 sm:mb-5 shadow-sm md:backdrop-blur-sm">
          <MapPin className="w-3.5 h-3.5 text-gold-400" />
          <span>Location &amp; Venue</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>

        <h2 className="font-moulpali text-2xl min-[380px]:text-3xl sm:text-4xl md:text-[42px] text-gold-gradient tracking-normal leading-relaxed sm:leading-loose pt-1 pb-2 mb-2 sm:mb-4 drop-shadow">
          {lang === 'kh' ? 'ទីតាំងកម្មវិធីមង្គលការ' : 'Wedding Venue'}
        </h2>
        <p className="font-script text-2xl sm:text-3xl md:text-4xl text-gold-300 font-normal tracking-wide pt-1 pb-1">
          Celebration Venue &amp; Directions
        </p>

        <div className="flex items-center justify-center gap-3 my-4 sm:my-6 text-gold-500/60">
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
          <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>

        <p className="font-khmer-serif italic text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed mt-2">
          {lang === 'kh'
            ? 'យើងខ្ញុំរង់ចាំទទួលស្វាគមន៍វត្តមានដ៏ខ្ពង់ខ្ពស់របស់លោកអ្នកដោយក្តីសោមនស្សរីករាយ'
            : 'We look forward to warmly welcoming you to celebrate our special day together.'}
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        data-vine-anchor
        className="khmer-ornate-card p-5 sm:p-7 md:p-8 md:backdrop-blur-md relative z-10"
      >
        <span className="vine-section-eyelet" aria-hidden="true" />
        <KhmerCardOrnaments />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pb-6 border-b border-gold-500/20">
          <div>
            <div className="flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <MapPin className="w-4 h-4 text-gold-400" />
              <span>Reception &amp; Banquet • ពិធីពិសាភោជនាហារ</span>
            </div>

            {/* Khmer Venue Name */}
            <h3 className="font-moulpali text-xl sm:text-2xl text-gold-100 tracking-normal leading-relaxed">
              {venue.khmerName || venue.name}
            </h3>

            {/* English Venue Name */}
            <p className="font-serif text-sm sm:text-base text-gold-300/80 italic mt-0.5">
              {venue.name}
            </p>

            {venue.hall && (
              <p className="text-xs sm:text-sm font-medium text-gold-400 mt-1">
                {venue.hall}
              </p>
            )}

            {/* Address */}
            <p className="font-khmer text-xs sm:text-sm text-slate-200 mt-2 max-w-md leading-relaxed">
              {venue.khmerAddress || venue.address}
            </p>
            {venue.khmerAddress && (
              <p className="text-[11px] sm:text-xs text-slate-400 font-sans mt-0.5">
                {venue.address}
              </p>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-2.5 flex-shrink-0">
            <button
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-gold-500/30 text-gold-200 text-xs font-medium hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-gold-400" />}
              <span>{copied ? 'បានចម្លងអាសយដ្ឋាន!' : 'ចម្លងអាសយដ្ឋាន (Copy)'}</span>
            </button>

            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 text-royal-950 text-xs font-serif font-bold hover:brightness-110 transition-all shadow-md shadow-gold-500/20 cursor-pointer"
            >
              <Navigation className="w-4 h-4 fill-royal-950" />
              <span>មើលផ្លូវ (Directions)</span>
              <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-70" />
            </a>
          </div>
        </div>

        {/* Embedded Map Visual / Placeholder Card */}
        <div
          className="mt-6 relative z-[1] h-56 sm:h-72 rounded-t-2xl rounded-b-md overflow-hidden border border-[#e7bd74]/40 bg-slate-900 flex items-center justify-center group shadow-inner"
          onMouseLeave={() => setMapInteractive(false)}
        >
          <iframe
            title="Venue Location"
            className={`w-full h-full border-0 filter contrast-[1.05] grayscale-[0.2] ${
              mapInteractive ? 'pointer-events-auto' : 'pointer-events-none sm:pointer-events-auto'
            }`}
            src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
            loading="lazy"
          />
          {!mapInteractive && (
            <button
              type="button"
              onClick={() => setMapInteractive(true)}
              aria-label="Tap to interact with map"
              className="sm:hidden absolute inset-0 flex items-end justify-center pb-3 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent cursor-pointer"
            >
              <span className="px-3 py-1 rounded-full bg-slate-900/90 border border-gold-400/40 text-[11px] font-khmer text-gold-200 shadow-lg">
                ចុចដើម្បីប្រើផែនទី • Tap to interact
              </span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
};
