import React, { useState } from 'react';
import { Gift, QrCode, Copy, Check, Sparkles, Heart } from 'lucide-react';
import { BankAccount } from '../types';

interface GiftRegistryModalProps {
  accounts: BankAccount[];
}

export const GiftRegistryModal: React.FC<GiftRegistryModalProps> = ({ accounts }) => {
  const [copiedBank, setCopiedBank] = useState<string | null>(null);

  const handleCopy = (accountNumber: string, bankName: string) => {
    navigator.clipboard.writeText(accountNumber);
    setCopiedBank(bankName);
    setTimeout(() => setCopiedBank(null), 2500);
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-4xl mx-auto text-center relative select-none overflow-hidden" id="gifts">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,500px)] h-[min(90vw,500px)] bg-[radial-gradient(circle,rgba(218,167,100,0.14)_0%,transparent_70%)] rounded-full pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-16 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-4 sm:mb-5 shadow-sm md:backdrop-blur-sm">
          <Gift className="w-3.5 h-3.5 text-gold-400" />
          <span>Wedding Blessing</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </div>

        <h2 className="font-moulpali text-2xl min-[380px]:text-3xl sm:text-4xl md:text-[42px] text-gold-gradient tracking-normal leading-relaxed sm:leading-loose pt-1 pb-2 mb-2 sm:mb-4 drop-shadow">
          ចំណងដៃអាពាហ៍ពិពាហ៍
        </h2>
        <p className="font-script text-2xl sm:text-3xl md:text-4xl text-gold-300 font-normal tracking-wide pt-1 pb-1">
          Send Your Blessings
        </p>

        <div className="flex items-center justify-center gap-3 my-4 sm:my-6 text-gold-500/60">
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
          <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
          <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>

        <p className="font-khmer-serif italic text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed mt-2">
          វត្តមានដ៏ថ្លៃថ្លារបស់លោកអ្នក គឺជាកាដូដ៏មានតម្លៃបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកមានបំណងជូនពរជាចំណងដៃឌីជីថល អាចផ្ទេរតាមគណនីខាងក្រោម៖
        </p>
      </div>

      <div data-vine-anchor className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto relative z-10 pt-3">
        <span className="vine-section-eyelet vine-section-eyelet-rail" aria-hidden="true" />
        {accounts.map((bank, index) => (
          <div
            key={index}
            className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-royal-950/90 md:bg-royal-950/80 border border-gold-500/25 gold-border-glow shadow-xl md:backdrop-blur-md flex flex-col items-center justify-between text-center transform transition-transform hover:-translate-y-1"
          >
            <div className="w-full">
              <span className="inline-block px-3.5 py-1 rounded-xl bg-gold-500/15 border border-gold-400/30 text-gold-300 text-xs font-semibold mb-3">
                {bank.bankName}
              </span>

              {bank.qrCodeUrl && (
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto p-3 bg-white rounded-2xl shadow-lg my-3 flex items-center justify-center border border-gold-400/40">
                  <img
                    src={bank.qrCodeUrl}
                    alt={`${bank.bankName} QR Code`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="p-1 rounded-full bg-white shadow-md">
                      <QrCode className="w-5 h-5 text-royal-900" />
                    </div>
                  </div>
                </div>
              )}

              <p className="text-[11px] uppercase tracking-wider text-slate-400 mt-2 font-sans">ឈ្មោះគណនី / Account Name</p>
              <p className="text-sm sm:text-base font-serif font-bold text-gold-200 mt-0.5">{bank.accountName}</p>

              <p className="text-[11px] uppercase tracking-wider text-slate-400 mt-2 font-sans">លេខគណនី / Account Number</p>
              <p className="text-base sm:text-lg font-mono font-bold text-slate-100 tracking-wide mt-0.5">{bank.accountNumber}</p>
            </div>

            <button
              onClick={() => handleCopy(bank.accountNumber, bank.bankName)}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-gold-500/30 text-gold-200 text-xs font-medium hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
            >
              {copiedBank === bank.bankName ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>បានចម្លងលេខគណនី!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-gold-400" />
                  <span>ចម្លងលេខគណនី (Copy Number)</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
