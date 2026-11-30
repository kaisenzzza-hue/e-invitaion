import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, RotateCcw, Sparkles, ChevronDown } from 'lucide-react';

interface ScrollModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinueToDetails?: () => void;
}

const TOTAL_FRAMES = 193;
const FRAME_PREFIX = `${import.meta.env.BASE_URL}frames-transparent/scroll-`;

export const ScrollModal: React.FC<ScrollModalProps> = ({
  isOpen,
  onClose,
  onContinueToDetails,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(1);
  const animFrameIdRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentFrameDisplay, setCurrentFrameDisplay] = useState<number>(1);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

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
      // Fallback search backwards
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

    if (index >= TOTAL_FRAMES) {
      setIsFinished(true);
      setIsPlaying(false);
    }
  }, []);

  const renderTransparentFrame = (
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    img: HTMLImageElement
  ) => {
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    // Clear canvas so transparency remains pure RGBA
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth = canvasWidth;
    let drawHeight = canvasHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
    } else {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      offsetY = (canvasHeight - drawHeight) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    }

    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  // Preload frames when modal is opened
  useEffect(() => {
    if (!isOpen) {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      return;
    }

    imagesRef.current = new Array(TOTAL_FRAMES + 1);
    let loaded = 0;

    // Priority load first 30 frames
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

    // Load remaining frames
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
    }, 200);

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen, handleResize, drawFrame]);

  // 60 FPS Animation Loop
  const playAnimation = useCallback(() => {
    if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);

    let lastTime = performance.now();
    const fpsInterval = 1000 / 60; // 60 FPS

    const loop = (currentTime: number) => {
      const elapsed = currentTime - lastTime;

      if (elapsed >= fpsInterval) {
        lastTime = currentTime - (elapsed % fpsInterval);
        const next = currentFrameRef.current + 1;

        if (next <= TOTAL_FRAMES) {
          drawFrame(next);
          animFrameIdRef.current = requestAnimationFrame(loop);
        } else {
          setIsPlaying(false);
          setIsFinished(true);
        }
      } else {
        animFrameIdRef.current = requestAnimationFrame(loop);
      }
    };

    animFrameIdRef.current = requestAnimationFrame(loop);
  }, [drawFrame]);

  // Start animation when opened and frames are ready
  useEffect(() => {
    if (isOpen && isPlaying && !isFinished) {
      playAnimation();
    }
    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [isOpen, isPlaying, isFinished, playAnimation]);

  const togglePlay = () => {
    if (isPlaying) {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      setIsPlaying(false);
    } else {
      if (currentFrameRef.current >= TOTAL_FRAMES) {
        currentFrameRef.current = 1;
        setIsFinished(false);
      }
      setIsPlaying(true);
      playAnimation();
    }
  };

  const handleReplay = () => {
    if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    currentFrameRef.current = 1;
    setIsFinished(false);
    setIsPlaying(true);
    drawFrame(1);
    playAnimation();
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    setIsPlaying(false);
    const frame = Number(e.target.value);
    drawFrame(frame);
    if (frame >= TOTAL_FRAMES) {
      setIsFinished(true);
    } else {
      setIsFinished(false);
    }
  };

  const progressPercent = Math.round((currentFrameDisplay / TOTAL_FRAMES) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-2 sm:p-4"
          onClick={onClose}
        >
          {/* Ambient Glow */}
          <div className="absolute w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl h-[92vh] flex flex-col justify-between bg-[#070b14]/95 border border-gold-500/30 rounded-3xl p-4 sm:p-6 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gold-500/20 z-20">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-400" />
                <span className="font-moul text-xs sm:text-sm text-gold-gradient tracking-wide">
                  ធៀបការបាលីមង្គលការ
                </span>
                <span className="text-[10px] text-slate-400 font-serif italic hidden min-[400px]:inline">
                  (Moul Pali Scroll)
                </span>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-slate-900 border border-gold-500/30 text-gold-300 hover:text-white hover:border-gold-300 flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Central Canvas for Transparent 193-Frame Animation */}
            <div className="relative flex-1 flex items-center justify-center my-2 overflow-hidden">
              <canvas
                ref={canvasRef}
                className="w-full h-full max-h-[70vh] object-contain filter drop-shadow-[0_15px_35px_rgba(0,0,0,0.8)]"
              />

              {/* Loading Indicator */}
              {loadedCount < 5 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm rounded-2xl">
                  <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin mb-3" />
                  <p className="text-xs text-gold-300 font-khmer tracking-wider">
                    កំពុងបើកធៀបការបាលី...
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Controls Bar */}
            <div className="flex flex-col gap-3 pt-3 border-t border-gold-500/20 z-20">
              {/* Timeline Scrubber Slider */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-400 font-mono w-7 text-right">
                  {currentFrameDisplay}
                </span>
                <input
                  type="range"
                  min={1}
                  max={TOTAL_FRAMES}
                  value={currentFrameDisplay}
                  onChange={handleSliderChange}
                  className="flex-1 accent-gold-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                />
                <span className="text-[10px] text-gold-400/80 font-mono w-9">
                  {progressPercent}%
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={togglePlay}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 border border-gold-500/40 text-gold-200 text-xs font-khmer hover:bg-gold-500/20 transition-all"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-gold-400" />
                        <span>ផ្អាក</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
                        <span>ចាក់</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleReplay}
                    className="p-2 rounded-full bg-slate-900 border border-gold-500/30 text-gold-300 hover:text-white transition-colors"
                    title="Replay from start"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Continue to Details button */}
                <button
                  onClick={() => {
                    onClose();
                    if (onContinueToDetails) onContinueToDetails();
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-khmer text-xs font-semibold transition-all ${
                    isFinished
                      ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-royal-950 shadow-md shadow-gold-500/25 animate-pulse'
                      : 'bg-slate-900 border border-gold-500/30 text-gold-300 hover:text-white'
                  }`}
                >
                  <span>ទស្សនាកម្មវិធី &amp; RSVP</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
