import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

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
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto text-center">
      <p className="text-xs tracking-[0.25em] uppercase text-gold-400/80 font-sans mb-2">
        Counting Down To The Big Day
      </p>
      <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-gold-gradient mb-8">
        Until We Say "I Do"
      </h2>

      <div className="grid grid-cols-4 gap-2 sm:gap-6 max-w-xl mx-auto">
        {units.map((unit, idx) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col items-center justify-center p-3 sm:p-5 rounded-2xl bg-royal-950/80 gold-border-glow shadow-xl backdrop-blur-sm"
          >
            <span className="text-2xl sm:text-4xl md:text-5xl font-serif font-bold text-gold-gradient tabular-nums">
              {unit.value.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400 font-sans mt-1">
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
