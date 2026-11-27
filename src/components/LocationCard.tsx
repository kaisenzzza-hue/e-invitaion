import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Copy, Check, ExternalLink } from 'lucide-react';
import { InvitationConfig } from '../types';

interface LocationCardProps {
  venue: InvitationConfig['event']['venue'];
}

export const LocationCard: React.FC<LocationCardProps> = ({ venue }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${venue.name}, ${venue.address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="py-16 px-4 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gold-gradient">
          Celebration Venue
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 font-sans">
          We eagerly look forward to welcoming you in person
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-3xl p-6 sm:p-8 bg-royal-950/80 gold-border-glow shadow-2xl backdrop-blur-md"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-gold-500/20">
          <div>
            <div className="flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-1">
              <MapPin className="w-4 h-4 text-gold-400" />
              <span>Reception &amp; Banquet</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-gold-100">
              {venue.name}
            </h3>
            {venue.hall && (
              <p className="text-sm font-medium text-gold-300/90 mt-0.5">{venue.hall}</p>
            )}
            <p className="text-xs sm:text-sm text-slate-300 font-sans mt-2 max-w-md">
              {venue.address}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-2.5">
            <button
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-gold-500/30 text-gold-200 text-xs font-medium hover:bg-slate-800 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-gold-400" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Address'}</span>
            </button>

            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-royal-950 text-xs font-serif font-bold hover:brightness-110 transition-all shadow-md shadow-gold-500/20"
            >
              <Navigation className="w-4 h-4 fill-royal-950" />
              <span>Get Directions</span>
              <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-70" />
            </a>
          </div>
        </div>

        {/* Embedded Map Visual / Placeholder Card */}
        <div className="mt-6 relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-gold-500/20 bg-slate-900 flex items-center justify-center group">
          <iframe
            title="Venue Location"
            className="w-full h-full border-0 filter contrast-[1.05] grayscale-[0.3]"
            src="https://maps.google.com/maps?q=The+Premier+Center+Sen+Sok+Phnom+Penh&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
          />
        </div>
      </motion.div>
    </section>
  );
};
