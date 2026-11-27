import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Sparkles } from 'lucide-react';
import { TimelineEvent } from '../types';

interface EventTimelineProps {
  events: TimelineEvent[];
}

export const EventTimeline: React.FC<EventTimelineProps> = ({ events }) => {
  return (
    <section className="py-16 px-4 max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span>Program of Events</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gold-gradient">
          Wedding Schedule
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 font-sans">
          Please join us at the following designated times
        </p>
      </div>

      <div className="relative pl-6 sm:pl-8 border-l-2 border-gold-500/30 space-y-8 sm:space-y-10">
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
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-royal-950 border-2 border-gold-400 flex items-center justify-center shadow-md shadow-gold-500/20 group-hover:scale-110 transition-transform">
              <span className="w-2 h-2 rounded-full bg-gold-400" />
            </div>

            {/* Event Content Card */}
            <div className="p-5 rounded-2xl bg-royal-950/70 border border-gold-500/20 hover:border-gold-400/50 transition-colors shadow-lg backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-gold-500/15 text-gold-300 border border-gold-400/30">
                  <Clock className="w-3.5 h-3.5 text-gold-400" />
                  {item.time}
                </span>

                {item.location && (
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-gold-400" />
                    {item.location}
                  </span>
                )}
              </div>

              <h3 className="text-lg sm:text-xl font-serif font-semibold text-gold-100 group-hover:text-gold-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-sans mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
