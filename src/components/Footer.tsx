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
    <footer className="pt-16 pb-20 px-4 text-center border-t border-gold-500/20 bg-royal-950/60 relative">
      <div className="max-w-2xl mx-auto space-y-6">
        <button
          onClick={handleAddToCalendar}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 border border-gold-400/40 text-gold-200 text-xs font-serif hover:bg-gold-500/10 transition-colors shadow-lg"
        >
          <Calendar className="w-4 h-4 text-gold-400" />
          <span>Add Event to Google Calendar</span>
        </button>

        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gold-gradient">
            {couple.groom.name} &amp; {couple.bride.name}
          </h3>
          <p className="font-script text-xl sm:text-2xl text-gold-300 font-normal">
            Forever &amp; Always
          </p>
          <p className="text-xs sm:text-sm text-slate-400 font-khmer">
            We cannot wait to celebrate this special day with you!
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-gold-400/60">
          <span>Made with love</span>
          <Heart className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
          <span>for this wedding celebration</span>
        </div>

        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-gold-300 transition-colors pt-4"
        >
          <span>Back to Top</span>
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
