import React from 'react';
import { Calendar, ChevronUp, Heart } from 'lucide-react';
import { InvitationConfig } from '../types';
import { scrollTo } from '../lib/smoothScroll';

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
    <footer className="pt-14 sm:pt-20 pb-20 sm:pb-24 px-4 sm:px-6 text-center border-t border-gold-500/20 bg-royal-950/70 relative select-none overflow-hidden">
      <div className="max-w-2xl mx-auto space-y-5 sm:space-y-6">
        <button
          onClick={handleAddToCalendar}
          className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-slate-900 border border-gold-400/40 text-gold-200 text-xs sm:text-sm font-serif hover:bg-gold-500/10 transition-all shadow-lg hover:border-gold-300 cursor-pointer"
        >
          <Calendar className="w-4 h-4 text-gold-400" />
          <span>បន្ថែមទៅប្រតិទិន • Add to Google Calendar</span>
        </button>

        <div className="space-y-2.5 sm:space-y-3 pt-2">
          {/* Khmer Couple Names */}
          <h3 className="font-moulpali text-xl min-[380px]:text-2xl sm:text-3xl text-gold-gradient tracking-normal leading-relaxed drop-shadow">
            {couple.groom.khmerName} 💍 {couple.bride.khmerName}
          </h3>

          {/* English Couple Names */}
          <p className="font-serif font-bold tracking-[0.16em] sm:tracking-[0.25em] text-xs sm:text-sm text-gold-300 uppercase">
            {couple.groom.name} &amp; {couple.bride.name}
          </p>

          {/* English Script Subtitle */}
          <p className="font-script text-2xl sm:text-3xl text-gold-300 font-normal">
            Forever &amp; Always
          </p>

          {/* Polite Khmer message */}
          <p className="font-khmer text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed pt-1">
            សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះវត្តមាន និងពាក្យជូនពរដ៏វិសេសវិសាលរបស់លោកអ្នក!
          </p>
        </div>

        {/* Royal Gold Heart Divider */}
        <div className="flex items-center justify-center gap-3 my-4 text-gold-500/60">
          <span className="w-12 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
          <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
          <span className="w-12 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>

        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-gold-300 transition-colors pt-2 cursor-pointer font-serif"
        >
          <span>Back to Top / ឡើងទៅលើវិញ</span>
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
