import React, { useState } from 'react';
import { Gift, QrCode, Copy, Check, Sparkles, Heart, Download } from 'lucide-react';
import { BankAccount } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

const diamondClusterUrl = import.meta.env.BASE_URL + 'elements/gold-diamond-cluster.png';
const diamondDividerUrl = import.meta.env.BASE_URL + 'elements/gold-diamond-divider-line.webp';

interface GiftRegistryModalProps {
  accounts: BankAccount[];
}

export const GiftRegistryModal: React.FC<GiftRegistryModalProps> = ({ accounts }) => {
  const { lang } = useLanguage();
  const [copiedBank, setCopiedBank] = useState<string | null>(null);
  const [downloadingBank, setDownloadingBank] = useState<string | null>(null);

  const handleCopy = (accountNumber: string, bankName: string) => {
    navigator.clipboard.writeText(accountNumber);
    setCopiedBank(bankName);
    setTimeout(() => setCopiedBank(null), 2500);
  };

  const handleDownloadQr = async (qrUrl: string, bankName: string, accountName: string) => {
    setDownloadingBank(bankName);
    const filename = `${bankName.replace(/\s+/g, '_')}-${accountName.replace(/\s+/g, '_')}-QR.png`;

    try {
      const response = await fetch(qrUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(qrUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setTimeout(() => setDownloadingBank(null), 1200);
    }
  };

  return (
    <section
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 max-w-4xl mx-auto text-center relative select-none overflow-hidden"
      id="gifts"
    >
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
          {lang === 'kh' ? 'ចំណងដៃអាពាហ៍ពិពាហ៍' : 'Wedding Gift & Blessings'}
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
          {lang === 'kh'
            ? 'វត្តមានដ៏ថ្លៃថ្លារបស់លោកអ្នក គឺជាកាដូដ៏មានតម្លៃបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកមានបំណងជូនពរជាចំណងដៃឌីជីថល អាចស្កេន ឬទាញយក KHQR ខាងក្រោម៖'
            : 'Your presence is the greatest gift of all. Should you wish to bless us digitally, you may scan or save a KHQR code below.'}
        </p>
      </div>

      <div data-vine-anchor className="grid grid-cols-1 sm:grid-cols-2 gap-7 max-w-2xl mx-auto relative z-10 pt-7 sm:pt-6">
        <span className="vine-section-eyelet vine-section-eyelet-rail" aria-hidden="true" />
        {accounts.map((bank, index) => (
          <div
            key={index}
            className="khmer-gift-card relative p-6 sm:p-7 md:backdrop-blur-md flex flex-col items-center justify-between text-center"
          >
            <img
              src={diamondClusterUrl}
              alt=""
              width={220}
              height={103}
              decoding="async"
              aria-hidden="true"
              className="khmer-gift-crest"
            />
            <div className="w-full relative z-[1]">
              <span className="inline-block px-4 py-1 mt-1 rounded-full bg-gold-500/15 border border-[#e7bd74]/40 text-gold-200 text-xs font-semibold tracking-wide mb-3">
                {bank.bankName}
              </span>

              {bank.qrCodeUrl && (
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto p-3 bg-white rounded-2xl shadow-lg my-3 flex items-center justify-center border-2 border-[#e7bd74]/75 ring-1 ring-[#e7bd74]/25 ring-offset-2 ring-offset-[#0d1220]">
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

              <img
                src={diamondDividerUrl}
                alt=""
                width={1653}
                height={103}
                decoding="async"
                aria-hidden="true"
                className="w-36 sm:w-44 h-auto mx-auto my-2 opacity-80 pointer-events-none"
              />

              <p className="text-[11px] uppercase tracking-wider text-slate-400 mt-1 font-sans">
                {lang === 'kh' ? 'ឈ្មោះគណនី / Account Name' : 'Account Name'}
              </p>
              <p className="text-sm sm:text-base font-serif font-bold text-gold-200 mt-0.5">
                {bank.accountName}
              </p>

              <p className="text-[11px] uppercase tracking-wider text-slate-400 mt-2 font-sans">
                {lang === 'kh' ? 'លេខគណនី / Account Number' : 'Account Number'}
              </p>
              <p className="text-base sm:text-lg font-mono font-bold text-slate-100 tracking-wide mt-0.5">
                {bank.accountNumber}
              </p>
            </div>

            <div className="relative z-[1] mt-5 w-full flex flex-col gap-2">
              <button
                onClick={() => handleCopy(bank.accountNumber, bank.bankName)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-[#e7bd74]/40 text-gold-200 text-xs font-medium hover:bg-slate-800 hover:border-[#f4d58d]/70 transition-colors shadow-sm cursor-pointer"
              >
                {copiedBank === bank.bankName ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>{lang === 'kh' ? 'បានចម្លងលេខគណនី!' : 'Copied Account Number!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-gold-400" />
                    <span>{lang === 'kh' ? 'ចម្លងលេខគណនី (Copy)' : 'Copy Account Number'}</span>
                  </>
                )}
              </button>

              {bank.qrCodeUrl && (
                <button
                  onClick={() => handleDownloadQr(bank.qrCodeUrl!, bank.bankName, bank.accountName)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gold-500/10 border border-gold-400/25 text-gold-300 text-xs font-medium hover:bg-gold-500/20 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-gold-400" />
                  <span>
                    {downloadingBank === bank.bankName
                      ? lang === 'kh'
                        ? 'កំពុងទាញយក...'
                        : 'Saving QR...'
                      : lang === 'kh'
                      ? 'ទាញយក QR ទុកស្កេន (Save QR)'
                      : 'Save QR Code'}
                  </span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
