import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, MapPin, Calendar } from 'lucide-react';
import { InvitationConfig } from '../types';

interface EventDetailsSectionProps {
  config: InvitationConfig;
  guestName?: string;
}

export const EventDetailsSection: React.FC<EventDetailsSectionProps> = ({ config, guestName }) => {
  const { couple, event } = config;

  return (
    <section id="details" className="py-16 px-4 max-w-4xl mx-auto text-center">
      {/* Decorative Golden Divider */}
      <div className="flex items-center justify-center gap-3 my-6 text-gold-500/60">
        <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
        <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
        <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
      </div>

      {/* Guest Personalized Banner */}
      {guestName && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-200 text-xs sm:text-sm font-khmer backdrop-blur-sm shadow-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span>សូមគោរពអញ្ជើញ <strong>{decodeURIComponent(guestName)}</strong></span>
        </motion.div>
      )}

      {/* Ornate Couple Names in Khmer Font */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="my-3 flex items-center justify-center gap-4 sm:gap-8"
      >
        <span className="font-moul text-3xl sm:text-5xl text-gold-200 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
          {couple.groom.khmerName.split(' ')[1] || couple.groom.khmerName}
        </span>
        <span className="text-gold-400 text-2xl sm:text-3xl">💍</span>
        <span className="font-moul text-3xl sm:text-5xl text-gold-200 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
          {couple.bride.khmerName.split(' ')[1] || couple.bride.khmerName}
        </span>
      </motion.div>

      {/* English Full Names Banner */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-lg sm:text-2xl font-serif font-bold tracking-[0.2em] sm:tracking-[0.3em] text-gold-gradient uppercase drop-shadow mb-4"
      >
        {couple.groom.name} &nbsp;💍&nbsp; {couple.bride.name}
      </motion.h2>

      {/* Cordially Invites (សូមគោរពអញ្ជើញ) */}
      <p className="font-khmer text-xs sm:text-sm text-gold-300/80 max-w-xl mx-auto mb-6 leading-relaxed">
        {event.khmerSubtitle}
      </p>

      {/* 4 DATE BOXES */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto my-6"
      >
        {/* Day */}
        <div className="flex flex-col items-center justify-center py-3 px-2 rounded-2xl bg-royal-950/80 border border-gold-400/30 backdrop-blur-md shadow-lg">
          <span className="text-xs text-gold-400/80 font-khmer">ថ្ងៃ</span>
          <span className="text-sm sm:text-base font-khmer font-bold text-gold-100 mt-1">សុក្រ</span>
        </div>

        {/* Date */}
        <div className="flex flex-col items-center justify-center py-3 px-2 rounded-2xl bg-royal-950/80 border border-gold-400/30 backdrop-blur-md shadow-lg">
          <span className="text-xs text-gold-400/80 font-khmer">ទី</span>
          <span className="text-xl sm:text-2xl font-khmer font-bold text-gold-100 mt-1">២០</span>
        </div>

        {/* Month */}
        <div className="flex flex-col items-center justify-center py-3 px-2 rounded-2xl bg-royal-950/80 border border-gold-400/30 backdrop-blur-md shadow-lg">
          <span className="text-xs text-gold-400/80 font-khmer">ខែ</span>
          <span className="text-sm sm:text-base font-khmer font-bold text-gold-100 mt-1">វិច្ឆិកា</span>
        </div>

        {/* Year */}
        <div className="flex flex-col items-center justify-center py-3 px-2 rounded-2xl bg-royal-950/80 border border-gold-400/30 backdrop-blur-md shadow-lg">
          <span className="text-xs text-gold-400/80 font-khmer">ឆ្នាំ</span>
          <span className="text-sm sm:text-base font-khmer font-bold text-gold-100 mt-1">២០២៦</span>
        </div>
      </motion.div>

      {/* Lunar Date Notice */}
      <p className="font-khmer text-xs sm:text-sm text-slate-300 max-w-lg mx-auto drop-shadow mb-2">
        {event.lunarDate}
      </p>

      {/* Venue Pill Highlights */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-4">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/70 border border-gold-500/20 text-gold-200 text-xs sm:text-sm">
          <Calendar className="w-4 h-4 text-gold-400" />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/70 border border-gold-500/20 text-gold-200 text-xs sm:text-sm">
          <MapPin className="w-4 h-4 text-gold-400" />
          <span>{event.venue.khmerName}</span>
        </div>
      </div>
    </section>
  );
};
