import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, ChevronDown, Sparkles } from 'lucide-react';

interface ScrollCanvasSequenceProps {
  totalFrames?: number;
  framePrefix?: string;
  onScrollProgress?: (progress: number) => void;
}

const TOTAL_FRAMES = 193;
const FRAME_PREFIX = `${import.meta.env.BASE_URL}frames-transparent/scroll-`;

export const ScrollCanvasSequence: React.FC<ScrollCanvasSequenceProps> = ({
  totalFrames = TOTAL_FRAMES,
  framePrefix = FRAME_PREFIX,
  onScrollProgress,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(1);
  const autoPlayAnimRef = useRef<number | null>(null);

  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isPlayingAuto, setIsPlayingAuto] = useState<boolean>(false);
  const [currentFrameDisplay, setCurrentFrameDisplay] = useState<number>(1);

  // Format frame number to 3 digits (e.g., scroll-001.webp)
  const getFrameUrl = (index: number) => {
    const padded = index.toString().padStart(3, '0');
    return `${framePrefix}${padded}.webp`;
  };

  // Draw image on canvas maintaining aspect ratio and centering
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Fallback: search backwards for latest loaded frame
      for (let i = index - 1; i >= 1; i--) {
        const fallbackImg = imagesRef.current[i];
        if (fallbackImg && fallbackImg.complete && fallbackImg.naturalWidth > 0) {
          renderImage(ctx, canvas, fallbackImg);
          return;
        }
      }
      return;
    }

    renderImage(ctx, canvas, img);
    currentFrameRef.current = index;
    setCurrentFrameDisplay(index);
  }, []);

  const renderImage = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Cover / Contain math (contain to preserve complete invitation scroll art)
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth = canvasWidth;
    let drawHeight = canvasHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      // Canvas is wider than image
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
    } else {
      // Canvas is taller than image
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      offsetY = (canvasHeight - drawHeight) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Resize canvas according to device pixel ratio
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

  // Initial Preloading
  useEffect(() => {
    imagesRef.current = new Array(totalFrames + 1);
    let loaded = 0;

    // Preload first 20 frames prioritized
    const priorityLimit = Math.min(20, totalFrames);
    for (let i = 1; i <= priorityLimit; i++) {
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

    // Lazy load the rest in background
    const timer = setTimeout(() => {
      for (let i = priorityLimit + 1; i <= totalFrames; i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        img.onload = () => {
          loaded++;
          setLoadedCount(loaded);
        };
        imagesRef.current[i] = img;
      }
    }, 400);

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [totalFrames, handleResize, drawFrame]);

  // Handle Scroll Progress
  useEffect(() => {
    const onScroll = () => {
      if (isPlayingAuto) return; // let auto-play control frame if active
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;

      if (totalScrollable <= 0) return;

      // Calculate progress from 0 to 1
      const progress = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);
      
      const targetFrame = Math.min(
        Math.max(Math.floor(progress * (totalFrames - 1)) + 1, 1),
        totalFrames
      );

      if (targetFrame !== currentFrameRef.current) {
        requestAnimationFrame(() => drawFrame(targetFrame));
      }

      if (onScrollProgress) {
        onScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [totalFrames, isPlayingAuto, drawFrame, onScrollProgress]);

  // Auto-Play Controller (watch unroll like video)
  const toggleAutoPlay = () => {
    if (isPlayingAuto) {
      if (autoPlayAnimRef.current) cancelAnimationFrame(autoPlayAnimRef.current);
      setIsPlayingAuto(false);
      return;
    }

    setIsPlayingAuto(true);
    let current = currentFrameRef.current >= totalFrames ? 1 : currentFrameRef.current;

    let lastTime = performance.now();
    const fpsInterval = 1000 / 30; // 30 FPS smooth unroll

    const loop = (time: number) => {
      const elapsed = time - lastTime;

      if (elapsed > fpsInterval) {
        lastTime = time - (elapsed % fpsInterval);
        current++;

        if (current <= totalFrames) {
          drawFrame(current);
          autoPlayAnimRef.current = requestAnimationFrame(loop);
        } else {
          setIsPlayingAuto(false);
        }
      } else {
        autoPlayAnimRef.current = requestAnimationFrame(loop);
      }
    };

    autoPlayAnimRef.current = requestAnimationFrame(loop);
  };

  const resetScroll = () => {
    if (autoPlayAnimRef.current) cancelAnimationFrame(autoPlayAnimRef.current);
    setIsPlayingAuto(false);
    drawFrame(1);
  };

  const progressPercent = Math.round((currentFrameDisplay / totalFrames) * 100);

  return (
    <div id="moulpali-scroll" ref={containerRef} className="relative w-full h-[280vh]">
      {/* Sticky Canvas Viewport */}
      <div className="sticky top-0 w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-black via-[#0d1424] to-[#080c14]">
        
        {/* Ornate title above canvas */}
        <div className="absolute top-4 sm:top-6 z-20 text-center px-4">
          <p className="font-moul text-xs sm:text-sm text-gold-gradient tracking-wide">
            ធៀបការបាលីមង្គលការ
          </p>
          <p className="font-serif italic text-[11px] sm:text-xs text-gold-400/70">
            Royal Moul Pali Scroll
          </p>
        </div>
        
        {/* Ambient background lighting */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[120px]" />
        </div>

        {/* Canvas Display */}
        <div className="relative w-full max-w-lg h-[75vh] sm:h-[82vh] flex items-center justify-center px-4">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
          />

          {/* Loading indicator if initial frames are still buffering */}
          {loadedCount < 5 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-royal-950/80 backdrop-blur-sm rounded-xl">
              <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-xs text-gold-300 font-serif tracking-widest uppercase">
                Preparing Royal Scroll...
              </p>
            </div>
          )}
        </div>

        {/* Floating Controls Bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-royal-900/85 backdrop-blur-md px-4 py-2 rounded-full border border-gold-500/30 shadow-xl z-20">
          <button
            onClick={toggleAutoPlay}
            className="flex items-center gap-1.5 text-xs font-serif font-medium text-gold-200 hover:text-white transition-colors"
          >
            {isPlayingAuto ? (
              <>
                <Pause className="w-4 h-4 text-gold-400" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 text-gold-400 fill-gold-400" />
                <span>Auto Unroll</span>
              </>
            )}
          </button>

          <span className="w-1 h-3 bg-gold-500/30 rounded-full" />

          <button
            onClick={resetScroll}
            aria-label="Reset scroll animation"
            className="text-gold-300 hover:text-white transition-colors p-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <span className="w-1 h-3 bg-gold-500/30 rounded-full" />

          <span className="text-[11px] font-sans font-medium text-gold-400/80 tabular-nums">
            {progressPercent}%
          </span>
        </div>

        {/* Scroll helper indicator at start */}
        {progressPercent < 15 && !isPlayingAuto && (
          <div className="absolute bottom-20 flex flex-col items-center gap-1 text-gold-300/70 pointer-events-none animate-bounce">
            <span className="text-[11px] tracking-widest uppercase font-serif">Scroll to Unroll</span>
            <ChevronDown className="w-4 h-4 text-gold-400" />
          </div>
        )}

        {/* Completion badge */}
        {progressPercent >= 95 && (
          <div className="absolute bottom-20 flex items-center gap-1.5 text-xs font-serif text-gold-300 bg-gold-500/20 px-3 py-1 rounded-full border border-gold-400/40 pointer-events-none animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Invitation Fully Revealed</span>
          </div>
        )}
      </div>
    </div>
  );
};
