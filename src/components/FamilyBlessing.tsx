import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Heart } from 'lucide-react';
import { InvitationConfig } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface FamilyBlessingProps {
  couple: InvitationConfig['couple'];
}

export const FamilyBlessing: React.FC<FamilyBlessingProps> = ({ couple }) => {
  const { lang } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-2 relative z-10 select-none"
    >
      <div className="khmer-ornate-card p-5 sm:p-7 md:backdrop-blur-md text-center relative">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-[11px] tracking-widest uppercase mb-3">
          <Crown className="w-3.5 h-3.5 text-gold-400" />
          <span>{lang === 'kh' ? 'សមាសភាពគ្រួសារទាំងសងខាង' : 'With the Blessings of Both Families'}</span>
        </div>

        <p className="font-khmer-serif text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed mb-5">
          {lang === 'kh'
            ? 'ដោយមានការអនុញ្ញាត និងពរជ័យដ៏ឧត្តុង្គឧត្តមពីលោកឪពុក អ្នកម្តាយ ទាំងសងខាង'
            : 'Together with their beloved parents, who joyfully invite you to witness this sacred union'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center relative">
          {/* Groom's Parents */}
          <div className="rounded-xl bg-slate-900/60 border border-gold-500/20 px-4 py-3.5">
            <p className="text-[10px] uppercase tracking-widest text-gold-400/85 font-serif mb-1">
              {lang === 'kh' ? 'មាតាបិតាខាងកូនកំលោះ' : "Groom's Parents"}
            </p>
            <p className="font-moulpali text-sm sm:text-base text-gold-100 leading-relaxed">
              {couple.groom.khmerParents || couple.groom.parents}
            </p>
            {couple.groom.parents && (
              <p className="font-serif text-xs text-gold-300/80 italic mt-0.5">
                {couple.groom.parents}
              </p>
            )}
            <p className="font-khmer text-xs text-slate-300 mt-2">
              {lang === 'kh' ? `កូនប្រុស៖ ${couple.groom.khmerName}` : `Son: ${couple.groom.name}`}
            </p>
          </div>

          {/* Center Emblem on Desktop */}
          <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0c1220] border border-gold-400/45 items-center justify-center shadow-lg z-10">
            <Heart className="w-3.5 h-3.5 text-gold-400 fill-gold-400/40" />
          </div>

          {/* Bride's Parents */}
          <div className="rounded-xl bg-slate-900/60 border border-gold-500/20 px-4 py-3.5">
            <p className="text-[10px] uppercase tracking-widest text-gold-400/85 font-serif mb-1">
              {lang === 'kh' ? 'មាតាបិតាខាងកូនក្រមុំ' : "Bride's Parents"}
            </p>
            <p className="font-moulpali text-sm sm:text-base text-gold-100 leading-relaxed">
              {couple.bride.khmerParents || couple.bride.parents}
            </p>
            {couple.bride.parents && (
              <p className="font-serif text-xs text-gold-300/80 italic mt-0.5">
                {couple.bride.parents}
              </p>
            )}
            <p className="font-khmer text-xs text-slate-300 mt-2">
              {lang === 'kh' ? `កូនស្រី៖ ${couple.bride.khmerName}` : `Daughter: ${couple.bride.name}`}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
