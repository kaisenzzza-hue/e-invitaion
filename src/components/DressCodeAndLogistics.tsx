import React from 'react';
import { motion } from 'framer-motion';
import { Shirt, Palette, Phone, Sparkles, Heart, Info } from 'lucide-react';
import { InvitationConfig } from '../types';
import { KhmerCardOrnaments } from './KhmerCardOrnaments';
import { useLanguage } from '../i18n/LanguageContext';

interface DressCodeAndLogisticsProps {
  config: InvitationConfig;
}

export const DressCodeAndLogistics: React.FC<DressCodeAndLogisticsProps> = ({ config }) => {
  const { lang } = useLanguage();
  const { dressCode, coordinators, event } = config;

  if (!dressCode && (!coordinators || coordinators.length === 0)) {
    return null;
  }

  return (
    <section
      id="details"
      className="py-12 sm:py-16 md:py-20 pl-4 pr-7 sm:px-8 max-w-4xl mx-auto relative select-none"
    >
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,500px)] h-[min(90vw,500px)] bg-[radial-gradient(circle,rgba(218,167,100,0.14)_0%,transparent_70%)] rounded-full" />
      </div>

      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-14 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-4 sm:mb-5 shadow-sm md:backdrop-blur-sm">
          <Shirt className="w-3.5 h-3.5 text-gold-400" />
          <span>Guest Guide &amp; Attire</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>

        <h2 className="font-moulpali text-2xl min-[380px]:text-3xl sm:text-4xl md:text-[42px] text-gold-gradient tracking-normal leading-relaxed sm:leading-loose pt-1 pb-2 mb-2 sm:mb-4 drop-shadow">
          {lang === 'kh' ? 'សម្លៀកបំពាក់ និងព័ត៌មានបន្ថែម' : 'Dress Code & Guest Guide'}
        </h2>
        <p className="font-script text-2xl sm:text-3xl md:text-4xl text-gold-300 font-normal tracking-wide pt-1 pb-1">
          Attire, Arrival &amp; Contacts
        </p>

        <div className="flex items-center justify-center gap-3 my-4 sm:my-6 text-gold-500/60">
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
          <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        data-vine-anchor
        className="khmer-ornate-card p-6 sm:p-8 md:backdrop-blur-md relative z-10 space-y-6"
      >
        <span className="vine-section-eyelet" aria-hidden="true" />
        <KhmerCardOrnaments side="left" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-[2]">
          {/* Dress Code & Color Palette */}
          {dressCode && (
            <div className="rounded-xl bg-slate-900/65 border border-gold-500/20 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-2">
                  <Palette className="w-4 h-4 text-gold-400" />
                  <span>{lang === 'kh' ? 'សម្លៀកបំពាក់ចូលរួម' : 'Suggested Attire'}</span>
                </div>
                <h3 className="font-moulpali text-base sm:text-lg text-gold-100 leading-relaxed">
                  {lang === 'kh' ? dressCode.khmerTitle : dressCode.title}
                </h3>

                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-200 font-khmer">
                  <li className="flex items-start gap-2">
                    <span className="text-gold-400 mt-0.5">◆</span>
                    <span>{lang === 'kh' ? dressCode.khmerMorningAttire : dressCode.morningAttire}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-400 mt-0.5">◆</span>
                    <span>{lang === 'kh' ? dressCode.khmerEveningAttire : dressCode.eveningAttire}</span>
                  </li>
                </ul>
              </div>

              {/* Color Swatches */}
              <div className="mt-5 pt-4 border-t border-gold-500/15">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-2.5 font-serif">
                  {lang === 'kh' ? 'ពណ៌ប្រចាំកម្មវិធី / Wedding Palette' : 'Wedding Color Palette'}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {dressCode.palette.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-slate-950/80 border border-gold-500/20"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/30 flex-shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="text-[11px] text-slate-200 font-khmer">
                        {lang === 'kh' ? swatch.khmerName : swatch.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Arrival Info & Day-of Coordinators */}
          <div className="rounded-xl bg-slate-900/65 border border-gold-500/20 p-5 flex flex-col justify-between space-y-4">
            {(event.venue.khmerArrivalNote || event.venue.arrivalNote) && (
              <div>
                <div className="flex items-center gap-2 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-2">
                  <Info className="w-4 h-4 text-gold-400" />
                  <span>{lang === 'kh' ? 'ព័ត៌មានចំណត & ការមកដល់' : 'Arrival & Parking'}</span>
                </div>
                <p className="font-khmer text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {lang === 'kh'
                    ? event.venue.khmerArrivalNote || event.venue.arrivalNote
                    : event.venue.arrivalNote || event.venue.khmerArrivalNote}
                </p>
              </div>
            )}

            {coordinators && coordinators.length > 0 && (
              <div className="pt-3 border-t border-gold-500/15">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-2.5 font-serif">
                  {lang === 'kh' ? 'ទំនាក់ទំនងអ្នកសម្របសម្រួល / Family Contacts' : 'Wedding Day Contacts'}
                </p>
                <div className="space-y-2.5">
                  {coordinators.map((person) => (
                    <div
                      key={person.phone}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-950/75 border border-gold-500/20"
                    >
                      <div>
                        <p className="font-khmer text-xs sm:text-sm text-gold-100 font-medium">
                          {lang === 'kh' ? person.khmerName : person.name}
                        </p>
                        <p className="text-[11px] text-slate-400 font-khmer">
                          {lang === 'kh' ? person.khmerRole : person.role}
                        </p>
                      </div>
                      <a
                        href={`tel:${person.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-500/15 border border-gold-400/35 text-gold-200 hover:bg-gold-500/25 text-xs font-mono transition-colors flex-shrink-0"
                      >
                        <Phone className="w-3 h-3 text-gold-400" />
                        <span>{person.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
