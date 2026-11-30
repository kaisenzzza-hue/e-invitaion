import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Link2, Copy, Check, Send, Sparkles, UserPlus } from 'lucide-react';
import { InvitationConfig } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface InviteLinkBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: InvitationConfig;
}

export const InviteLinkBuilderModal: React.FC<InviteLinkBuilderModalProps> = ({
  isOpen,
  onClose,
  config,
}) => {
  const { lang } = useLanguage();
  const [guestInput, setGuestInput] = useState('');
  const [copiedType, setCopiedType] = useState<'link' | 'message' | null>(null);

  const personalizedUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const trimmed = guestInput.trim();
    if (!trimmed) return baseUrl;
    return `${baseUrl}?to=${encodeURIComponent(trimmed)}`;
  }, [guestInput]);

  const inviteMessage = useMemo(() => {
    const nameLabel = guestInput.trim() || (lang === 'kh' ? 'ភ្ញៀវកិត្តិយស' : 'Honored Guest');
    return [
      `💍 សិរីសួស្តីអាពាហ៍ពិពាហ៍ • ${config.couple.groom.khmerName} & ${config.couple.bride.khmerName}`,
      `សូមគោរពអញ្ជើញ ${nameLabel} ចូលរួមជាភ្ញៀវកិត្តិយសក្នុងកម្មវិធីមង្គលការរបស់យើងខ្ញុំ នៅថ្ងៃសៅរ៍ ទី១៥ ខែឧសភា ឆ្នាំ២០២៧ (${config.event.venue.khmerName})។`,
      '',
      `Cordially inviting ${nameLabel} to celebrate the wedding of ${config.couple.groom.name} & ${config.couple.bride.name} on ${config.event.date}.`,
      `📩 បើកធៀបការឌីជីថល / Open Invitation:`,
      personalizedUrl,
    ].join('\n');
  }, [guestInput, lang, config, personalizedUrl]);

  const handleCopy = (value: string, type: 'link' | 'message') => {
    navigator.clipboard.writeText(value);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2200);
  };

  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    personalizedUrl
  )}&text=${encodeURIComponent(
    `សូមគោរពអញ្ជើញ ${guestInput.trim() || 'ភ្ញៀវកិត្តិយស'} ចូលរួមក្នុងថ្ងៃមង្គលការរបស់ ${config.couple.groom.khmerName} & ${config.couple.bride.khmerName} (${config.event.date})`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#0c1220] border border-gold-400/45 shadow-2xl p-5 sm:p-7 relative text-left"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close invite link builder"
              className="absolute top-4 right-4 p-1.5 rounded-full text-gold-400 hover:text-white hover:bg-slate-800/80 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/35 text-gold-300 text-[11px] uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Host Tool • Personalized Invite</span>
            </div>

            <h3 className="font-moulpali text-lg sm:text-xl text-gold-gradient leading-relaxed">
              {lang === 'kh' ? 'បង្កើតតំណភ្ជាប់អញ្ជើញភ្ញៀវ' : 'Create Personalized Guest Link'}
            </h3>
            <p className="font-khmer text-xs text-slate-300 mt-1 leading-relaxed">
              {lang === 'kh'
                ? 'វាយឈ្មោះភ្ញៀវ ដើម្បីឱ្យឈ្មោះបង្ហាញលើធៀបការ និងបំពេញជាស្រេចក្នុង RSVP។'
                : 'Enter a guest name so it appears on the royal plaque and pre-fills their RSVP.'}
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-serif uppercase tracking-wider text-gold-300/80 mb-1.5">
                  {lang === 'kh' ? 'ឈ្មោះភ្ញៀវ / Guest Name' : 'Guest Name'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <UserPlus className="w-4 h-4 text-gold-400/70" />
                  </div>
                  <input
                    type="text"
                    value={guestInput}
                    onChange={(e) => setGuestInput(e.target.value)}
                    placeholder="ឧ. លោក និងលោកស្រី សុខ ដារ៉ា / Mr. & Mrs. Dara"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-gold-400/35 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-gold-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-serif uppercase tracking-wider text-gold-300/80 mb-1.5">
                  {lang === 'kh' ? 'តំណភ្ជាប់ផ្ទាល់ខ្លួន / Generated URL' : 'Generated URL'}
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 px-3 py-2 rounded-xl bg-slate-950/90 border border-slate-700/80 text-xs text-gold-200 font-mono truncate">
                    {personalizedUrl}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalizedUrl, 'link')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold-500/20 border border-gold-400/45 text-gold-200 hover:bg-gold-500/30 text-xs font-medium cursor-pointer flex-shrink-0"
                  >
                    {copiedType === 'link' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5 text-gold-400" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleCopy(inviteMessage, 'message')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-gold-400/40 text-gold-200 hover:bg-slate-800 text-xs font-medium cursor-pointer transition-colors"
                >
                  {copiedType === 'message' ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>{lang === 'kh' ? 'បានចម្លងសារ!' : 'Message Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-gold-400" />
                      <span>{lang === 'kh' ? 'ចម្លងសារអញ្ជើញពេញ' : 'Copy Full Invite Text'}</span>
                    </>
                  )}
                </button>

                <a
                  href={telegramShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 text-royal-950 font-semibold text-xs hover:brightness-110 transition-all shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'kh' ? 'ផ្ញើតាម Telegram' : 'Share via Telegram'}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
