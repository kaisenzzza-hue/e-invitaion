import React from 'react';
import { Calendar, ChevronUp, Heart } from 'lucide-react';
import { InvitationConfig } from '../types';
import { scrollTo } from '../lib/smoothScroll';

const diamondDividerUrl = import.meta.env.BASE_URL + 'elements/gold-diamond-divider-line.webp';

interface FooterProps {
  config: InvitationConfig;
}

export const Footer: React.FC<FooterProps> = ({ config }) => {
  const { couple, event } = config;

  const handleAddToCalendar = () => {
    // Generate Google Calendar Link
    const startTime = "20270515T100000Z";
    const endTime = "20270515T160000Z";
    const title = encodeURIComponent(`${couple.groom.name} & ${couple.bride.name} Wedding`);
    const details = encodeURIComponent(`We are thrilled to celebrate our wedding day with you at ${event.venue.name}.`);
    const location = encodeURIComponent(`${event.venue.name}, ${event.venue.address}`);
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}&location=${location}`;
    window.open(googleCalendarUrl, '_blank');
  };

  const scrollToTop = () => {
    scrollTo(0);
  };

  return (
    <footer className="khmer-footer pt-10 sm:pt-14 pb-20 sm:pb-24 px-4 sm:px-6 text-center relative select-none overflow-hidden">
      <div className="max-w-2xl mx-auto space-y-5 sm:space-y-6">
        <img
          src={diamondDividerUrl}
          alt=""
          width={1653}
          height={103}
          decoding="async"
          aria-hidden="true"
          className="w-60 sm:w-80 max-w-[82vw] h-auto mx-auto opacity-80 pointer-events-none"
        />

        <div>
          <button
            onClick={handleAddToCalendar}
            className="khmer-calendar-btn inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 rounded-full text-gold-100 text-xs sm:text-sm font-serif cursor-pointer"
          >
            <span className="text-[9px] leading-none text-[#e7bd74]/85" aria-hidden="true">◆</span>
            <Calendar className="w-4 h-4 text-[#e7bd74]" />
            <span>បន្ថែមទៅប្រតិទិន • Add to Google Calendar</span>
            <span className="text-[9px] leading-none text-[#e7bd74]/85" aria-hidden="true">◆</span>
          </button>
        </div>

        {/* Couple & Blessing block framed inside the closing botanical vine heart */}
        <div
          data-vine-heart-anchor
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[540px] pt-24 pb-16 px-8 sm:pt-28 sm:pb-20 sm:px-20 bg-[radial-gradient(ellipse_at_center,rgba(231,189,116,0.09)_0%,transparent_66%)]"
        >
          <div className="space-y-2 sm:space-y-2.5">
            {/* Khmer Couple Names (extra line-height & padding preserves Moulpali top vowel marks) */}
            <h3 className="font-moulpali text-base min-[380px]:text-lg sm:text-2xl text-gold-gradient tracking-normal leading-[2.1] pt-2 pb-1 drop-shadow">
              {couple.groom.khmerName} 💍 {couple.bride.khmerName}
            </h3>

            {/* English Couple Names */}
            <p className="font-serif font-bold tracking-[0.12em] sm:tracking-[0.22em] text-[10px] sm:text-xs text-gold-300 uppercase">
              {couple.groom.name} &amp; {couple.bride.name}
            </p>

            {/* English Script Subtitle */}
            <p className="font-script text-xl sm:text-2xl text-gold-300 font-normal">
              Forever &amp; Always
            </p>

            {/* Polite Khmer message */}
            <p className="font-khmer text-[11px] sm:text-xs text-slate-300 max-w-[195px] sm:max-w-[270px] mx-auto leading-relaxed pt-0.5">
              សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះវត្តមាន និងពាក្យជូនពរដ៏វិសេសវិសាលរបស់លោកអ្នក!
            </p>
          </div>

          {/* Royal Gold Heart Divider */}
          <div className="flex items-center justify-center gap-3 mt-3.5 text-gold-500/60">
            <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
            <Heart className="w-3.5 h-3.5 text-gold-400 fill-gold-400/40" />
            <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
          </div>
        </div>

        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#e7bd74]/30 bg-royal-950/60 text-xs text-gold-200/80 hover:text-gold-100 hover:border-[#f4d58d]/70 hover:bg-royal-900/70 transition-all cursor-pointer font-serif"
        >
          <span>Back to Top / ឡើងទៅលើវិញ</span>
          <ChevronUp className="w-4 h-4 text-[#e7bd74]" />
        </button>
      </div>
    </footer>
  );
};
