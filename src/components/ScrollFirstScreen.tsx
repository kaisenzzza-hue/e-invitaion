import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, Globe, ChevronDown, X, Sparkles, MapPin, Map as MapIcon, ArrowRight, UserCheck, Flower2 } from 'lucide-react';
import { InvitationConfig } from '../types';
import { RumdulRain } from './RumdulRain';
import { stopLenis, startLenis, scrollTo } from '../lib/smoothScroll';
import { useLanguage } from '../i18n/LanguageContext';

interface ScrollFirstScreenProps {
  config: InvitationConfig;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  onScrollDown: () => void;
  guestName?: string;
  isFlowerRainActive: boolean;
  onToggleFlowerRain: () => void;
  onPageChange?: (page: 1 | 2) => void;
  onOpenLinkBuilder?: () => void;
}

const TOTAL_FRAMES = 193;
const FRAME_PREFIX = import.meta.env.BASE_URL + 'frames-transparent/scroll-';

// Bounding box cropping parameters across all 193 frames (actual bbox x: 22..737, y: 225..1145)
// Removes blank transparent void so the scroll fills its canvas tightly with minimal padding
const CROP_SX = 16;
const CROP_SY = 220;
const CROP_SW = 728;
const CROP_SH = 930;

export const ScrollFirstScreen: React.FC<ScrollFirstScreenProps> = ({
  config,
  isPlayingMusic,
  onToggleMusic,
  onScrollDown,
  guestName,
  isFlowerRainActive,
  onToggleFlowerRain,
  onPageChange,
  onOpenLinkBuilder,
}) => {
  const { lang, toggleLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState<1 | 2>(1);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isScrollUnrolled, setIsScrollUnrolled] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(1);
  const currentFloatRef = useRef<number>(1);
  const targetFrameRef = useRef<number>(1);
  const velocityRef = useRef<number>(0);
  const isUnrolledRef = useRef<boolean>(false);
  const animFrameIdRef = useRef<number | null>(null);
  const lerpRafRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const lastTouchTimeRef = useRef<number>(0);

  const { couple, event } = config;

  // LOCK ROOT SCROLLING & STOP LENIS WHILE ON PAGE 1 SO USER CANNOT SCROLL PAST IT
  useEffect(() => {
    onPageChange?.(activePage);
    if (activePage === 1) {
      document.documentElement.style.overflowY = 'hidden';
      stopLenis();
    } else {
      document.documentElement.style.overflowY = '';
      startLenis();
    }
    return () => {
      document.documentElement.style.overflowY = '';
      startLenis();
    };
  }, [activePage, onPageChange]);

  const getFrameUrl = (index: number) => {
    const padded = index.toString().padStart(3, '0');
    return `${FRAME_PREFIX}${padded}.webp`;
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

    // Only update React state when threshold changes (avoids 60fps re-renders)
    const unrolled = index >= 160;
    if (unrolled !== isUnrolledRef.current) {
      isUnrolledRef.current = unrolled;
      setIsScrollUnrolled(unrolled);
    }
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

    // Fill canvas tightly (0.98) so there is no excessive blank padding around the scroll
    const SCALE_FACTOR = 0.98;

    let drawWidth = canvasWidth;
    let drawHeight = canvasHeight;

    if (canvasRatio > contentRatio) {
      drawHeight = canvasHeight * SCALE_FACTOR;
      drawWidth = drawHeight * contentRatio;
    } else {
      drawWidth = canvasWidth * SCALE_FACTOR;
      drawHeight = drawWidth / contentRatio;
    }

    const offsetX = (canvasWidth - drawWidth) / 2;
    const offsetY = (canvasHeight - drawHeight) / 2;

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
    const maxDpr = window.innerWidth < 768 ? 1.75 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    if (rect.width > 0 && rect.height > 0) {
      const newWidth = Math.round(rect.width * dpr);
      const newHeight = Math.round(rect.height * dpr);

      // Guard: ONLY reallocate canvas GPU/CPU buffer if dimensions actually changed
      if (canvas.width !== newWidth || canvas.height !== newHeight) {
        canvas.width = newWidth;
        canvas.height = newHeight;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
        }

        drawFrame(currentFrameRef.current);
      }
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

  const stopLerp = useCallback(() => {
    if (lerpRafRef.current !== null) {
      cancelAnimationFrame(lerpRafRef.current);
      lerpRafRef.current = null;
    }
  }, []);

  // ON-DEMAND LERP + TOUCH MOMENTUM LOOP FOR BUTTERY WHEEL & TOUCH SCRUBBING
  const scheduleLerp = useCallback(() => {
    if (lerpRafRef.current !== null || activePage !== 1 || isAutoPlaying) return;

    const stepLoop = () => {
      lerpRafRef.current = null;
      if (activePage !== 1 || isAutoPlaying) return;

      // Apply touch flick inertia if coasting
      if (Math.abs(velocityRef.current) > 0.02) {
        targetFrameRef.current = Math.min(
          Math.max(targetFrameRef.current + velocityRef.current, 1),
          TOTAL_FRAMES
        );
        velocityRef.current *= 0.9;
      } else {
        velocityRef.current = 0;
      }

      const diff = targetFrameRef.current - currentFloatRef.current;
      if (Math.abs(diff) > 0.05) {
        currentFloatRef.current += diff * 0.24;
        const frameToDraw = Math.min(Math.max(Math.round(currentFloatRef.current), 1), TOTAL_FRAMES);
        if (frameToDraw !== currentFrameRef.current) {
          drawFrame(frameToDraw);
        }
        lerpRafRef.current = requestAnimationFrame(stepLoop);
      } else if (Math.abs(velocityRef.current) > 0.02) {
        lerpRafRef.current = requestAnimationFrame(stepLoop);
      }
    };

    lerpRafRef.current = requestAnimationFrame(stepLoop);
  }, [activePage, isAutoPlaying, drawFrame]);

  useEffect(() => {
    return () => {
      stopLerp();
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [stopLerp]);

  // IN-PLACE WHEEL SCRUBBING (Locks Page 1 from scrolling away)
  const handleWheel = (e: React.WheelEvent) => {
    if (activePage !== 1 || isAutoPlaying || isTransitioning) return;
    velocityRef.current = 0;
    const step = e.deltaY / 10;
    targetFrameRef.current = Math.min(Math.max(targetFrameRef.current + step, 1), TOTAL_FRAMES);
    scheduleLerp();
  };

  // IN-PLACE TOUCH SCRUBBING WITH FLOAT ACCUMULATION & MOMENTUM FOR MOBILE
  const handleTouchStart = (e: React.TouchEvent) => {
    if (activePage !== 1 || isAutoPlaying || isTransitioning) return;
    touchStartYRef.current = e.touches[0].clientY;
    lastTouchTimeRef.current = performance.now();
    velocityRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (activePage !== 1 || isAutoPlaying || isTransitioning || touchStartYRef.current === null) return;
    const currentY = e.touches[0].clientY;
    const now = performance.now();
    const diff = touchStartYRef.current - currentY;
    const dt = Math.max(1, now - lastTouchTimeRef.current);
    touchStartYRef.current = currentY;
    lastTouchTimeRef.current = now;

    const frameDelta = diff / 3.8;
    targetFrameRef.current = Math.min(Math.max(targetFrameRef.current + frameDelta, 1), TOTAL_FRAMES);
    // Smooth EMA of flick velocity (frames per ~16ms tick)
    const instVel = (frameDelta / dt) * 16;
    velocityRef.current = velocityRef.current * 0.4 + Math.max(-8, Math.min(8, instVel)) * 0.6;
    scheduleLerp();
  };

  const handleTouchEnd = () => {
    touchStartYRef.current = null;
    if (Math.abs(velocityRef.current) > 0.05) {
      scheduleLerp();
    }
  };

  // CLICK-TO-PLAY ON SCROLL
  const handleScrollClick = () => {
    if (!isPlayingMusic) {
      onToggleMusic();
    }

    if (isAutoPlaying || isTransitioning) return;

    if (currentFrameRef.current >= TOTAL_FRAMES) {
      currentFrameRef.current = 1;
      currentFloatRef.current = 1;
      targetFrameRef.current = 1;
      drawFrame(1);
    }

    stopLerp();
    velocityRef.current = 0;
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
          currentFloatRef.current = next;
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
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    setIsTransitioning(true);

    // After animation duration (950ms), switch activePage to 2 and unlock scroll
    setTimeout(() => {
      setActivePage(2);
      setIsTransitioning(false);
      startLenis();
      scrollTo(0, { immediate: true });
    }, 950);
  };

  // RETURN TO PAGE 1 SCROLL
  const goToPage1 = () => {
    stopLenis();
    setActivePage(1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    if (activePage === 1) {
      setActivePage(2);
      startLenis();
      setTimeout(() => {
        scrollTo(href, { offset: -20 });
      }, 400);
    } else {
      scrollTo(href, { offset: -20 });
    }
  };

  const menuItems = [
    { label: lang === 'kh' ? 'ទំព័រដើម (ធៀបការបាលី)' : 'Home (Royal Scroll)', action: goToPage1 },
    { label: lang === 'kh' ? 'ព័ត៌មានមង្គលការ (ទំព័រទី ២)' : 'Event Details (Page 2)', action: goToPage2 },
    {
      label:
        lang === 'kh'
          ? isFlowerRainActive
            ? '🌸 ផ្អាកផ្ការំដួលរោយ'
            : '🌸 បើកផ្ការំដួលរោយ'
          : isFlowerRainActive
          ? '🌸 Pause Rumdul Petals'
          : '🌸 Show Rumdul Petals',
      action: onToggleFlowerRain,
    },
    { label: lang === 'kh' ? 'រាប់ថយក្រោយ' : 'Countdown', href: '#countdown' },
    { label: lang === 'kh' ? 'ដំណើររឿងស្នេហា' : 'Our Story', href: '#story' },
    { label: lang === 'kh' ? 'កម្មវិធីមង្គលការ' : 'Schedule', href: '#timeline' },
    { label: lang === 'kh' ? 'ទីតាំងកម្មវិធី' : 'Location', href: '#location' },
    { label: lang === 'kh' ? 'រូបថតអនុស្សាវរីយ៍' : 'Photo Gallery', href: '#gallery' },
    { label: lang === 'kh' ? 'សម្លៀកបំពាក់ & ទំនាក់ទំនង' : 'Dress Code & Contacts', href: '#details' },
    { label: lang === 'kh' ? 'ឆ្លើយតបការចូលរួម (RSVP)' : 'RSVP', href: '#rsvp' },
    { label: lang === 'kh' ? 'ចងដៃជូនពរ' : 'Gift Registry', href: '#gifts' },
    ...(onOpenLinkBuilder
      ? [
          {
            label: lang === 'kh' ? '🔗 បង្កើតតំណអញ្ជើញភ្ញៀវ' : '🔗 Create Guest Link',
            action: onOpenLinkBuilder,
          },
        ]
      : []),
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
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            className="fixed inset-0 z-50 w-full h-full min-h-[100dvh] overflow-hidden touch-none bg-transparent select-none flex flex-col justify-between"
          >
            {/* Background Ambience */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-b from-[#060911]/68 via-[#0b101d]/55 to-[#060a12]/72" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[800px] h-[520px] sm:h-[800px] bg-[radial-gradient(circle,rgba(218,167,100,0.22)_0%,rgba(218,167,100,0.08)_40%,transparent_70%)] rounded-full" />
              <div className="absolute top-6 left-6 w-12 sm:w-16 h-12 sm:h-16 border-t-2 border-l-2 border-gold-400/20 rounded-tl-xl" />
              <div className="absolute top-6 right-6 w-12 sm:w-16 h-12 sm:h-16 border-t-2 border-r-2 border-gold-400/20 rounded-tr-xl" />
            </div>

            {/* Pka Rumdul Flower Rain Layer (Scoped to Page 1 panel) */}
            {isFlowerRainActive && <RumdulRain distribution="sides" className="opacity-90" />}

            {/* Top Navigation */}
            <header className="relative z-40 flex-shrink-0 flex items-center justify-between px-3 sm:px-6 md:px-8 pt-2.5 pb-1 sm:pt-4 sm:pb-1">
              <div className="flex items-center gap-2 sm:gap-2.5">
                <button
                  onClick={onToggleMusic}
                  aria-label="Toggle background music"
                  className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 hover:text-white hover:border-gold-300 backdrop-blur-md transition-all shadow-lg cursor-pointer"
                >
                  {isPlayingMusic ? (
                    <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-400 animate-pulse" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-400/70" />
                  )}
                </button>

                <button
                  onClick={onToggleFlowerRain}
                  aria-label="Toggle Rumdul flower rain"
                  title={
                    lang === 'kh'
                      ? isFlowerRainActive
                        ? 'ផ្អាកផ្ការំដួលរោយ'
                        : 'បើកផ្ការំដួលរោយ'
                      : isFlowerRainActive
                      ? 'Pause flower petals'
                      : 'Show flower petals'
                  }
                  className={`flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-900/80 border backdrop-blur-md transition-all shadow-lg cursor-pointer ${
                    isFlowerRainActive
                      ? 'border-gold-400 text-gold-300 shadow-gold-500/20'
                      : 'border-slate-700/60 text-slate-500 hover:text-gold-300 hover:border-gold-400/40'
                  }`}
                >
                  <Flower2
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                      isFlowerRainActive ? 'text-gold-300 animate-spin-slow' : 'text-slate-500'
                    }`}
                  />
                </button>

                <span className="font-moul text-xs sm:text-sm text-gold-300 tracking-wide drop-shadow-md hidden min-[400px]:inline-block">
                  {couple.monogram}
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 text-xs font-khmer hover:bg-gold-500/15 backdrop-blur-md transition-all cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-gold-400" />
                  <span className="font-medium">{lang === 'kh' ? 'ខ្មែរ / EN' : 'EN / ខ្មែរ'}</span>
                </button>

                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-full bg-slate-900/80 border border-gold-400/40 text-gold-300 text-xs font-khmer hover:bg-gold-500/15 backdrop-blur-md transition-all cursor-pointer"
                >
                  <Menu className="w-3.5 h-3.5 text-gold-400" />
                  <span className="font-medium">{lang === 'kh' ? 'ម៉ឺនុយ' : 'Menu'}</span>
                </button>
              </div>
            </header>

            {/* FULL SCREEN STAGE: SCROLL CANVAS & DEDICATED GUEST PLAQUE */}
            <div className="relative flex-1 min-h-0 w-full flex flex-col items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 pt-1 pb-3 sm:pb-4 z-20 overflow-hidden">
              
              {/* Header Titles */}
              <div className="flex-shrink-0 text-center pt-0.5">
                <h1 className="font-moulpali text-sm min-[380px]:text-base sm:text-lg md:text-xl text-gold-gradient tracking-normal leading-relaxed pb-0.5 drop-shadow">
                  {event.khmerTitle}
                </h1>
                <p className="font-script text-sm sm:text-base text-gold-300/90 tracking-wider pt-0.5">
                  {event.title}
                </p>

                {/* ========================================================== */}
                {/* DEDICATED ROYAL GUEST NAME SECTION (PAGE 1)                */}
                {/* ========================================================== */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative mt-2 mb-0.5 py-2 px-6 sm:px-8 rounded-xl bg-gradient-to-r from-royal-950/90 via-slate-900/90 to-royal-950/90 border border-gold-400/45 shadow-xl shadow-gold-500/15 backdrop-blur-md min-w-[220px] max-w-[320px] sm:max-w-[420px] mx-auto text-center overflow-hidden"
                >
                  <div className="absolute top-1.5 left-2.5 text-gold-500/40 text-[9px]">❖</div>
                  <div className="absolute top-1.5 right-2.5 text-gold-500/40 text-[9px]">❖</div>
                  <div className="absolute bottom-1.5 left-2.5 text-gold-500/40 text-[9px]">❖</div>
                  <div className="absolute bottom-1.5 right-2.5 text-gold-500/40 text-[9px]">❖</div>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-moulpali tracking-normal text-gold-400/90 mb-1">
                    <UserCheck className="w-3.5 h-3.5 text-gold-400" />
                    <span>{lang === 'kh' ? 'សូមគោរពអញ្ជើញ' : 'Cordially Inviting'}</span>
                  </div>

                  <h2
                    className={`${
                      guestName && /^[\x00-\x7F]+$/.test(guestName)
                        ? 'font-serif font-semibold tracking-wide text-sm sm:text-lg'
                        : 'font-moulpali text-xs sm:text-base tracking-normal'
                    } text-gold-gradient leading-relaxed py-0.5 drop-shadow`}
                  >
                    {guestName || (lang === 'kh' ? 'ភ្ញៀវកិត្តិយសដ៏ខ្ពង់ខ្ពស់' : 'Honored Guest & Family')}
                  </h2>
                </motion.div>
              </div>

              {/* Floating Canvas - Aspect-locked to scroll so bottom CTA sits right below with no excess void */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                onClick={handleScrollClick}
                className="relative w-full max-w-[360px] sm:max-w-[420px] md:max-w-[460px] aspect-[728/930] max-h-[58dvh] sm:max-h-[64dvh] flex-shrink min-h-0 flex items-center justify-center cursor-pointer group"
              >
                <div
                  className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.72)_0%,transparent_72%)]"
                  aria-hidden="true"
                />
                <canvas
                  ref={canvasRef}
                  className="relative w-full h-full max-w-full max-h-full object-contain group-hover:brightness-105 transition-[filter]"
                />

                {loadedCount < 5 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-2xl">
                    <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin mb-3" />
                    <p className="text-xs text-gold-300 font-khmer tracking-normal">
                      កំពុងរៀបចំធៀបការបាលី...
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Slide 1 Bottom Action Area: Fixed stable height to eliminate layout reflow & canvas stutter */}
              <div className="w-full flex-shrink-0 min-h-[3rem] sm:min-h-[3.5rem] flex items-center justify-center text-center px-2 pb-1 sm:pb-2">
                <AnimatePresence mode="wait">
                  {isScrollUnrolled ? (
                    <motion.button
                      key="unrolled-button"
                      initial={{ opacity: 0, scale: 0.94, y: 4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, y: 4 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={goToPage2}
                      className="group relative max-w-full inline-flex items-center justify-center gap-2 px-4 py-2 min-[380px]:px-6 sm:px-8 sm:py-3 rounded-full font-moulpali text-[11px] min-[380px]:text-xs sm:text-sm font-normal text-royal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 shadow-xl shadow-gold-500/35 hover:shadow-gold-500/55 transition-all duration-300 cursor-pointer"
                    >
                      <span className="truncate">{lang === 'kh' ? 'ចូលទស្សនាកម្មវិធីមង្គលការ (ទំព័រទី ២)' : 'View Wedding Details (Page 2)'}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 text-royal-950 group-hover:translate-x-1.5 transition-transform" />
                      <span className="absolute -inset-1 rounded-full bg-gold-400/35 animate-pulse pointer-events-none -z-10" />
                    </motion.button>
                  ) : (
                    <motion.span
                      key="scroll-prompt"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="font-khmer text-xs text-gold-300/70 tracking-normal"
                    >
                      {lang === 'kh' ? 'រំកិលចុះ ឬចុចលើធៀប ដើម្បីបើកធៀបការបាលី' : 'Scroll down or tap to unroll royal scroll'}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================== */}
      {/* PAGE 2: FULL-SCREEN DEDICATED EVENT DETAILS                    */}
      {/* Element-Based Rumdul Golden Arch & Flower Garlands Screen      */}
      {/* Built from individual elements (No monolithic frame image)     */}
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
        className={`relative z-10 w-full min-h-screen min-h-[100svh] flex flex-col justify-between overflow-hidden bg-transparent select-none px-0 py-0 sm:p-3 md:p-4 lg:p-6 ${
          activePage === 1 && !isTransitioning ? 'hidden' : 'flex'
        }`}
      >
        {/* Deep Royal Navy Translucent Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/58 via-[#030925]/48 to-[#010414]/65 pointer-events-none z-0" />

        {/* Ambient Center Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[900px] h-[520px] sm:h-[900px] bg-[radial-gradient(circle,rgba(218,167,100,0.18)_0%,rgba(218,167,100,0.06)_42%,transparent_70%)] rounded-full pointer-events-none z-0" />

        {/* Full-Screen Luxury Rumdul Golden Arch & Flower Frame (Desktop / Landscape: page2.webp) */}
        <div
          className="page2-frame-desktop absolute inset-0 bg-contain bg-center bg-no-repeat pointer-events-none z-0 filter drop-shadow-[0_4px_30px_rgba(212,175,55,0.25)]"
          style={{ backgroundImage: `url('${import.meta.env.BASE_URL}elements/page2.webp')` }}
        />

        {/* iPad / Tablet Portrait Golden Double Arch & Rumdul Blossoms Overlay */}
        <div className="page2-frame-ipad absolute inset-x-4 md:inset-x-8 top-14 bottom-10 pointer-events-none z-10">
          <img
            src={`${import.meta.env.BASE_URL}elements/Golden%20double%20arch%20with%20rumdul%20blossoms-1.png`}
            alt=""
            decoding="async"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Mobile Ivory-Gold Rumdul Ornament Overlay */}
        <div className="page2-frame-mobile absolute inset-x-1.5 top-12 bottom-9 pointer-events-none z-10">
          <img
            src={`${import.meta.env.BASE_URL}elements/Ivory-gold%20rumdul%20ornament%20overlay-2.png`}
            alt=""
            decoding="async"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Top Header Navigation (Consistent with Page 1: Audio & Flower Rain on Left, Language & Menu on Right) */}
        <header className="relative z-30 flex-shrink-0 flex items-center justify-between px-3 sm:px-6 md:px-8 pt-2.5 sm:pt-3">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              onClick={onToggleMusic}
              aria-label="Toggle background music"
              className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-gold-400/50 hover:border-gold-300 bg-slate-900/90 md:bg-slate-900/75 hover:bg-gold-500/20 active:scale-95 transition-all text-gold-300 hover:text-white md:backdrop-blur-sm cursor-pointer shadow-md"
            >
              {isPlayingMusic ? (
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-400 animate-pulse" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-400/70" />
              )}
            </button>

            <button
              onClick={onToggleFlowerRain}
              aria-label="Toggle Rumdul flower rain"
              className={`flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border bg-slate-900/90 md:bg-slate-900/75 md:backdrop-blur-sm transition-all shadow-md cursor-pointer ${
                isFlowerRainActive
                  ? 'border-gold-400/60 text-gold-300'
                  : 'border-slate-700/60 text-slate-500 hover:text-gold-300 hover:border-gold-400/40'
              }`}
            >
              <Flower2
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                  isFlowerRainActive ? 'text-gold-300 animate-spin-slow' : 'text-slate-500'
                }`}
              />
            </button>

            <span className="font-moul text-xs sm:text-sm text-gold-300 tracking-wide drop-shadow-md hidden min-[400px]:inline-block">
              {couple.monogram}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full border border-gold-400/50 hover:border-gold-300 bg-slate-900/90 md:bg-slate-900/75 hover:bg-gold-500/20 active:scale-95 transition-all text-gold-300 hover:text-white text-xs font-khmer md:backdrop-blur-sm cursor-pointer shadow-md"
            >
              <Globe className="w-3.5 h-3.5 text-gold-400" />
              <span className="font-medium">{lang === 'kh' ? 'ខ្មែរ / EN' : 'EN / ខ្មែរ'}</span>
            </button>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full border border-gold-400/50 hover:border-gold-300 bg-slate-900/90 md:bg-slate-900/75 hover:bg-gold-500/20 active:scale-95 transition-all text-gold-300 hover:text-white text-xs font-khmer md:backdrop-blur-sm cursor-pointer shadow-md"
              aria-label="Open menu"
            >
              <Menu className="w-3.5 h-3.5 text-gold-400" />
              <span className="font-medium">{lang === 'kh' ? 'ម៉ឺនុយ' : 'Menu'}</span>
            </button>
          </div>
        </header>

        {/* Center Invitation Content Body (Matches Desktop, iPad Portrait Arch, and Mobile Vertical Overlay) */}
        <div className="relative z-20 flex-1 min-h-0 flex flex-col items-center justify-center text-center px-10 min-[380px]:px-12 sm:px-20 md:px-24 lg:px-28 max-w-4xl lg:max-w-5xl mx-auto my-auto w-full space-y-2 sm:space-y-3 lg:space-y-2.5 pt-14 pb-9 sm:pt-20 md:pt-24 lg:pt-8 sm:pb-10 lg:pb-4">

          {/* Mobile Stacked Couple Names & Rings (Cleanly framed between side garlands) */}
          <div className="flex sm:hidden flex-col items-center justify-center gap-1.5 my-0.5">
            <div className="flex flex-col items-center">
              <span className="font-moulpali text-[30px] min-[380px]:text-[34px] text-white drop-shadow-[0_2px_20px_rgba(255,255,255,0.4)] tracking-normal leading-snug whitespace-nowrap">
                {lang === 'kh' ? 'សុវណ្ណរ៉ា' : couple.groom.name.split(' ')[1] || couple.groom.name}
              </span>
              <span className="font-serif font-bold tracking-[0.22em] text-[10px] min-[380px]:text-[11px] text-gold-300 uppercase mt-0.5">
                {couple.groom.name}
              </span>
            </div>

            <motion.div
              animate={{ rotate: [-2, 2, -2], y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-14 min-[380px]:w-16 flex items-center justify-center my-0.5"
            >
              <img
                src={`${import.meta.env.BASE_URL}elements/floating-rings-pair.webp`}
                alt="Wedding Rings"
                decoding="async"
                className="w-full h-auto object-contain"
              />
            </motion.div>

            <div className="flex flex-col items-center">
              <span className="font-moulpali text-[30px] min-[380px]:text-[34px] text-white drop-shadow-[0_2px_20px_rgba(255,255,255,0.4)] tracking-normal leading-snug whitespace-nowrap">
                {lang === 'kh' ? 'នីសា' : couple.bride.name.split(' ')[1] || couple.bride.name}
              </span>
              <span className="font-serif font-bold tracking-[0.22em] text-[10px] min-[380px]:text-[11px] text-gold-300 uppercase mt-0.5">
                {couple.bride.name}
              </span>
            </div>
          </div>

          {/* iPad & Desktop Side-by-Side Couple Names & Rings */}
          <div className="hidden sm:flex items-center justify-center gap-4 md:gap-7 lg:gap-9 my-1">
            <div className="flex flex-col items-center">
              <span className="font-moulpali text-4xl md:text-5xl lg:text-[64px] text-white drop-shadow-[0_2px_22px_rgba(255,255,255,0.45)] tracking-normal leading-snug whitespace-nowrap">
                {lang === 'kh' ? 'សុវណ្ណរ៉ា' : couple.groom.name.split(' ')[1] || couple.groom.name}
              </span>
              <span className="font-serif font-bold tracking-[0.22em] md:tracking-[0.28em] text-xs md:text-sm lg:text-base text-gold-300 uppercase drop-shadow mt-1 whitespace-nowrap">
                {couple.groom.name}
              </span>
            </div>

            <motion.div
              animate={{ rotate: [-2, 2, -2], y: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-16 md:w-20 lg:w-24 flex-shrink-0 flex items-center justify-center -mt-3"
            >
              <img
                src={`${import.meta.env.BASE_URL}elements/floating-rings-pair.webp`}
                alt="Wedding Rings"
                className="w-full h-auto object-contain filter drop-shadow-[0_0_15px_rgba(255,215,0,0.6)]"
              />
            </motion.div>

            <div className="flex flex-col items-center">
              <span className="font-moulpali text-4xl md:text-5xl lg:text-[64px] text-white drop-shadow-[0_2px_22px_rgba(255,255,255,0.45)] tracking-normal leading-snug whitespace-nowrap">
                {lang === 'kh' ? 'នីសា' : couple.bride.name.split(' ')[1] || couple.bride.name}
              </span>
              <span className="font-serif font-bold tracking-[0.22em] md:tracking-[0.28em] text-xs md:text-sm lg:text-base text-gold-300 uppercase drop-shadow mt-1 whitespace-nowrap">
                {couple.bride.name}
              </span>
            </div>
          </div>

          {/* Subtitle / Invitation Text */}
          <div className="font-moulpali text-[10.5px] min-[380px]:text-[11.5px] sm:text-xs md:text-sm lg:text-[15px] text-gold-200/90 max-w-2xl mx-auto leading-relaxed text-center pt-0.5 sm:pt-1 drop-shadow tracking-normal">
            {lang === 'kh' ? (
              <>
                <p>សូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាងកញ្ញា ចូលរួមជា</p>
                <p className="mt-0.5">អធិបតី និងជាភ្ញៀវកិត្តិយស</p>
              </>
            ) : (
              <p className="font-serif">{event.subtitle}</p>
            )}
          </div>

          {/* Gold Diamond Divider Line */}
          <div className="w-full max-w-[190px] min-[380px]:max-w-[230px] sm:max-w-sm md:max-w-md lg:max-w-xl mx-auto py-0.5 sm:py-1 flex items-center justify-center">
            <img
              src={`${import.meta.env.BASE_URL}elements/gold-diamond-divider-line.webp`}
              alt=""
              className="w-full h-auto max-h-2.5 sm:max-h-4 md:max-h-5 object-contain opacity-95 filter drop-shadow-[0_0_8px_rgba(255,215,0,0.35)]"
            />
          </div>

          {/* Primary Wedding Date (Wraps cleanly inside iPad/Mobile arch, single line on Desktop) */}
          <h3 className="font-moulpali text-[17px] min-[380px]:text-[19px] min-[420px]:text-[21px] sm:text-2xl md:text-3xl lg:text-[42px] text-gold-100 drop-shadow-[0_2px_22px_rgba(212,175,55,0.5)] tracking-normal leading-snug py-0.5 lg:whitespace-nowrap max-w-[260px] min-[380px]:max-w-xs sm:max-w-md lg:max-w-none mx-auto">
            {lang === 'kh' ? 'ថ្ងៃសៅរ៍ ១៥ ខែឧសភា ឆ្នាំ២០២៧' : 'Saturday, May 15, 2027'}
          </h3>

          {/* Lunar Calendar Date */}
          <p className="font-moulpali text-[10px] min-[380px]:text-[11px] sm:text-xs md:text-sm text-gold-300/85 tracking-normal leading-relaxed drop-shadow max-w-[250px] min-[380px]:max-w-xs sm:max-w-lg mx-auto">
            {lang === 'kh'
              ? (config.event.lunarDate || 'ថ្ងៃសៅរ៍ ១០កើត ខែពិសាខ ឆ្នាំថោះ នព្វស័ក ព.ស. ២៥៧១')
              : 'Saturday, 10th Waxing Moon of Visakha, Year of the Rabbit, B.E. 2571'}
          </p>

          {/* Gold Diamond Divider Line */}
          <div className="w-full max-w-[180px] min-[380px]:max-w-[220px] sm:max-w-sm md:max-w-md lg:max-w-xl mx-auto py-0.5 sm:py-1 flex items-center justify-center">
            <img
              src={`${import.meta.env.BASE_URL}elements/gold-diamond-divider-line.webp`}
              alt=""
              className="w-full h-auto max-h-2.5 sm:max-h-4 md:max-h-5 object-contain opacity-95 filter drop-shadow-[0_0_8px_rgba(255,215,0,0.35)]"
            />
          </div>

          {/* Venue Tag & View Map (Inline on iPad/Desktop; Venue above RSVP & Map below RSVP on Mobile) */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3.5 text-gold-200 text-xs sm:text-sm md:text-base pt-0.5">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 drop-shadow">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-gold-400 flex-shrink-0" />
              <span className="font-moulpali font-normal text-[11px] min-[380px]:text-xs sm:text-sm md:text-base">
                {lang === 'kh' ? event.venue.khmerName : event.venue.name}
              </span>
            </div>
            <span className="text-gold-500/60 hidden sm:inline">|</span>
            <a
              href="#location"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#location');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded border border-gold-400/60 hover:border-gold-300 text-gold-300 hover:text-white bg-slate-900/50 hover:bg-gold-500/15 text-xs md:text-sm font-moulpali transition-all cursor-pointer shadow-sm"
            >
              <MapIcon className="w-3.5 h-3.5 text-gold-400" />
              <span>{lang === 'kh' ? 'មើលផែនទី' : 'View Map'}</span>
            </a>
          </div>

          {/* Bottom RSVP / Confirm Attendance Button flanked by Diamond Motifs on iPad/Desktop */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 pt-1 sm:pt-1.5 pb-0.5">
            <img
              src={`${import.meta.env.BASE_URL}elements/gold-diamond-cluster.png`}
              alt=""
              className="hidden sm:block w-7 md:w-9 h-auto opacity-90 flex-shrink-0 filter drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick('#rsvp')}
              className="group relative px-6 py-2 min-[380px]:px-8 min-[380px]:py-2.5 sm:px-10 sm:py-2.5 md:px-14 md:py-3 rounded-full font-moulpali text-xs sm:text-sm md:text-base lg:text-lg font-normal text-royal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 shadow-xl shadow-gold-500/30 hover:shadow-gold-500/50 transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              <span>{lang === 'kh' ? 'បញ្ជាក់វត្តមាន' : 'Confirm Attendance (RSVP)'}</span>
            </motion.button>
            <img
              src={`${import.meta.env.BASE_URL}elements/gold-diamond-cluster.png`}
              alt=""
              className="hidden sm:block w-7 md:w-9 h-auto opacity-90 flex-shrink-0 filter drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]"
            />
          </div>

          {/* Mobile View Map Button neatly below RSVP between corner flowers */}
          <div className="sm:hidden pt-0.5">
            <a
              href="#location"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#location');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-gold-400/60 hover:border-gold-300 text-gold-300 hover:text-white bg-slate-900/55 hover:bg-gold-500/15 text-[11px] font-moulpali transition-all cursor-pointer shadow-sm"
            >
              <MapIcon className="w-3.5 h-3.5 text-gold-400" />
              <span>{lang === 'kh' ? 'មើលផែនទី' : 'View Map'}</span>
            </a>
          </div>

        </div>

        {/* Bottom Scroll Prompt */}
        <footer className="relative z-20 flex-shrink-0 px-4 pt-1 pb-3 sm:pb-3 flex justify-center">
          <button
            onClick={onScrollDown}
            className="group flex items-center gap-1.5 text-gold-300/70 hover:text-gold-200 transition-colors focus:outline-none cursor-pointer"
          >
            <span className="font-moulpali text-[10px] sm:text-xs tracking-normal drop-shadow text-center">
              {lang === 'kh' ? 'រំកិលចុះ ដើម្បីទស្សនាកម្មវិធីមង្គលការ & RSVP' : 'Scroll down for wedding program & RSVP'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 text-gold-400 animate-bounce" />
          </button>
        </footer>
      </motion.section>

      {/* Global Slide-out Menu Drawer (Shared across Page 1 & Page 2) */}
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
                    className="p-1 rounded-full text-gold-400 hover:text-white cursor-pointer"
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
                          className="w-full text-left px-4 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-gold-500/15 hover:text-gold-200 border border-transparent hover:border-gold-500/30 transition-all flex items-center justify-between cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <Sparkles className="w-3.5 h-3.5 text-gold-400/60" />
                        </button>
                      );
                    }
                    return (
                      <button
                        key={idx}
                        onClick={() => handleNavClick(item.href!)}
                        className="block w-full text-left px-4 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-gold-500/15 hover:text-gold-200 border border-transparent hover:border-gold-500/30 transition-all cursor-pointer"
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-gold-500/20 text-center">
                <p className="font-moul text-xs text-gold-300">
                  {couple.groom.khmerName} 💍 {couple.bride.khmerName}
                </p>
                <p className="text-[11px] text-slate-400 font-sans mt-1">
                  {event.date} • {event.venue.name}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
