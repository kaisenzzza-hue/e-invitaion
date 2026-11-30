import React, { useState } from 'react';
import { Calendar, ChevronUp, Heart, Download, Share2, Check } from 'lucide-react';
import { InvitationConfig } from '../types';
import { scrollTo } from '../lib/smoothScroll';
import { downloadWeddingIcs, getGoogleCalendarUrl } from '../lib/calendar';
import { useLanguage } from '../i18n/LanguageContext';

const diamondDividerUrl = import.meta.env.BASE_URL + 'elements/gold-diamond-divider-line.webp';

interface FooterProps {
  config: InvitationConfig;
}

export const Footer: React.FC<FooterProps> = ({ config }) => {
  const { couple, event } = config;
  const { lang } = useLanguage();
  const [shared, setShared] = useState(false);

  const handleAddToGoogleCalendar = () => {
    window.open(getGoogleCalendarUrl(config), '_blank', 'noopener,noreferrer');
  };

  const handleShareInvite = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}`;
    const shareTitle = `${couple.groom.name} & ${couple.bride.name} Wedding`;
    const shareText = `${event.khmerTitle} — ${event.khmerDate} (${event.venue.khmerName})`;

    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch {
        // User cancelled or share unavailable; fallback to copy
      }
    }

    navigator.clipboard.writeText(shareUrl);
    setShared(true);
    setTimeout(() => setShared(false), 2500);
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

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleAddToGoogleCalendar}
            className="khmer-calendar-btn inline-flex items-center gap-2 px-5 py-3 rounded-full text-gold-100 text-xs sm:text-sm font-serif cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#e7bd74]" />
            <span>{lang === 'kh' ? 'Google Calendar' : 'Add to Google Calendar'}</span>
          </button>

          <button
            onClick={() => downloadWeddingIcs(config)}
            className="khmer-calendar-btn inline-flex items-center gap-2 px-5 py-3 rounded-full text-gold-100 text-xs sm:text-sm font-serif cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#e7bd74]" />
            <span>{lang === 'kh' ? 'Apple / Outlook (.ics)' : 'Download .ICS'}</span>
          </button>

          <button
            onClick={handleShareInvite}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#e7bd74]/40 bg-royal-950/75 text-gold-200 hover:border-[#f4d58d] hover:text-white text-xs sm:text-sm font-serif transition-all cursor-pointer"
          >
            {shared ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>{lang === 'kh' ? 'បានចម្លងតំណ!' : 'Link Copied!'}</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-[#e7bd74]" />
                <span>{lang === 'kh' ? 'ចែករំលែកធៀបការ' : 'Share Invitation'}</span>
              </>
            )}
          </button>
        </div>

        {/* Couple & Blessing block framed inside the closing botanical vine heart */}
        <div
          data-vine-heart-anchor
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[540px] pt-24 pb-16 px-8 sm:pt-28 sm:pb-20 sm:px-20 bg-[radial-gradient(ellipse_at_center,rgba(231,189,116,0.09)_0%,transparent_66%)]"
        >
          <div className="space-y-2 sm:space-y-2.5">
            {/* Khmer Couple Names */}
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

            {/* Polite message */}
            <p className="font-khmer text-[11px] sm:text-xs text-slate-300 max-w-[195px] sm:max-w-[270px] mx-auto leading-relaxed pt-0.5">
              {lang === 'kh'
                ? 'សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះវត្តមាន និងពាក្យជូនពរដ៏វិសេសវិសាលរបស់លោកអ្នក!'
                : 'Thank you from the bottom of our hearts for your presence, love, and warm blessings!'}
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
          <span>{lang === 'kh' ? 'ឡើងទៅលើវិញ • Back to Top' : 'Back to Top'}</span>
          <ChevronUp className="w-4 h-4 text-[#e7bd74]" />
        </button>
      </div>
    </footer>
  );
};
