import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, Globe, ChevronDown, X, Sparkles, Heart, MapPin, ArrowRight, UserCheck } from 'lucide-react';
import { InvitationConfig } from '../types';

interface ScrollFirstScreenProps {
  config: InvitationConfig;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  onScrollDown: () => void;
  guestName?: string;
}

const TOTAL_FRAMES = 193;
const FRAME_PREFIX = '/frames-transparent/scroll-';

// Bounding box cropping parameters across all 193 frames (x: 22..738, y: 225..1145)
// Removes 430px of blank transparent void, increasing effective visual scroll size by >60%
const CROP_SX = 10;
const CROP_SY = 205;
const CROP_SW = 740;
const CROP_SH = 960;

export const ScrollFirstScreen: React.FC<ScrollFirstScreenProps> = ({
  config,
  isPlayingMusic,
  onToggleMusic,
  onScrollDown,
  guestName,
}) => {
  const [lang, setLang] = useState<'kh' | 'en'>('kh');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState<1 | 2>(1);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [currentFrameDisplay, setCurrentFrameDisplay] = useState<number>(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(1);
  const targetFrameRef = useRef<number>(1);
  const animFrameIdRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const { couple, event } = config;

  // LOCK BODY SCROLLING WHILE ON PAGE 1 SO USER CANNOT SCROLL PAST IT
  useEffect(() => {
    if (activePage === 1) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [activePage]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'kh' ? 'en' : 'kh'));
  };

  const getFrameUrl = (index: number) => {
    const padded = index.toString().padStart(3, '0');
    return `${FRAME_PREFIX}${padded}.png`;
  };

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let i = index - 1; i >= 1; i--) {
        const fallback = imagesRef.current[i];
        if (fallback && fallback.complete && fallback.naturalWidth > 0) {
          renderTransparentFrame(ctx, canvas, fallback);
          return;
        }
      }
      return;
    }

    renderTransparentFrame(ctx, canvas, img);
    currentFrameRef.current = index;
    setCurrentFrameDisplay(index);
  }, []);

  const renderTransparentFrame = (
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    img: HTMLImageElement
  ) => {
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    if (canvasWidth === 0 || canvasHeight === 0) return;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Calculate aspect ratio of active cropped content (removes 430px of blank void)
    const contentRatio = CROP_SW / CROP_SH; // ~0.7708
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth = canvasWidth;
    let drawHeight = canvasHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > contentRatio) {
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * contentRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
    } else {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / contentRatio;
      offsetY = (canvasHeight - drawHeight) / 2;
    }

    ctx.drawImage(
      img,
      CROP_SX,
      CROP_SY,
      CROP_SW,
      CROP_SH,
      offsetX,
      offsetY,
      drawWidth,
      drawHeight
    );
  };

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    if (rect.width > 0 && rect.height > 0) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
      }

      drawFrame(currentFrameRef.current);
    }
  }, [drawFrame]);

  // Preload Transparent Frames
  useEffect(() => {
    imagesRef.current = new Array(TOTAL_FRAMES + 1);
    let loaded = 0;

    for (let i = 1; i <= Math.min(30, TOTAL_FRAMES); i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        loaded++;
        setLoadedCount(loaded);
        if (i === 1) {
          handleResize();
          drawFrame(1);
        }
      };
      imagesRef.current[i] = img;
    }

    const timer = setTimeout(() => {
      for (let i = 31; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        img.onload = () => {
          loaded++;
          setLoadedCount(loaded);
        };
        imagesRef.current[i] = img;
      }
    }, 80);

    window.addEventListener('resize', handleResize);

    let resizeObserver: ResizeObserver | null = null;
    if (canvasRef.current && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        handleResize();
      });
      resizeObserver.observe(canvasRef.current);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [handleResize, drawFrame]);

  // CONTINUOUS LERP LOOP ON PAGE 1 FOR BUTTERY-SMOOTH WHEEL & TOUCH SCRUBBING
  useEffect(() => {
    if (activePage !== 1) return;

    let rafId: number;
    let currentFloat = currentFrameRef.current;

    const loop = () => {
      if (!isAutoPlaying) {
        const diff = targetFrameRef.current - currentFloat;
        if (Math.abs(diff) > 0.05) {
          currentFloat += diff * 0.22;
          const frameToDraw = Math.min(Math.max(Math.round(currentFloat), 1), TOTAL_FRAMES);
          if (frameToDraw !== currentFrameRef.current) {
            drawFrame(frameToDraw);
          }
        }
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [activePage, isAutoPlaying, drawFrame]);

  // IN-PLACE WHEEL SCRUBBING (Locks Page 1 from scrolling away)
  const handleWheel = (e: React.WheelEvent) => {
    if (activePage !== 1 || isAutoPlaying || isTransitioning) return;
    const delta = e.deltaY;
    const step = Math.round(delta / 12);
    targetFrameRef.current = Math.min(Math.max(targetFrameRef.current + step, 1), TOTAL_FRAMES);
  };

  // IN-PLACE TOUCH SCRUBBING FOR MOBILE
  const handleTouchStart = (e: React.TouchEvent) => {
    if (activePage !== 1 || isAutoPlaying || isTransitioning) return;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (activePage !== 1 || isAutoPlaying || isTransitioning || touchStartYRef.current === null) return;
    const currentY = e.touches[0].clientY;
    const diff = touchStartYRef.current - currentY;
    touchStartYRef.current = currentY;

    const step = Math.round(diff / 6);
    targetFrameRef.current = Math.min(Math.max(targetFrameRef.current + step, 1), TOTAL_FRAMES);
  };

  // CLICK-TO-PLAY ON SCROLL
  const handleScrollClick = () => {
    if (!isPlayingMusic) {
      onToggleMusic();
    }

    if (isAutoPlaying || isTransitioning) return;

    if (currentFrameRef.current >= TOTAL_FRAMES) {
      currentFrameRef.current = 1;
      targetFrameRef.current = 1;
      drawFrame(1);
    }

    setIsAutoPlaying(true);
    if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);

    let lastTime = performance.now();
    const fpsInterval = 1000 / 60;

    const loop = (currentTime: number) => {
      const elapsed = currentTime - lastTime;

      if (elapsed >= fpsInterval) {
        lastTime = currentTime - (elapsed % fpsInterval);
        const next = currentFrameRef.current + 1;

        if (next <= TOTAL_FRAMES) {
          drawFrame(next);
          targetFrameRef.current = next;
          animFrameIdRef.current = requestAnimationFrame(loop);
        } else {
          setIsAutoPlaying(false);
        }
      } else {
        animFrameIdRef.current = requestAnimationFrame(loop);
      }
    };

    animFrameIdRef.current = requestAnimationFrame(loop);
  };

  // SILKY-SMOOTH TWO-PANEL SYNCHRONIZED TRANSITION TO PAGE 2
  const goToPage2 = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    // After animation duration (950ms), switch activePage to 2 and unlock scroll
    setTimeout(() => {
      setActivePage(2);
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 950);
  };

  // RETURN TO PAGE 1 SCROLL
  const goToPage1 = () => {
    setActivePage(1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const isScrollUnrolled = currentFrameDisplay >= 165;

  const menuItems = [
    { label: lang === 'kh' ? 'ទំព័រដើម (ធៀបការបាលី)' : 'Home (Royal Scroll)', action: goToPage1 },
    { label: lang === 'kh' ? 'ព័ត៌មានមង្គលការ (ទំព័រទី ២)' : 'Event Details (Page 2)', action: goToPage2 },
    { label: lang === 'kh' ? 'រាប់ថយក្រោយ' : 'Countdown', href: '#countdown' },
    { label: lang === 'kh' ? 'ដំណើររឿងស្នេហា' : 'Our Story', href: '#story' },
    { label: lang === 'kh' ? 'កម្មវិធីមង្គលការ' : 'Schedule', href: '#timeline' },
    { label: lang === 'kh' ? 'ទីតាំងកម្មវិធី' : 'Location', href: '#location' },
    { label: lang === 'kh' ? 'រូបថតអនុស្សាវរីយ៍' : 'Photo Gallery', href: '#gallery' },
    { label: lang === 'kh' ? 'ឆ្លើយតបការចូលរួម (RSVP)' : 'RSVP', href: '#rsvp' },
    { label: lang === 'kh' ? 'ចងដៃជូនពរ' : 'Gift Registry', href: '#gifts' },
  ];

  return (
    <>
      {/* ============================================================== */}
      {/* PAGE 1: DEDICATED FULL-SCREEN SCROLL SCREEN                    */}
      {/* LOCKED SO USER CANNOT SCROLL TO PAGE 2 WITHOUT CLICKING BUTTON  */}
      {/* ============================================================== */}
      <AnimatePresence>
        {(activePage === 1 || isTransitioning) && (
          <motion.div
            key="page1-panel"
            initial={{ y: '0%', opacity: 1 }}
            animate={
              isTransitioning
                ? { y: '-100%', opacity: 0.95 }
                : { y: '0%', opacity: 1 }
            }
            exit={{ y: '-100%', opacity: 0 }}
            transition={{
              duration: 0.95,
              ease: [0.65, 0, 0.35, 1], // Smooth cubic-bezier curtain lift
            }}
            onWheel={handleWheel}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            className="fixed inset-0 z-50 w-full h-full min-h-[100dvh] overflow-hidden bg-[#070b14] select-none flex flex-col justify-between"
          >
            {/* Background Ambience */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-b from-[#060911] via-[#0b101d] to-[#060a12]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[800px] h-[520px] sm:h-[800px] bg-gradient-to-r from-gold-500/22 via-gold-400/12 to-transparent rounded-full blur-[140px]" />
              <div className="absolute top-6 left-6 w-12 sm:w-16 h-12 sm:h-16 border-t-2 border-l-2 border-gold-400/20 rounded-tl-xl" />
              <div className="absolute top-6 right-6 w-12 sm:w-16 h-12 sm:h-16 border-t-2 border-r-2 border-gold-400/20 rounded-tr-xl" />
            </div>

            {/* Top Navigation */}
            <header className="relative z-40 flex items-center justify-between px-4 sm:px-8 py-3 sm:py-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={onToggleMusic}
                  aria-label="Toggle background music"
                  className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 hover:text-white hover:border-gold-300 backdrop-blur-md transition-all shadow-lg"
                >
                  {isPlayingMusic ? (
                    <Volume2 className="w-4 h-4 text-gold-400 animate-pulse" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-gold-400/70" />
                  )}
                </button>

                <span className="font-moul text-xs sm:text-sm text-gold-300 tracking-wide drop-shadow-md hidden min-[360px]:inline-block">
                  {couple.monogram}
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 text-xs font-khmer hover:bg-gold-500/15 backdrop-blur-md transition-all"
                >
                  <Globe className="w-3.5 h-3.5 text-gold-400" />
                  <span className="font-medium">{lang === 'kh' ? 'ខ្មែរ / EN' : 'EN / ខ្មែរ'}</span>
                </button>

                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 text-xs font-khmer hover:bg-gold-500/15 backdrop-blur-md transition-all"
                >
                  <Menu className="w-3.5 h-3.5 text-gold-400" />
                  <span className="font-medium">{lang === 'kh' ? 'ម៉ឺនុយ' : 'Menu'}</span>
                </button>
              </div>
            </header>

            {/* Slide-out Menu Drawer for Page 1 */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex justify-end"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-72 sm:w-80 h-full bg-[#0c1220] border-l border-gold-500/30 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between pb-4 border-b border-gold-500/20">
                        <span className="font-moul text-sm text-gold-gradient">
                          {couple.monogram}
                        </span>
                        <button
                          onClick={() => setIsMenuOpen(false)}
                          className="p-1 rounded-full text-gold-400 hover:text-white"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <nav className="mt-6 space-y-2 font-khmer">
                        {menuItems.map((item, idx) => {
                          if (item.action) {
                            return (
                              <button
                                key={idx}
                                onClick={() => {
                                  setIsMenuOpen(false);
                                  item.action!();
                                }}
                                className="w-full text-left px-4 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-gold-500/15 hover:text-gold-200 border border-transparent hover:border-gold-500/30 transition-all flex items-center justify-between"
                              >
                                <span>{item.label}</span>
                                <Sparkles className="w-3.5 h-3.5 text-gold-400/60" />
                              </button>
                            );
                          }
                          return (
                            <a
                              key={idx}
                              href={item.href}
                              onClick={() => {
                                setIsMenuOpen(false);
                                goToPage2();
                              }}
                              className="block px-4 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-gold-500/15 hover:text-gold-200 border border-transparent hover:border-gold-500/30 transition-all"
                            >
                              {item.label}
                            </a>
                          );
                        })}
                      </nav>
                    </div>

                    <div className="pt-4 border-t border-gold-500/20 text-center">
                      <p className="text-xs text-gold-400/80 font-serif">
                        {couple.groom.name} &amp; {couple.bride.name}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1">{event.date}</p>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* FULL SCREEN STAGE: SCROLL CANVAS & DEDICATED GUEST PLAQUE */}
            <div className="relative flex-1 w-full h-full flex flex-col items-center justify-between px-2 sm:px-4 pb-2 sm:pb-3.5 z-20 overflow-hidden">
              
              {/* Header Titles */}
              <div className="text-center pt-0.5 sm:pt-1">
                <h1 className="font-moul text-base sm:text-xl md:text-2xl text-gold-gradient tracking-wide leading-relaxed drop-shadow">
                  {event.khmerTitle}
                </h1>
                <p className="font-serif italic text-[11px] sm:text-xs text-gold-300/80 tracking-wider">
                  {event.title}
                </p>

                {/* ========================================================== */}
                {/* DEDICATED ROYAL GUEST NAME SECTION (PAGE 1)                */}
                {/* ========================================================== */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="relative my-1 sm:my-1.5 py-1.5 px-5 sm:px-7 rounded-2xl bg-gradient-to-r from-royal-950/95 via-slate-900/95 to-royal-950/95 border border-gold-400/40 shadow-2xl shadow-gold-500/15 backdrop-blur-md max-w-sm sm:max-w-md mx-auto text-center overflow-hidden"
                >
                  <div className="absolute top-1 left-2 text-gold-500/35 text-[10px]">❖</div>
                  <div className="absolute top-1 right-2 text-gold-500/35 text-[10px]">❖</div>
                  <div className="absolute bottom-1 left-2 text-gold-500/35 text-[10px]">❖</div>
                  <div className="absolute bottom-1 right-2 text-gold-500/35 text-[10px]">❖</div>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-xs font-khmer uppercase tracking-widest text-gold-400/80 mb-0.5">
                    <UserCheck className="w-3.5 h-3.5 text-gold-400" />
                    <span>{lang === 'kh' ? 'សូមគោរពអញ្ជើញ' : 'Cordially Inviting'}</span>
                  </div>

                  <h2 className="font-moul text-sm sm:text-lg text-gold-gradient tracking-wide drop-shadow">
                    {guestName
                      ? decodeURIComponent(guestName)
                      : (lang === 'kh' ? 'ភ្ញៀវកិត្តិយសដ៏ខ្ពង់ខ្ពស់' : 'Honored Guest & Family')}
                  </h2>
                </motion.div>
              </div>

              {/* Floating Canvas - Expanded for Maximum Grandeur & Scale */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                onClick={handleScrollClick}
                className="relative w-full flex-1 max-w-4xl max-h-[72vh] sm:max-h-[78vh] md:max-h-[82vh] lg:max-h-[85vh] flex items-center justify-center my-auto cursor-pointer group"
              >
                <canvas
                  ref={canvasRef}
                  className="w-full h-full max-w-full max-h-full object-contain filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)] group-hover:brightness-105 transition-all"
                />

                {loadedCount < 5 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-2xl">
                    <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin mb-3" />
                    <p className="text-xs text-gold-300 font-khmer tracking-wider">
                      កំពុងរៀបចំធៀបការបាលី...
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Slide 1 Bottom Action Area: Prominent Button to advance to Page 2 */}
              <div className="text-center pb-1.5 sm:pb-2.5 flex flex-col items-center">
                {isScrollUnrolled ? (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={goToPage2}
                    className="group relative inline-flex items-center gap-2.5 px-7 py-2.5 sm:px-9 sm:py-3.5 rounded-full font-khmer text-xs sm:text-sm font-bold text-royal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 shadow-2xl shadow-gold-500/40 hover:shadow-gold-500/60 transition-all duration-300 cursor-pointer"
                  >
                    <span>{lang === 'kh' ? 'ចូលទស្សនាកម្មវិធីមង្គលការ (ទំព័រទី ២)' : 'View Wedding Details (Page 2)'}</span>
                    <ArrowRight className="w-4 h-4 text-royal-950 group-hover:translate-x-1.5 transition-transform" />
                    <span className="absolute -inset-1 rounded-full bg-gold-400/35 animate-pulse pointer-events-none -z-10" />
                  </motion.button>
                ) : (
                  <span className="font-khmer text-xs text-gold-300/70 tracking-wide">
                    {lang === 'kh' ? 'រំកិលចុះ ឬចុចលើធៀប ដើម្បីបើកធៀបការបាលី' : 'Scroll down or tap to unroll royal scroll'}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================== */}
      {/* PAGE 2: FULL-SCREEN DEDICATED EVENT DETAILS                    */}
      {/* Synchronized slide-up entrance when clicking button            */}
      {/* ============================================================== */}
      <motion.section
        id="page2-fullscreen"
        initial={{ y: '100%' }}
        animate={
          activePage === 2
            ? { y: '0%' }
            : isTransitioning
            ? { y: '0%' }
            : { y: '100%' }
        }
        transition={{
          duration: 0.95,
          ease: [0.65, 0, 0.35, 1],
        }}
        className={`relative w-full min-h-screen min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-[#070b14] select-none py-4 sm:py-6 ${
          activePage === 1 && !isTransitioning ? 'hidden' : 'flex'
        }`}
      >
        {/* Background Ambience */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-[#060911] via-[#0b101d] to-[#060a12]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[800px] h-[520px] sm:h-[800px] bg-gradient-to-r from-gold-500/22 via-gold-400/12 to-transparent rounded-full blur-[140px]" />
          <div className="absolute top-6 left-6 w-12 sm:w-16 h-12 sm:h-16 border-t-2 border-l-2 border-gold-400/20 rounded-tl-xl" />
          <div className="absolute top-6 right-6 w-12 sm:w-16 h-12 sm:h-16 border-t-2 border-r-2 border-gold-400/20 rounded-tr-xl" />
        </div>

        {/* Top Header for Page 2 */}
        <header className="relative z-30 flex items-center justify-between px-4 sm:px-8 py-2">
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleMusic}
              aria-label="Toggle background music"
              className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 hover:text-white hover:border-gold-300 backdrop-blur-md transition-all shadow-lg"
            >
              {isPlayingMusic ? (
                <Volume2 className="w-4 h-4 text-gold-400 animate-pulse" />
              ) : (
                <VolumeX className="w-4 h-4 text-gold-400/70" />
              )}
            </button>

            <span className="font-moul text-xs sm:text-sm text-gold-300 tracking-wide drop-shadow-md hidden min-[360px]:inline-block">
              {couple.monogram}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={goToPage1}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 text-xs font-khmer hover:bg-gold-500/15 backdrop-blur-md transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>{lang === 'kh' ? 'មើលធៀបការបាលី' : 'View Scroll'}</span>
            </button>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 text-xs font-khmer hover:bg-gold-500/15 backdrop-blur-md transition-all"
            >
              <Globe className="w-3.5 h-3.5 text-gold-400" />
              <span className="font-medium">{lang === 'kh' ? 'ខ្មែរ / EN' : 'EN / ខ្មែរ'}</span>
            </button>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 text-xs font-khmer hover:bg-gold-500/15 backdrop-blur-md transition-all"
            >
              <Menu className="w-3.5 h-3.5 text-gold-400" />
              <span className="font-medium">{lang === 'kh' ? 'ម៉ឺនុយ' : 'Menu'}</span>
            </button>
          </div>
        </header>

        {/* Page 2 Full-Screen Content */}
        <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center justify-center text-center my-auto px-4 space-y-4">
          <div className="flex flex-col items-center">
            <Sparkles className="w-5 h-5 text-gold-400 mb-2" />
            <div className="flex items-center justify-center gap-3 text-gold-500/60">
              <span className="w-16 sm:w-28 h-[1px] bg-gradient-to-r from-transparent to-gold-400/50" />
              <Heart className="w-4 h-4 text-gold-400 fill-gold-400/40" />
              <span className="w-16 sm:w-28 h-[1px] bg-gradient-to-l from-transparent to-gold-400/50" />
            </div>
          </div>

          {/* Grand Couple Short Khmer Names */}
          <div className="flex items-center justify-center gap-4 sm:gap-8">
            <span className="font-moul text-3xl sm:text-5xl md:text-6xl text-gold-200 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              {couple.groom.khmerName.split(' ')[1] || couple.groom.khmerName}
            </span>
            <span className="text-gold-400 text-2xl sm:text-4xl">💍</span>
            <span className="font-moul text-3xl sm:text-5xl md:text-6xl text-gold-200 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              {couple.bride.khmerName.split(' ')[1] || couple.bride.khmerName}
            </span>
          </div>

          {/* Full English Names Banner */}
          <h2 className="text-base sm:text-2xl font-serif font-bold tracking-[0.2em] sm:tracking-[0.28em] text-gold-gradient uppercase drop-shadow">
            {couple.groom.name} &nbsp;💍&nbsp; {couple.bride.name}
          </h2>

          {/* Cordially Inviting Subtitle */}
          <p className="font-khmer text-xs sm:text-sm text-gold-300/80 max-w-md mx-auto leading-relaxed px-2">
            {lang === 'kh' ? event.khmerSubtitle : event.subtitle}
          </p>

          {/* 4 DEDICATED GOLD DATE CARDS */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-sm sm:max-w-md mx-auto pt-2">
            <div className="flex flex-col items-center justify-center py-2.5 sm:py-3 px-1 rounded-2xl bg-royal-950/90 border border-gold-400/40 shadow-xl">
              <span className="text-[10px] sm:text-xs text-gold-400/80 font-khmer">
                {lang === 'kh' ? 'ថ្ងៃ' : 'Day'}
              </span>
              <span className="text-sm sm:text-base font-khmer font-bold text-gold-100 mt-0.5">
                {lang === 'kh' ? 'សៅរ៍' : 'Saturday'}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center py-2.5 sm:py-3 px-1 rounded-2xl bg-royal-950/90 border border-gold-400/40 shadow-xl">
              <span className="text-[10px] sm:text-xs text-gold-400/80 font-khmer">
                {lang === 'kh' ? 'ទី' : 'Date'}
              </span>
              <span className="text-lg sm:text-2xl font-khmer font-bold text-gold-100 mt-0.5">
                {lang === 'kh' ? '១៥' : '15'}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center py-2.5 sm:py-3 px-1 rounded-2xl bg-royal-950/90 border border-gold-400/40 shadow-xl">
              <span className="text-[10px] sm:text-xs text-gold-400/80 font-khmer">
                {lang === 'kh' ? 'ខែ' : 'Month'}
              </span>
              <span className="text-sm sm:text-base font-khmer font-bold text-gold-100 mt-0.5">
                {lang === 'kh' ? 'ឧសភា' : 'May'}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center py-2.5 sm:py-3 px-1 rounded-2xl bg-royal-950/90 border border-gold-400/40 shadow-xl">
              <span className="text-[10px] sm:text-xs text-gold-400/80 font-khmer">
                {lang === 'kh' ? 'ឆ្នាំ' : 'Year'}
              </span>
              <span className="text-sm sm:text-base font-khmer font-bold text-gold-100 mt-0.5">
                {lang === 'kh' ? '២០២៧' : '2027'}
              </span>
            </div>
          </div>

          {/* Lunar Calendar Notice */}
          <p className="font-khmer text-xs sm:text-sm text-slate-300 max-w-md mx-auto drop-shadow pt-1">
            {event.lunarDate}
          </p>

          {/* Venue Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-gold-500/30 text-gold-200 text-xs sm:text-sm shadow-lg">
            <MapPin className="w-4 h-4 text-gold-400" />
            <span>{event.venue.khmerName}</span>
          </div>
        </div>

        {/* Bottom Scroll Prompt on Page 2 to Continue into Countdown & Details */}
        <footer className="relative z-30 pb-3 sm:pb-4 flex flex-col items-center justify-center">
          <button
            onClick={onScrollDown}
            className="group flex flex-col items-center gap-1 text-gold-300/80 hover:text-gold-200 transition-colors focus:outline-none cursor-pointer"
          >
            <span className="font-khmer text-xs tracking-wide drop-shadow">
              {lang === 'kh' ? 'រំកិលចុះ ដើម្បីទស្សនាកម្មវិធីមង្គលការ & RSVP' : 'Scroll down for program schedule & RSVP'}
            </span>
            <div className="w-8 h-8 rounded-full bg-slate-900/70 border border-gold-400/30 flex items-center justify-center group-hover:border-gold-300 transition-colors animate-bounce shadow-lg">
              <ChevronDown className="w-4 h-4 text-gold-400" />
            </div>
          </button>
        </footer>
      </motion.section>
    </>
  );
};
