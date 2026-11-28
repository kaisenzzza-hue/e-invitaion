import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Sparkles, Calendar, Heart } from 'lucide-react';
import { TimelineEvent } from '../types';

interface EventTimelineProps {
  events: TimelineEvent[];
}

export const EventTimeline: React.FC<EventTimelineProps> = ({ events }) => {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-4xl mx-auto relative select-none overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,500px)] h-[min(90vw,500px)] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-16 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-4 sm:mb-5 shadow-sm backdrop-blur-sm">
          <Calendar className="w-3.5 h-3.5 text-gold-400" />
          <span>Program of Events</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>

        <h2 className="font-moulpali text-2xl min-[380px]:text-3xl sm:text-4xl md:text-[42px] text-gold-gradient tracking-normal leading-relaxed sm:leading-loose pt-1 pb-2 mb-2 sm:mb-4 drop-shadow">
          កម្មវិធីសិរីមង្គល
        </h2>
        <p className="font-script text-2xl sm:text-3xl md:text-4xl text-gold-300 font-normal tracking-wide pt-1 pb-1">
          Wedding Schedule &amp; Program
        </p>

        <div className="flex items-center justify-center gap-3 my-4 sm:my-6 text-gold-500/60">
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
          <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>

        <p className="font-khmer-serif italic text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed mt-2">
          សូមគោរពអញ្ជើញចូលរួមតាមពេលវេលា និងកម្មវិធីដូចខាងក្រោម
        </p>
      </div>

      {/* Timeline List */}
      <div className="relative pl-5 sm:pl-10 border-l-2 border-gold-400/40 space-y-6 sm:space-y-10 z-10">
        {events.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative group"
          >
            {/* Timeline node icon */}
            <div className="absolute -left-[27px] sm:-left-[47px] top-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-royal-950 border-2 border-gold-400 flex items-center justify-center shadow-lg shadow-gold-500/30 group-hover:scale-110 transition-transform">
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-gold-400" />
            </div>

            {/* Event Content Card (Borderless) */}
            <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-royal-950/65 hover:bg-royal-950/85 transition-all duration-300 shadow-xl backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-gold-500/15 text-gold-300 border border-gold-400/30">
                  <Clock className="w-3.5 h-3.5 text-gold-400" />
                  <span className="font-khmer">{item.khmerTime || item.time}</span>
                  <span className="text-gold-400/60 font-normal">({item.time})</span>
                </span>

                {item.location && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-gold-400" />
                    <span>{item.location}</span>
                  </span>
                )}
              </div>

              {/* Khmer Event Title */}
              <h3 className="font-moulpali text-base sm:text-xl text-gold-100 group-hover:text-gold-300 transition-colors tracking-normal leading-relaxed">
                {item.khmerTitle || item.title}
              </h3>

              {/* English Sub-title */}
              {item.khmerTitle && (
                <p className="font-serif text-xs sm:text-sm text-gold-300/80 italic mt-0.5">
                  {item.title}
                </p>
              )}

              {/* Khmer Description */}
              {item.khmerDescription && (
                <p className="font-khmer text-xs sm:text-sm text-slate-200 mt-2 leading-relaxed">
                  {item.khmerDescription}
                </p>
              )}

              {/* English Description */}
              <p className="text-[11px] sm:text-xs text-slate-400 font-sans mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
