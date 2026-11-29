import React, { useEffect, useRef } from 'react';

const LOOP_SECONDS = 6;
const TAU = Math.PI * 2;

interface FlowerParticle {
  x: number;
  start: number;
  duration: number;
  phase: number;
  drift: number;
  turn: number;
  angle: number;
  size: number;
  opacity: number;
  image: number;
}

function createFlowers(
  width: number,
  height: number,
  distribution: 'sides' | 'even' = 'even'
): FlowerParticle[] {
  let seed = 71357;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const maxCount = width < 768 ? 20 : 54;
  const minCount = width < 768 ? 14 : 18;
  const count = Math.max(minCount, Math.min(maxCount, Math.round((width * height) / 42000)));
  const scale = Math.max(0.72, Math.min(1.3, Math.sqrt((width * height) / (760 * 1350))));
  const scrollWidth = Math.min(width * 0.94, (height * 0.94 * 760) / 925);
  const sideSpace = (width - scrollWidth) / 2;

  return Array.from({ length: count }, (_, i) => {
    let x = 0;
    let size = 0;
    let opacity = 0;

    if (distribution === 'sides') {
      const center = i % 7 === 0;
      const left = i % 2 === 1;
      const sideX =
        sideSpace > 75
          ? left
            ? random() * sideSpace
            : width - random() * sideSpace
          : left
          ? width * (0.08 + 0.2 * random())
          : width * (0.72 + 0.2 * random());

      x = center ? width * (0.37 + random() * 0.26) : sideX;
      size = (center ? 17 + random() * 10 : 27 + random() * 27) * scale;
      opacity = center ? 0.27 + random() * 0.1 : 0.55 + random() * 0.35;
    } else {
      // Balanced distribution across the entire viewport for full-site rain
      x = width * (0.02 + 0.96 * random());
      // Depth layering: combination of ambient background petals and crisp foreground petals
      const isForeground = (i % 3 === 0);
      size = (isForeground ? 28 + random() * 22 : 16 + random() * 12) * scale;
      opacity = isForeground ? 0.55 + random() * 0.35 : 0.28 + random() * 0.25;
    }

    return {
      x,
      start: ((i + random() * 0.5) * LOOP_SECONDS) / count,
      duration: 4.15 + random() * 1.55,
      phase: random() * TAU,
      drift: (8 + random() * 24) * scale,
      turn: (i % 2 ? 1 : -1) * (0.7 + random() * 0.6),
      angle: random() * TAU,
      size,
      opacity,
      image: i % 3,
    };
  }).sort((a, b) => a.size - b.size);
}

function drawRain(
  context: CanvasRenderingContext2D,
  images: HTMLImageElement[],
  timeSeconds: number,
  flowers: FlowerParticle[],
  width: number,
  height: number
) {
  const t = ((timeSeconds % LOOP_SECONDS) + LOOP_SECONDS) % LOOP_SECONDS;
  const margin = Math.max(90, height * 0.075);
  context.clearRect(0, 0, width, height);

  for (const flower of flowers) {
    const age = (t - flower.start + LOOP_SECONDS) % LOOP_SECONDS;
    if (age > flower.duration) continue;
    const progress = age / flower.duration;
    const y =
      -margin +
      (height + 2 * margin) *
        (progress - (0.06 * Math.sin(TAU * progress)) / TAU);
    if (y < -margin || y > height + margin) continue;
    const x =
      flower.x +
      flower.drift * Math.sin(TAU * progress + flower.phase) +
      4 * Math.sin(2 * TAU * progress + flower.phase);
    const angle =
      flower.angle +
      flower.turn * TAU * progress +
      0.12 * Math.sin(2 * TAU * progress + flower.phase);
    const facing = 0.89 + 0.11 * Math.cos(2 * TAU * progress + flower.phase);
    const edgeFade = Math.min(
      1,
      Math.max(0, (y + margin) / margin),
      Math.max(0, (height + margin - y) / margin)
    );
    const img = images[flower.image];
    if (!img) continue;
    const h = (flower.size * img.height) / img.width;

    context.save();
    context.globalAlpha = flower.opacity * edgeFade;
    context.translate(x, y);
    context.rotate(angle);
    context.scale(facing, 1);
    context.drawImage(img, -flower.size / 2, -h / 2, flower.size, h);
    context.restore();
  }
}

interface RumdulRainProps {
  className?: string;
  isFixed?: boolean;
  distribution?: 'sides' | 'even';
}

export const RumdulRain: React.FC<RumdulRainProps> = ({
  className = '',
  isFixed = false,
  distribution = 'even',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let width = 1;
    let height = 1;
    let initialized = false;
    let flowers: FlowerParticle[] = [];
    let frameId = 0;
    let disposed = false;

    const resize = () => {
      let nextWidth = 1;
      let nextHeight = 1;
      if (isFixed) {
        nextWidth = Math.max(1, Math.round(window.innerWidth));
        nextHeight = Math.max(1, Math.round(window.innerHeight));
        // Ignore mobile browser URL-bar height changes during scroll to prevent mid-scroll canvas stutter
        if (initialized && nextWidth === width && Math.abs(nextHeight - height) < 140) {
          return;
        }
      } else {
        const parent = canvas.parentElement;
        if (!parent) {
          nextWidth = Math.max(1, Math.round(window.innerWidth));
          nextHeight = Math.max(1, Math.round(window.innerHeight));
        } else {
          nextWidth = Math.max(1, Math.round(parent.clientWidth));
          nextHeight = Math.max(1, Math.round(parent.clientHeight));
        }
      }

      width = nextWidth;
      height = nextHeight;
      initialized = true;

      const ratio =
        width < 768
          ? 1
          : Math.max(0.5, Math.min(window.devicePixelRatio || 1, 1.5, 2300 / width, 1500 / height));

      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      flowers = createFlowers(width, height, distribution);
    };

    resize();

    let observer: ResizeObserver | null = null;
    if (isFixed) {
      window.addEventListener('resize', resize);
    } else if (canvas.parentElement) {
      observer = new ResizeObserver(resize);
      observer.observe(canvas.parentElement);
    }

    const baseUrl = import.meta.env.BASE_URL || '/';
    const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

    const images = [1, 2, 3].map((n) => {
      const image = new Image();
      image.src = `${cleanBaseUrl}flowers/rumdul-${n}.png`;
      return image;
    });

    Promise.all(images.map((img) => img.decode()))
      .then(() => {
        if (disposed) return;
        const started = performance.now();

        const tick = (now: number) => {
          drawRain(context, images, (now - started) / 1000, flowers, width, height);
          frameId = requestAnimationFrame(tick);
        };

        frameId = requestAnimationFrame(tick);
      })
      .catch((err) => {
        console.warn('Could not decode Rumdul flower images:', err);
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      if (isFixed) {
        window.removeEventListener('resize', resize);
      } else if (observer) {
        observer.disconnect();
      }
    };
  }, [isFixed, distribution]);

  return (
    <canvas
      ref={canvasRef}
      className={`${
        isFixed
          ? 'fixed inset-0 w-full h-full pointer-events-none'
          : 'absolute inset-0 w-full h-full pointer-events-none'
      } ${className}`}
      aria-hidden="true"
    />
  );
};
