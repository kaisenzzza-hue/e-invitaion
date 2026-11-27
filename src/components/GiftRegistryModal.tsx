import React, { useState } from 'react';
import { Gift, QrCode, Copy, Check } from 'lucide-react';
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
    <section className="py-16 px-4 max-w-3xl mx-auto text-center">
      <div className="mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs tracking-widest uppercase mb-3">
          <Gift className="w-3.5 h-3.5 text-gold-400" />
          <span>Wedding Gift &amp; Blessing</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gold-gradient">
          Send Your Blessings
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-2 font-sans max-w-lg mx-auto leading-relaxed">
          Your presence at our wedding is the greatest gift of all. If you honor us with a monetary gift or blessing, digital accounts are provided below.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {accounts.map((bank, index) => (
          <div
            key={index}
            className="p-6 rounded-3xl bg-royal-950/80 gold-border-glow shadow-xl backdrop-blur-md flex flex-col items-center justify-between text-center"
          >
            <div className="w-full">
              <span className="inline-block px-3 py-1 rounded-lg bg-gold-500/15 border border-gold-400/30 text-gold-300 text-xs font-semibold mb-3">
                {bank.bankName}
              </span>

              {bank.qrCodeUrl && (
                <div className="relative w-44 h-44 mx-auto p-3 bg-white rounded-2xl shadow-md my-3 flex items-center justify-center">
                  <img
                    src={bank.qrCodeUrl}
                    alt={`${bank.bankName} QR Code`}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="p-1 rounded-full bg-white shadow-md">
                      <QrCode className="w-5 h-5 text-royal-900" />
                    </div>
                  </div>
                </div>
              )}

              <p className="text-xs uppercase tracking-wider text-slate-400 mt-2">Account Name</p>
              <p className="text-sm font-serif font-bold text-gold-200">{bank.accountName}</p>

              <p className="text-xs uppercase tracking-wider text-slate-400 mt-2">Account Number</p>
              <p className="text-base font-mono font-semibold text-slate-100">{bank.accountNumber}</p>
            </div>

            <button
              onClick={() => handleCopy(bank.accountNumber, bank.bankName)}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-gold-500/30 text-gold-200 text-xs font-medium hover:bg-slate-800 transition-colors"
            >
              {copiedBank === bank.bankName ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Account Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-gold-400" />
                  <span>Copy Account Number</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
