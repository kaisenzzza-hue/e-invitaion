import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Send, CheckCircle2, User, Users, Phone, MessageSquareQuote } from 'lucide-react';
import { rsvpService } from '../services/rsvpService';
import { RSVPSubmission } from '../types';

interface RSVPFormProps {
  initialGuestName?: string;
  onSubmitted?: (submission: RSVPSubmission) => void;
}

export const RSVPForm: React.FC<RSVPFormProps> = ({ initialGuestName, onSubmitted }) => {
  const [guestName, setGuestName] = useState<string>(
    initialGuestName ? decodeURIComponent(initialGuestName) : ''
  );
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
    <section className="py-16 px-4 max-w-2xl mx-auto" id="rsvp">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-3">
          <Heart className="w-3.5 h-3.5 text-gold-400 fill-gold-400/40" />
          <span>RSVP</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gold-gradient">
          Will You Join Us?
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 font-sans">
          Kindly RSVP by confirming your attendance below
        </p>
      </div>

      <div className="rounded-3xl p-6 sm:p-8 bg-royal-950/80 gold-border-glow shadow-2xl backdrop-blur-md">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-gold-500/15 border-2 border-gold-400 flex items-center justify-center mx-auto text-gold-300">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-gold-200">
              Thank You, {guestName}!
            </h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              {attending === 'yes'
                ? "Your response has been warmly received. We can't wait to celebrate this special milestone together!"
                : "Thank you for letting us know. You will be missed, and we hold your warm wishes in our hearts."}
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-gold-400 underline underline-offset-4 hover:text-gold-200 transition-colors mt-4"
            >
              Update your response
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Attendance Toggle */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAttending('yes')}
                className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                  attending === 'yes'
                    ? 'bg-gradient-to-r from-gold-500/20 to-gold-400/20 border-gold-400 text-gold-200 shadow-md shadow-gold-500/10'
                    : 'bg-slate-900/60 border-slate-700/60 text-slate-400 hover:border-slate-600'
                }`}
              >
                Joyfully Accepts
              </button>
              <button
                type="button"
                onClick={() => setAttending('no')}
                className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                  attending === 'no'
                    ? 'bg-gradient-to-r from-rose-500/20 to-rose-400/20 border-rose-400 text-rose-200 shadow-md'
                    : 'bg-slate-900/60 border-slate-700/60 text-slate-400 hover:border-slate-600'
                }`}
              >
                Regretfully Declines
              </button>
            </div>

            {/* Guest Name */}
            <div>
              <label className="block text-xs font-serif uppercase tracking-wider text-gold-300/80 mb-1.5">
                Your Full Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4 text-gold-400/60" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g. លោក និងលោកស្រី / Mr. &amp; Mrs."
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-gold-500/30 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-gold-400 text-sm transition-colors"
                />
              </div>
            </div>

            {attending === 'yes' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Number of Guests */}
                <div>
                  <label className="block text-xs font-serif uppercase tracking-wider text-gold-300/80 mb-1.5">
                    Number of Attendees
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Users className="w-4 h-4 text-gold-400/60" />
                    </div>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-gold-500/30 text-slate-100 focus:outline-none focus:border-gold-400 text-sm transition-colors appearance-none"
                    >
                      <option value={1}>1 Guest (Just Me)</option>
                      <option value={2}>2 Guests (With Partner)</option>
                      <option value={3}>3 Guests (Family)</option>
                      <option value={4}>4 Guests (Family)</option>
                      <option value={5}>5+ Guests</option>
                    </select>
                  </div>
                </div>

                {/* Contact Phone (Optional) */}
                <div>
                  <label className="block text-xs font-serif uppercase tracking-wider text-gold-300/80 mb-1.5">
                    Phone / Telegram (Optional)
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
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-gold-500/30 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-gold-400 text-sm transition-colors"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Wishes & Blessings */}
            <div>
              <label className="block text-xs font-serif uppercase tracking-wider text-gold-300/80 mb-1.5">
                Send Wishes &amp; Blessings to the Couple
              </label>
              <div className="relative">
                <div className="absolute top-3.5 left-3.5 pointer-events-none text-slate-400">
                  <MessageSquareQuote className="w-4 h-4 text-gold-400/60" />
                </div>
                <textarea
                  rows={3}
                  placeholder="Share a heartfelt message or congratulation..."
                  value={wishes}
                  onChange={(e) => setWishes(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-gold-500/30 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-gold-400 text-sm transition-colors resize-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-xl font-serif font-bold text-royal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:brightness-110 shadow-lg shadow-gold-500/25 transition-all flex items-center justify-center gap-2 text-sm sm:text-base disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Confirming...' : 'Submit RSVP & Wishes'}</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
