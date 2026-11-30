import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, Heart } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface CountdownTimerProps {
  targetDate: Date;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate }) => {
  const { lang } = useLanguage();
  const calculateTimeLeft = (): TimeLeft => {
    const diff = targetDate.getTime() - new Date().getTime();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: 'Days', khmerLabel: 'ថ្ងៃ', value: timeLeft.days },
    { label: 'Hours', khmerLabel: 'ម៉ោង', value: timeLeft.hours },
    { label: 'Minutes', khmerLabel: 'នាទី', value: timeLeft.minutes },
    { label: 'Seconds', khmerLabel: 'វិនាទី', value: timeLeft.seconds },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-4xl mx-auto text-center relative select-none overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,480px)] h-[min(90vw,480px)] bg-[radial-gradient(circle,rgba(218,167,100,0.14)_0%,transparent_70%)] rounded-full pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-14 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-4 sm:mb-5 shadow-sm md:backdrop-blur-sm">
          <Clock className="w-3.5 h-3.5 text-gold-400" />
          <span>Wedding Countdown</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>

        <h2 className="font-moulpali text-2xl min-[380px]:text-3xl sm:text-4xl md:text-[42px] text-gold-gradient tracking-normal leading-relaxed sm:leading-loose pt-1 pb-2 mb-2 sm:mb-4 drop-shadow">
          {lang === 'kh' ? 'រាប់ថយក្រោយ' : 'Counting Down'}
        </h2>
        <p className="font-script text-2xl sm:text-3xl md:text-4xl text-gold-300 font-normal tracking-wide pt-1 pb-1">
          Until We Say "I Do"
        </p>

        <div className="flex items-center justify-center gap-3 my-4 sm:my-6 text-gold-500/60">
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
          <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>

        <p className="font-khmer-serif italic text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed mt-2">
          {lang === 'kh'
            ? 'រាប់ថយក្រោយឆ្ពោះទៅកាន់ថ្ងៃពិសេស និងវេលាសិរីមង្គលដ៏ពិសិដ្ឋនៃជីវិត'
            : 'Counting down the moments until we celebrate our sacred day together'}
        </p>
      </div>

      {/* Countdown Digits Grid */}
      <div className="grid grid-cols-4 gap-2 min-[380px]:gap-2.5 sm:gap-6 max-w-2xl mx-auto relative z-10">
        {units.map((unit, idx) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="flex flex-col items-center justify-center p-2.5 min-[380px]:p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl bg-royal-950/90 md:bg-royal-950/80 border border-gold-500/30 gold-border-glow shadow-2xl md:backdrop-blur-md transform transition-transform hover:-translate-y-1"
          >
            <span className="text-xl min-[380px]:text-2xl sm:text-4xl md:text-5xl font-serif font-bold text-gold-gradient tabular-nums drop-shadow-md">
              {unit.value.toString().padStart(2, '0')}
            </span>
            <span className="font-moulpali text-[11px] sm:text-xs text-gold-300 mt-1.5 tracking-normal">
              {unit.khmerLabel}
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-sans mt-0.5">
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
