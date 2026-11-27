import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Heart, Sparkles } from 'lucide-react';
import { RSVPSubmission } from '../types';

interface GuestbookWallProps {
  wishes: RSVPSubmission[];
}

export const GuestbookWall: React.FC<GuestbookWallProps> = ({ wishes }) => {
  // Filter only items with messages
  const itemsWithMessage = wishes.filter(w => w.wishes && w.wishes.trim().length > 0);

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span>Warmest Blessings</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gold-gradient">
          Guestbook &amp; Wishes
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 font-sans">
          Loving notes from our beloved families and friends
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {itemsWithMessage.map((item, idx) => (
          <motion.div
            key={item.id || idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (idx % 6) * 0.08 }}
            className="p-5 rounded-2xl bg-royal-950/70 border border-gold-500/20 shadow-md backdrop-blur-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3 text-gold-400/60">
                <MessageSquare className="w-4 h-4 text-gold-400" />
                <Heart className="w-3.5 h-3.5 text-gold-500 fill-gold-500/30" />
              </div>
              <p className="text-xs sm:text-sm text-slate-200 font-sans italic leading-relaxed">
                "{item.wishes}"
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs font-serif font-semibold text-gold-300">
                {item.guestName}
              </span>
              <span className="text-[10px] text-slate-500">
                {new Date(item.submittedAt).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
