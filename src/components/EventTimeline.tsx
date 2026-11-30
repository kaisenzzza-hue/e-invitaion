import React from 'react';
import { Clock, MapPin, Sparkles, Calendar, Heart, Sun, MoonStar } from 'lucide-react';
import { TimelineEvent } from '../types';
import { KhmerCardOrnaments } from './KhmerCardOrnaments';
import { useLanguage } from '../i18n/LanguageContext';

interface EventTimelineProps {
  events: TimelineEvent[];
}

export const EventTimeline: React.FC<EventTimelineProps> = ({ events }) => {
  const { lang } = useLanguage();
  return (
    <section
      id="timeline"
      className="program-section py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-4xl mx-auto relative select-none"
    >
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,500px)] h-[min(90vw,500px)] bg-[radial-gradient(circle,rgba(218,167,100,0.14)_0%,transparent_70%)] rounded-full" />
      </div>

      {/* Section Header */}
      <div className="program-heading text-center mb-10 sm:mb-16 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-4 sm:mb-5 shadow-sm md:backdrop-blur-sm">
          <Calendar className="w-3.5 h-3.5 text-gold-400" />
          <span>Program of Events</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>

        <h2 className="font-moulpali text-2xl min-[380px]:text-3xl sm:text-4xl md:text-[42px] text-gold-gradient tracking-normal leading-relaxed sm:leading-loose pt-1 pb-2 mb-2 sm:mb-4 drop-shadow">
          {lang === 'kh' ? 'កម្មវិធីសិរីមង្គល' : 'Wedding Program'}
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
          {lang === 'kh'
            ? 'សូមគោរពអញ្ជើញចូលរួមតាមពេលវេលា និងកម្មវិធីដូចខាងក្រោម'
            : 'Please join us throughout the day according to the ceremony schedule below.'}
        </p>
      </div>

      {/* Timeline List */}
      <ol className="program-list relative space-y-6 sm:space-y-9 z-10">
        {events.map((item, idx) => {
          const isEvening = item.time.toUpperCase().includes('PM');
          const stepNumber = String(idx + 1).padStart(2, '0');

          return (
            <li key={item.time + item.title} className="program-event relative group">
              <span className="program-joint" aria-hidden="true" />

              {/* Event Content Card connected to vine via side brass eyelet & gallery-matched Khmer floral frame */}
              <div className="program-card khmer-ornate-card relative px-6 py-5 sm:px-8 sm:py-6 md:backdrop-blur-md">
                <span className="program-eyelet" aria-hidden="true" />
                <KhmerCardOrnaments />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gold-500/15 border border-gold-400/35 text-[10px] font-serif font-bold text-gold-300">
                      {stepNumber}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-gold-500/15 text-gold-200 border border-gold-400/30">
                      <Clock className="w-3.5 h-3.5 text-gold-400" />
                      <span className="font-khmer">{item.khmerTime || item.time}</span>
                      <span className="text-gold-400/70 font-normal">({item.time})</span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900/70 border border-gold-500/20 text-gold-300/80">
                      {isEvening ? (
                        <>
                          <MoonStar className="w-3 h-3 text-gold-300" />
                          <span>Evening</span>
                        </>
                      ) : (
                        <>
                          <Sun className="w-3 h-3 text-amber-300" />
                          <span>Morning</span>
                        </>
                      )}
                    </span>
                  </div>

                  {item.location && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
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
                  <p className="font-serif text-xs sm:text-sm text-gold-300/85 italic mt-0.5">
                    {item.title}
                  </p>
                )}

                {/* Khmer Description */}
                {item.khmerDescription && (
                  <p className="font-khmer text-xs sm:text-sm text-slate-200 mt-2.5 leading-relaxed">
                    {item.khmerDescription}
                  </p>
                )}

                {/* English Description */}
                <p className="text-[11px] sm:text-xs text-slate-400 font-sans mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};
