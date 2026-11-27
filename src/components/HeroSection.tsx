import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Calendar, MapPin } from 'lucide-react';
import { InvitationConfig } from '../types';

interface HeroSectionProps {
  config: InvitationConfig;
  guestName?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ config, guestName }) => {
  const { couple, event } = config;

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 py-16 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Guest Personalized Banner */}
      {guestName && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-200 text-xs sm:text-sm font-serif backdrop-blur-sm shadow-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span>Special Invitation for <strong className="text-gold-300">{decodeURIComponent(guestName)}</strong></span>
        </motion.div>
      )}

      {/* Header Intro */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xs sm:text-sm uppercase tracking-[0.3em] text-gold-400/80 font-sans mb-3"
      >
        Save The Date &amp; Wedding Celebration
      </motion.p>

      {/* Khmer Titles if available */}
      {(couple.groom.khmerName || couple.bride.khmerName) && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xl sm:text-2xl text-gold-300/90 font-serif mb-2"
        >
          {couple.groom.khmerName} &bull; {couple.bride.khmerName}
        </motion.div>
      )}

      {/* Main Names */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-gold-gradient tracking-tight mb-4"
      >
        {couple.groom.name}
        <span className="block my-1 text-2xl sm:text-4xl font-serif italic text-gold-400 font-normal">&amp;</span>
        {couple.bride.name}
      </motion.h1>

      {/* Parents blessing */}
      <div className="max-w-xl mx-auto my-4 text-xs sm:text-sm text-slate-300 font-sans space-y-1">
        <p className="text-slate-400">Son of: {couple.groom.parents}</p>
        <p className="text-slate-400">Daughter of: {couple.bride.parents}</p>
      </div>

      {/* Decorative divider */}
      <div className="flex items-center justify-center gap-3 my-6 text-gold-500/60">
        <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
        <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
        <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
      </div>

      {/* Date & Location Pill Highlights */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-2 max-w-2xl">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/60 border border-gold-500/20 text-gold-200 text-xs sm:text-sm">
          <Calendar className="w-4 h-4 text-gold-400" />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/60 border border-gold-500/20 text-gold-200 text-xs sm:text-sm">
          <MapPin className="w-4 h-4 text-gold-400" />
          <span>{event.venue.name}</span>
        </div>
      </div>
    </section>
  );
};
