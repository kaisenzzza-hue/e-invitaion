import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, Globe, ChevronDown, X, Sparkles, ScrollText } from 'lucide-react';
import { InvitationConfig } from '../types';

interface FirstPageHeroProps {
  config: InvitationConfig;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  onScrollDown: () => void;
  onOpenScrollModal: () => void;
  guestName?: string;
}

export const FirstPageHero: React.FC<FirstPageHeroProps> = ({
  config,
  isPlayingMusic,
  onToggleMusic,
  onScrollDown,
  onOpenScrollModal,
  guestName,
}) => {
  const [lang, setLang] = useState<'kh' | 'en'>('kh');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { couple, event } = config;

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'kh' ? 'en' : 'kh'));
  };

  const menuItems = [
    { label: lang === 'kh' ? 'ទំព័រដើម' : 'Home', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    { label: lang === 'kh' ? 'បើកធៀបការបាលី (Pop-up)' : 'Open Scroll (Pop-up)', action: onOpenScrollModal },
    { label: lang === 'kh' ? 'រាប់ថយក្រោយ' : 'Countdown', href: '#countdown' },
    { label: lang === 'kh' ? 'កម្មវិធីមង្គលការ' : 'Schedule', href: '#timeline' },
    { label: lang === 'kh' ? 'ទីតាំងកម្មវិធី' : 'Location', href: '#location' },
    { label: lang === 'kh' ? 'ឆ្លើយតបការចូលរួម (RSVP)' : 'RSVP', href: '#rsvp' },
    { label: lang === 'kh' ? 'ចងដៃជូនពរ' : 'Gift Registry', href: '#gifts' },
  ];

  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#070b14] select-none">
      {/* LUXURY DARK BACKGROUND (No image - ready for future image replacement) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Deep ambient dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060911] via-[#0b101d] to-[#05080f]" />
        
        {/* Warm golden radial aura in center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[550px] sm:h-[750px] bg-gradient-to-r from-gold-500/12 via-gold-400/8 to-transparent rounded-full blur-[140px]" />
        
        {/* Subtle decorative gold corner flourishes */}
        <div className="absolute top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-gold-400/20 rounded-tl-xl" />
        <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-gold-400/20 rounded-tr-xl" />
        <div className="absolute bottom-6 left-6 w-16 h-16 border-b-2 border-l-2 border-gold-400/20 rounded-bl-xl" />
        <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-gold-400/20 rounded-br-xl" />
      </div>

      {/* TOP BAR NAVIGATION */}
      <header className="relative z-20 flex items-center justify-between px-4 sm:px-8 py-4 sm:py-6">
        {/* Left: Music Sound Toggle & Couple Monogram */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMusic}
            aria-label="Toggle background music"
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 hover:text-white hover:border-gold-300 backdrop-blur-md transition-all shadow-lg shadow-black/40"
          >
            {isPlayingMusic ? (
              <Volume2 className="w-4 h-4 text-gold-400 animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4 text-gold-400/70" />
            )}
          </button>

          {/* Couple Monogram Header */}
          <span className="font-moul text-xs sm:text-sm text-gold-300 tracking-wide drop-shadow-md hidden min-[360px]:inline-block">
            {couple.monogram}
          </span>
        </div>

        {/* Right: Open Scroll Button, Language Switcher, Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Open Scroll Modal CTA */}
          <button
            onClick={onOpenScrollModal}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-gold-500/20 to-gold-400/20 border border-gold-400/50 text-gold-200 text-xs font-khmer hover:bg-gold-500/30 backdrop-blur-md transition-all shadow-md shadow-gold-500/10"
          >
            <ScrollText className="w-3.5 h-3.5 text-gold-400" />
            <span>{lang === 'kh' ? 'ធៀបការបាលី' : 'View Scroll'}</span>
          </button>

          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 text-xs font-khmer hover:bg-gold-500/15 backdrop-blur-md transition-all"
          >
            <Globe className="w-3.5 h-3.5 text-gold-400" />
            <span className="font-medium">{lang === 'kh' ? 'ខ្មែរ / EN' : 'EN / ខ្មែរ'}</span>
          </button>

          {/* Mobile Menu Drawer Button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 text-xs font-khmer hover:bg-gold-500/15 backdrop-blur-md transition-all"
          >
            <Menu className="w-3.5 h-3.5 text-gold-400" />
            <span className="font-medium">{lang === 'kh' ? 'ម៉ឺនុយ' : 'Menu'}</span>
          </button>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex justify-end"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 sm:w-80 h-full bg-[#0c1220] border-l border-gold-500/30 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-gold-500/20">
                  <span className="font-moul text-sm text-gold-gradient">
                    {couple.monogram}
                  </span>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-1 rounded-full text-gold-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 space-y-2 font-khmer">
                  {menuItems.map((item, idx) => {
                    if (item.action) {
                      return (
                        <button
                          key={idx}
                          onClick={() => {
                            setIsMenuOpen(false);
                            item.action!();
                          }}
                          className="w-full text-left px-4 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-gold-500/15 hover:text-gold-200 border border-transparent hover:border-gold-500/30 transition-all flex items-center justify-between"
                        >
                          <span>{item.label}</span>
                          <Sparkles className="w-3.5 h-3.5 text-gold-400/60" />
                        </button>
                      );
                    }
                    return (
                      <a
                        key={idx}
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="block px-4 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-gold-500/15 hover:text-gold-200 border border-transparent hover:border-gold-500/30 transition-all"
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-gold-500/20 text-center">
                <p className="text-xs text-gold-400/80 font-serif">
                  {couple.groom.name} &amp; {couple.bride.name}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">{event.date}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CENTER HERO CONTENT */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 max-w-2xl mx-auto py-6">
        {/* Guest Personalized Greeting if provided */}
        {guestName && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-200 text-xs font-khmer backdrop-blur-md shadow-md"
          >
            <span>{lang === 'kh' ? 'សូមគោរពអញ្ជើញ' : 'Cordially Invited:'} <strong>{decodeURIComponent(guestName)}</strong></span>
          </motion.div>
        )}

        {/* Golden Lotus Flower Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-2 text-gold-400 filter drop-shadow-[0_4px_12px_rgba(218,167,100,0.5)]"
        >
          <svg className="w-12 h-10 sm:w-14 sm:h-12 mx-auto" viewBox="0 0 100 80" fill="none">
            <path
              d="M50 5 C50 5 62 28 62 48 C62 60 56 68 50 72 C44 68 38 60 38 48 C38 28 50 5 50 5 Z"
              fill="url(#goldGradHero)"
            />
            <path
              d="M50 25 C58 35 78 40 76 56 C74 65 67 70 56 71 C62 63 60 50 50 42 C40 50 38 63 44 71 C33 70 26 65 24 56 C22 40 42 35 50 25 Z"
              fill="url(#goldGradHero)"
              opacity="0.9"
            />
            <path
              d="M50 40 C65 47 88 56 86 68 C84 74 76 77 64 74 C73 70 70 60 50 53 C30 60 27 70 36 74 C24 77 16 74 14 68 C12 56 35 47 50 40 Z"
              fill="url(#goldGradHero)"
              opacity="0.75"
            />
            <defs>
              <linearGradient id="goldGradHero" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff3d1" />
                <stop offset="40%" stopColor="#eec373" />
                <stop offset="80%" stopColor="#c58a3a" />
                <stop offset="100%" stopColor="#ffd88a" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Khmer Royal Title: សិរីសួស្តីអាពាហ៍ពិពាហ៍ */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-moul text-2xl sm:text-4xl md:text-5xl text-gold-gradient tracking-wide mb-1 leading-relaxed drop-shadow-[0_2px_15px_rgba(0,0,0,0.9)]"
        >
          {event.khmerTitle}
        </motion.h1>

        {/* English Subtitle: The Wedding Invitation */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-serif italic text-sm sm:text-base text-gold-300/90 tracking-wider mb-3 drop-shadow"
        >
          {event.title}
        </motion.p>

        {/* Ornate Couple Names in Khmer Font */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="my-2 sm:my-3 flex items-center justify-center gap-3 sm:gap-6"
        >
          <span className="font-moul text-2xl sm:text-4xl text-gold-200 drop-shadow-[0_3px_12px_rgba(0,0,0,0.9)]">
            {couple.groom.khmerName.split(' ')[1] || couple.groom.khmerName}
          </span>
          <span className="text-gold-400 text-lg sm:text-xl">💍</span>
          <span className="font-moul text-2xl sm:text-4xl text-gold-200 drop-shadow-[0_3px_12px_rgba(0,0,0,0.9)]">
            {couple.bride.khmerName.split(' ')[1] || couple.bride.khmerName}
          </span>
        </motion.div>

        {/* English Full Names Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-xs sm:text-sm font-serif font-semibold tracking-[0.15em] sm:tracking-[0.25em] text-slate-100 uppercase drop-shadow mb-3"
        >
          {couple.groom.name} &nbsp;💍&nbsp; {couple.bride.name}
        </motion.div>

        {/* Cordially Invites (សូមគោរពអញ្ជើញ) */}
        <p className="font-khmer text-xs sm:text-sm text-gold-300/80 mb-3 tracking-wide">
          {lang === 'kh' ? 'សូមគោរពអញ្ជើញ' : 'Cordially Invites You'}
        </p>

        {/* 4 DATE BOXES */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-sm sm:max-w-md mx-auto my-2"
        >
          {/* Day */}
          <div className="flex flex-col items-center justify-center py-2 sm:py-2.5 px-1 rounded-xl bg-slate-900/80 border border-gold-400/30 backdrop-blur-md shadow-lg">
            <span className="text-[10px] sm:text-xs text-gold-400/80 font-khmer">
              {lang === 'kh' ? 'ថ្ងៃ' : 'Day'}
            </span>
            <span className="text-xs sm:text-sm font-khmer font-bold text-gold-100 mt-0.5">
              {lang === 'kh' ? 'សុក្រ' : 'Friday'}
            </span>
          </div>

          {/* Date */}
          <div className="flex flex-col items-center justify-center py-2 sm:py-2.5 px-1 rounded-xl bg-slate-900/80 border border-gold-400/30 backdrop-blur-md shadow-lg">
            <span className="text-[10px] sm:text-xs text-gold-400/80 font-khmer">
              {lang === 'kh' ? 'ទី' : 'Date'}
            </span>
            <span className="text-base sm:text-lg font-khmer font-bold text-gold-100 mt-0.5">
              {lang === 'kh' ? '២០' : '20'}
            </span>
          </div>

          {/* Month */}
          <div className="flex flex-col items-center justify-center py-2 sm:py-2.5 px-1 rounded-xl bg-slate-900/80 border border-gold-400/30 backdrop-blur-md shadow-lg">
            <span className="text-[10px] sm:text-xs text-gold-400/80 font-khmer">
              {lang === 'kh' ? 'ខែ' : 'Month'}
            </span>
            <span className="text-xs sm:text-sm font-khmer font-bold text-gold-100 mt-0.5">
              {lang === 'kh' ? 'វិច្ឆិកា' : 'Nov'}
            </span>
          </div>

          {/* Year */}
          <div className="flex flex-col items-center justify-center py-2 sm:py-2.5 px-1 rounded-xl bg-slate-900/80 border border-gold-400/30 backdrop-blur-md shadow-lg">
            <span className="text-[10px] sm:text-xs text-gold-400/80 font-khmer">
              {lang === 'kh' ? 'ឆ្នាំ' : 'Year'}
            </span>
            <span className="text-xs sm:text-sm font-khmer font-bold text-gold-100 mt-0.5">
              {lang === 'kh' ? '២០២៦' : '2026'}
            </span>
          </div>
        </motion.div>

        {/* Lunar Date Notice */}
        <p className="font-khmer text-[11px] sm:text-xs text-slate-300 mt-2 max-w-md drop-shadow">
          {event.lunarDate}
        </p>

        {/* Location Notice */}
        <p className="font-khmer text-[11px] sm:text-xs text-gold-300/90 mt-1 max-w-lg drop-shadow">
          {event.venue.khmerName} • {event.venue.khmerAddress}
        </p>

        {/* PROMINENT MODAL POPUP LAUNCHER BUTTON */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-5"
        >
          <button
            onClick={onOpenScrollModal}
            className="group relative inline-flex items-center gap-2.5 px-7 py-3 rounded-full font-khmer text-xs sm:text-sm font-bold text-royal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 shadow-xl shadow-gold-500/25 hover:shadow-gold-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <ScrollText className="w-4 h-4 text-royal-950 group-hover:rotate-6 transition-transform" />
            <span>{lang === 'kh' ? '📜 បើកទស្សនាធៀបការបាលី' : '📜 Open Royal Scroll Invitation'}</span>
            <span className="absolute -inset-1 rounded-full bg-gold-400/30 animate-pulse pointer-events-none -z-10" />
          </button>
        </motion.div>
      </div>

      {/* BOTTOM SCROLL PROMPT */}
      <footer className="relative z-20 pb-6 sm:pb-8 flex flex-col items-center justify-center">
        <button
          onClick={onScrollDown}
          className="group flex flex-col items-center gap-1.5 text-gold-300/80 hover:text-gold-200 transition-colors focus:outline-none"
        >
          <span className="font-khmer text-xs sm:text-sm tracking-wide drop-shadow">
            {lang === 'kh' ? 'សូមរំកិលចុះ ដើម្បីទស្សនាធៀបការ' : 'Scroll down to view invitation'}
          </span>
          <div className="w-8 h-8 rounded-full bg-slate-900/60 border border-gold-400/30 flex items-center justify-center group-hover:border-gold-300 transition-colors animate-bounce">
            <ChevronDown className="w-4 h-4 text-gold-400" />
          </div>
        </button>
      </footer>
    </section>
  );
};
