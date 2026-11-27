import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, Heart } from 'lucide-react';

interface EnvelopeModalProps {
  isOpen: boolean;
  onOpen: () => void;
  guestName?: string;
  groomName: string;
  brideName: string;
}

export const EnvelopeModal: React.FC<EnvelopeModalProps> = ({
  isOpen,
  onOpen,
  guestName,
  groomName,
  brideName,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gradient-to-b from-[#060a12] via-[#0b101d] to-[#04070d] backdrop-blur-xl"
        >
          {/* Subtle background glow */}
          <div className="absolute w-96 h-96 rounded-full bg-gold-500/10 filter blur-[100px] pointer-events-none" />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative w-full max-w-md p-8 text-center bg-slate-900/80 rounded-2xl gold-border-glow shadow-2xl backdrop-blur-md"
          >
            {/* Top decorative badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-6 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase font-medium">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Official Wedding Invitation</span>
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            </div>

            {/* Couple Title */}
            <div className="mb-6 space-y-1">
              <p className="text-xs tracking-[0.25em] uppercase text-gold-400/70 font-sans">
                Together with their families
              </p>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-gold-gradient tracking-wide">
                {groomName} &amp; {brideName}
              </h1>
            </div>

            {/* Envelope Graphic / Card Center */}
            <div className="relative my-8 py-7 px-4 rounded-xl bg-gradient-to-b from-royal-950 to-slate-900 border border-gold-500/20 shadow-inner">
              <div className="text-xs uppercase tracking-widest text-gold-300/60 mb-1">
                Cordially Invited
              </div>
              <div className="text-lg sm:text-xl font-serif font-semibold text-gold-200">
                {guestName ? decodeURIComponent(guestName) : "Honored Guest"}
              </div>
              <div className="mt-3 flex items-center justify-center gap-2 text-gold-500/50 text-xs">
                <span className="w-8 h-[1px] bg-gold-500/30" />
                <Heart className="w-3 h-3 text-gold-400 fill-gold-400/40" />
                <span className="w-8 h-[1px] bg-gold-500/30" />
              </div>
            </div>

            {/* Tap to Open Button (Golden Wax Seal aesthetic) */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpen}
              className="relative w-full group overflow-hidden py-3.5 px-6 rounded-xl font-serif font-semibold text-royal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 shadow-lg shadow-gold-500/25 transition-all duration-300 hover:shadow-gold-500/40 flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5 text-royal-950 transition-transform group-hover:-translate-y-0.5" />
              <span className="tracking-wide text-sm sm:text-base">Open Invitation</span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            </motion.button>

            <p className="mt-4 text-xs text-slate-400 font-sans">
              Tap to unveil invitation with ceremony music
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
