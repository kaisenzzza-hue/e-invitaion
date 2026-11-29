import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Send, CheckCircle2, User, Users, Phone, MessageSquareQuote, Sparkles } from 'lucide-react';
import { rsvpService } from '../services/rsvpService';
import { RSVPSubmission } from '../types';
import { KhmerCardOrnaments } from './KhmerCardOrnaments';

interface RSVPFormProps {
  initialGuestName?: string;
  onSubmitted?: (submission: RSVPSubmission) => void;
}

export const RSVPForm: React.FC<RSVPFormProps> = ({ initialGuestName, onSubmitted }) => {
  const [guestName, setGuestName] = useState<string>(initialGuestName || '');

  useEffect(() => {
    if (initialGuestName) {
      setGuestName(initialGuestName);
    }
  }, [initialGuestName]);
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState<number>(1);
  const [phone, setPhone] = useState<string>('');
  const [wishes, setWishes] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    setIsSubmitting(true);

    try {
      const result = await rsvpService.submit({
        guestName: guestName.trim(),
        attending,
        guestCount: attending === 'yes' ? guestCount : 0,
        phone: phone.trim() || undefined,
        wishes: wishes.trim() || undefined,
      });

      // Launch joyful celebratory confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#daa764', '#fdf4dc', '#c58a3a', '#ffffff']
      });

      setSubmitted(true);
      if (onSubmitted) onSubmitted(result);
    } catch (err) {
      console.error("Error submitting RSVP", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 pl-4 pr-7 sm:px-8 max-w-2xl mx-auto relative select-none" id="rsvp">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,480px)] h-[min(90vw,480px)] bg-[radial-gradient(circle,rgba(218,167,100,0.14)_0%,transparent_70%)] rounded-full" />
      </div>

      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-14 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-4 sm:mb-5 shadow-sm md:backdrop-blur-sm">
          <Heart className="w-3.5 h-3.5 text-gold-400 fill-gold-400/40" />
          <span>Wedding RSVP</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>

        <h2 className="font-moulpali text-2xl min-[380px]:text-3xl sm:text-4xl md:text-[42px] text-gold-gradient tracking-normal leading-relaxed sm:leading-loose pt-1 pb-2 mb-2 sm:mb-4 drop-shadow">
          បញ្ជាក់វត្តមានចូលរួម
        </h2>
        <p className="font-script text-2xl sm:text-3xl md:text-4xl text-gold-300 font-normal tracking-wide pt-1 pb-1">
          Will You Join Us?
        </p>

        <div className="flex items-center justify-center gap-3 my-4 sm:my-6 text-gold-500/60">
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
          <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>

        <p className="font-khmer-serif italic text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed mt-2">
          សូមមេត្តាបំពេញព័ត៌មានខាងក្រោមដើម្បីឱ្យយើងខ្ញុំរៀបចំទទួលបដិសណ្ឋារកិច្ចឱ្យបានសមរម្យ
        </p>
      </div>

      <div data-vine-anchor className="khmer-rsvp-card p-6 sm:p-8 md:p-9 md:backdrop-blur-md relative z-10">
        <span className="vine-section-eyelet" aria-hidden="true" />
        <KhmerCardOrnaments side="right" />
        <div className="relative z-[2]">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-gold-500/15 border-2 border-gold-400 flex items-center justify-center mx-auto text-gold-300">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-moulpali text-xl sm:text-2xl text-gold-200 tracking-normal leading-relaxed">
              សូមអរគុណ, {guestName}!
            </h3>
            <p className="font-serif text-sm text-gold-300/80 italic">
              Thank You, {guestName}!
            </p>
            <p className="font-khmer text-xs sm:text-sm text-slate-200 max-w-md mx-auto leading-relaxed">
              {attending === 'yes'
                ? "ការបញ្ជាក់វត្តមានរបស់លោកអ្នកត្រូវបានកត់ត្រាដោយក្តីសោមនស្សរីករាយ។ យើងខ្ញុំទន្ទឹងរង់ចាំជួបលោកអ្នកក្នុងថ្ងៃសិរីមង្គលនេះ!"
                : "សូមអរគុណសម្រាប់ការជូនដំណឹង។ យើងខ្ញុំសូមរក្សានូវក្តីស្រឡាញ់ និងការគោរពរាប់អានជានិច្ច។"}
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-gold-400 underline underline-offset-4 hover:text-gold-200 transition-colors mt-4 cursor-pointer"
            >
              កែប្រែចម្លើយឡើងវិញ (Update response)
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Attendance Toggle */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAttending('yes')}
                className={`py-3 px-3 sm:px-4 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  attending === 'yes'
                    ? 'bg-gradient-to-r from-gold-500/25 to-gold-400/20 border-gold-400 text-gold-200 shadow-md shadow-gold-500/15'
                    : 'bg-slate-900/60 border-slate-700/60 text-slate-400 hover:border-slate-600'
                }`}
              >
                <span className="block font-moulpali text-xs sm:text-sm">ចូលរួម</span>
                <span className="block text-[10px] sm:text-xs opacity-80 font-serif">Joyfully Accepts</span>
              </button>
              <button
                type="button"
                onClick={() => setAttending('no')}
                className={`py-3 px-3 sm:px-4 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  attending === 'no'
                    ? 'bg-gradient-to-r from-rose-500/25 to-rose-400/20 border-rose-400 text-rose-200 shadow-md'
                    : 'bg-slate-900/60 border-slate-700/60 text-slate-400 hover:border-slate-600'
                }`}
              >
                <span className="block font-moulpali text-xs sm:text-sm">មិនអាចចូលរួម</span>
                <span className="block text-[10px] sm:text-xs opacity-80 font-serif">Regretfully Declines</span>
              </button>
            </div>

            {/* Guest Name */}
            <div>
              <label className="block text-xs font-serif uppercase tracking-wider text-gold-300/80 mb-1.5">
                ឈ្មោះភ្ញៀវកិត្តិយស / Full Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4 text-gold-400/60" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="ឧទាហរណ៍៖ លោក និងលោកស្រី / Mr. &amp; Mrs."
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-[#e7bd74]/35 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#f4d58d] text-sm transition-colors"
                />
              </div>
            </div>

            {attending === 'yes' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Number of Guests */}
                <div>
                  <label className="block text-xs font-serif uppercase tracking-wider text-gold-300/80 mb-1.5">
                    ចំនួនអ្នកចូលរួម / Guests
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Users className="w-4 h-4 text-gold-400/60" />
                    </div>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-[#e7bd74]/35 text-slate-100 focus:outline-none focus:border-[#f4d58d] text-sm transition-colors appearance-none cursor-pointer"
                    >
                      <option value={1}>1 នាក់ / 1 Guest (Just Me)</option>
                      <option value={2}>2 នាក់ / 2 Guests (With Partner)</option>
                      <option value={3}>3 នាក់ / 3 Guests (Family)</option>
                      <option value={4}>4 នាក់ / 4 Guests (Family)</option>
                      <option value={5}>5 នាក់ឡើងទៅ / 5+ Guests</option>
                    </select>
                  </div>
                </div>

                {/* Contact Phone (Optional) */}
                <div>
                  <label className="block text-xs font-serif uppercase tracking-wider text-gold-300/80 mb-1.5">
                    លេខទូរស័ព្ទ / Phone (Optional)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Phone className="w-4 h-4 text-gold-400/60" />
                    </div>
                    <input
                      type="tel"
                      placeholder="e.g. 012 345 678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-[#e7bd74]/35 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#f4d58d] text-sm transition-colors"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Wishes & Blessings */}
            <div>
              <label className="block text-xs font-serif uppercase tracking-wider text-gold-300/80 mb-1.5">
                ពាក្យជូនពរដល់គូស្វាមីភរិយាថ្មី / Wishes &amp; Blessings
              </label>
              <div className="relative">
                <div className="absolute top-3.5 left-3.5 pointer-events-none text-slate-400">
                  <MessageSquareQuote className="w-4 h-4 text-gold-400/60" />
                </div>
                <textarea
                  rows={3}
                  placeholder="សរសេរពាក្យជូនពរនៅទីនេះ / Write your heartfelt message..."
                  value={wishes}
                  onChange={(e) => setWishes(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-[#e7bd74]/35 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#f4d58d] text-sm transition-colors resize-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 sm:px-6 rounded-xl font-moulpali font-normal text-royal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:brightness-110 shadow-lg shadow-gold-500/25 transition-all flex items-center justify-center gap-2 text-xs sm:text-base disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'កំពុងបញ្ជាក់...' : 'បញ្ជាក់វត្តមាន • Submit RSVP'}</span>
            </button>
          </form>
        )}
        </div>
      </div>
    </section>
  );
};
