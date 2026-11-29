import { useState, useEffect, useRef } from 'react';
import { invitationData } from './data/invitationData';
import { ScrollFirstScreen } from './components/ScrollFirstScreen';
import { CountdownTimer } from './components/CountdownTimer';
import { OurStorySection } from './components/OurStorySection';
import { LocationCard } from './components/LocationCard';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { RSVPForm } from './components/RSVPForm';
import { GiftRegistryModal } from './components/GiftRegistryModal';
import { GuestbookWall } from './components/GuestbookWall';
import { Footer } from './components/Footer';
import { AudioPlayer } from './components/AudioPlayer';
import { RumdulRain } from './components/RumdulRain';
import { rsvpService } from './services/rsvpService';
import { RSVPSubmission } from './types';
import { initSmoothScroll, destroySmoothScroll, stopLenis, scrollTo } from './lib/smoothScroll';

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function formatGuestName(raw: string): string {
  const cleaned = safeDecode(raw)
    .replace(/[+_]+/g, ' ')
    .replace(/\s*&\s*/g, ' & ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return '';
  if (/^[a-z0-9\s&.,'-]+$/.test(cleaned)) {
    return cleaned.replace(/\b[a-z]/g, (c) => c.toUpperCase());
  }
  return cleaned;
}

function extractGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return '';
  const { search, pathname } = window.location;

  const rawQueryMatch = search.match(/^\?(?:to|guest|name)=([^#]+)/i);
  if (rawQueryMatch) {
    const valuePart = rawQueryMatch[1].split(/&[a-zA-Z0-9_-]+=/)[0];
    if (valuePart) return formatGuestName(valuePart);
  }

  const params = new URLSearchParams(search);
  const queryName = params.get('to') || params.get('guest') || params.get('name');
  if (queryName) {
    return formatGuestName(queryName);
  }

  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  let slug = pathname;
  if (base && slug.startsWith(base)) {
    slug = slug.slice(base.length);
  }
  slug = slug.replace(/^\/+|\/+$/g, '');
  if (!slug || slug === 'index.html') return '';

  return formatGuestName(slug.split('/')[0]);
}

export function App() {
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [isFlowerRainActive, setIsFlowerRainActive] = useState<boolean>(true);
  const [storyInView, setStoryInView] = useState(false);
  const [activePage, setActivePage] = useState<1 | 2>(1);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState<boolean>(false);
  const [guestName] = useState<string>(() => extractGuestNameFromUrl());
  const [wishesList, setWishesList] = useState<RSVPSubmission[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolledPastHero(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // 0. Always start fresh at top on page load/refresh (no stale scroll restoration)
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    // 1. Initialize Lenis Smooth Scrolling & GSAP Ticker
    initSmoothScroll();
    stopLenis(); // Remain stopped while on Page 1

    // 2. Load wishes
    setWishesList(rsvpService.getAll());

    // 3. Initialize background music
    const audio = new Audio(invitationData.audio.url);
    audio.loop = true;
    audio.preload = 'auto';
    audioRef.current = audio;

    const enableAudioOnInteraction = () => {
      if (audioRef.current && !isPlayingMusic) {
        audioRef.current.play().then(() => {
          setIsPlayingMusic(true);
        }).catch(() => {
          // Handled by direct user click
        });
      }
      window.removeEventListener('click', enableAudioOnInteraction);
    };

    window.addEventListener('click', enableAudioOnInteraction, { once: true });

    return () => {
      audio.pause();
      audioRef.current = null;
      window.removeEventListener('click', enableAudioOnInteraction);
      destroySmoothScroll();
    };
  }, []);

  const handleToggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlayingMusic) {
      audioRef.current.pause();
      setIsPlayingMusic(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlayingMusic(true);
      }).catch((e) => {
        console.error("Audio playback error:", e);
      });
    }
  };

  const handleToggleFlowerRain = () => {
    setIsFlowerRainActive((prev) => !prev);
  };

  const handleScrollDown = () => {
    scrollTo('#countdown', { offset: -20 });
  };

  const handleRSVPSubmitted = (newSubmission: RSVPSubmission) => {
    setWishesList((prev) => [newSubmission, ...prev]);
  };

  return (
    <div className="relative min-h-screen text-slate-100 font-sans selection:bg-gold-500/25 selection:text-gold-200">
      {/* Global Full-Page Fixed Dark Blurred Cover Background Image */}
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#040711] transform-gpu"
        style={{ willChange: 'transform' }}
        aria-hidden="true"
      >
        <img
          src={`${import.meta.env.BASE_URL}couple-bg.jpg`}
          alt=""
          className="w-full h-full object-cover object-[50%_35%] scale-105 blur-[5px] sm:blur-[8px] opacity-60 transform-gpu"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040711]/46 via-[#060b18]/38 to-[#040711]/52" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_28%,rgba(3,6,14,0.48)_100%)]" />
      </div>

      {isFlowerRainActive && !storyInView && (
        <RumdulRain
          isFixed
          distribution="even"
          className="z-20 opacity-80"
        />
      )}

      {/* 1. CINEMATIC PARALLAX SHOWCASE:
          - Screen 1 (Moul Pali Scroll unrolls as you scroll or tap)
          - Parallax Transition (Scroll recedes with depth while Screen 2 glides up)
          - Screen 2 (Ruos Sovanra 💍 OUCH NISA, 4 Date Cards, Lunar Calendar & Venue)
      */}
      <ScrollFirstScreen
        config={invitationData}
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={handleToggleMusic}
        onScrollDown={handleScrollDown}
        guestName={guestName}
        isFlowerRainActive={isFlowerRainActive}
        onToggleFlowerRain={handleToggleFlowerRain}
        onPageChange={setActivePage}
      />

      {/* 2. EVENT DETAILS & CELEBRATION PROGRAM (Hidden while on Page 1 so nothing bleeds behind the intro screen) */}
      <main className={`relative z-10 space-y-4 ${activePage === 1 ? 'hidden' : 'block'}`}>
        <OurStorySection
          story={invitationData.story}
          events={invitationData.timeline}
          galleryCount={invitationData.gallery.length}
          active={activePage === 2}
          onStoryVisibilityChange={setStoryInView}
          afterTimeline={
            <>
              {/* Location & Directions */}
              <div id="location" className="vine-connected-section" data-vine-section="location">
                <LocationCard venue={invitationData.event.venue} />
              </div>

              {/* Pre-Wedding Photo Gallery */}
              <div className="vine-connected-section" data-vine-section="gallery">
                <PhotoGallerySection gallery={invitationData.gallery} />
              </div>

              {/* RSVP Form */}
              <div className="vine-connected-section" data-vine-section="rsvp">
                <RSVPForm
                  initialGuestName={guestName}
                  onSubmitted={handleRSVPSubmitted}
                />
              </div>

              {/* Gift Registry / Bank Accounts */}
              <div className="vine-connected-section" data-vine-section="gifts">
                <GiftRegistryModal accounts={invitationData.banking} />
              </div>

              {/* Wishes & Blessings Wall */}
              <div className="vine-connected-section" data-vine-section="guestbook">
                <GuestbookWall wishes={wishesList} />
              </div>

              {/* Footer */}
              <div className="vine-connected-footer" data-vine-tail-target>
                <Footer config={invitationData} />
              </div>
            </>
          }
        >
          <div id="countdown">
            <CountdownTimer targetDate={invitationData.event.targetDate} />
          </div>
        </OurStorySection>
      </main>

      {/* Floating Bottom-Right Controls (Music & Flower Rain) - Hidden on Page 1 & mobile Page 2 hero to avoid overlap */}
      {activePage === 2 && (
        <AudioPlayer
          isPlaying={isPlayingMusic}
          onToggle={handleToggleMusic}
          isFlowerRainActive={isFlowerRainActive}
          onToggleFlowerRain={handleToggleFlowerRain}
          showOnMobile={isScrolledPastHero}
        />
      )}
    </div>
  );
}

export default App;
