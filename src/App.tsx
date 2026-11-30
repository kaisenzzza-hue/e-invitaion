import { useState, useEffect, useRef } from 'react';
import { invitationData } from './data/invitationData';
import { ScrollFirstScreen } from './components/ScrollFirstScreen';
import { CountdownTimer } from './components/CountdownTimer';
import { FamilyBlessing } from './components/FamilyBlessing';
import { OurStorySection } from './components/OurStorySection';
import { LocationCard } from './components/LocationCard';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { DressCodeAndLogistics } from './components/DressCodeAndLogistics';
import { RSVPForm } from './components/RSVPForm';
import { GiftRegistryModal } from './components/GiftRegistryModal';
import { GuestbookWall } from './components/GuestbookWall';
import { Footer } from './components/Footer';
import { AudioPlayer } from './components/AudioPlayer';
import { RumdulRain } from './components/RumdulRain';
import { InviteLinkBuilderModal } from './components/InviteLinkBuilderModal';
import { LanguageProvider } from './i18n/LanguageContext';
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

function shouldOpenBuilderFromUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('builder') === '1' || params.get('share') === '1';
}

export function App() {
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [isFlowerRainActive, setIsFlowerRainActive] = useState<boolean>(true);
  const [storyInView, setStoryInView] = useState(false);
  const [activePage, setActivePage] = useState<1 | 2>(1);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState<boolean>(false);
  const [isLinkBuilderOpen, setIsLinkBuilderOpen] = useState<boolean>(() => shouldOpenBuilderFromUrl());
  const [guestName] = useState<string>(() => extractGuestNameFromUrl());
  const [wishesList, setWishesList] = useState<RSVPSubmission[]>(() => rsvpService.getAll());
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

    // 2. Load local & remote wishes (if webhook configured)
    let cancelled = false;
    rsvpService.fetchRemoteWishes().then((remoteWishes) => {
      if (!cancelled) {
        setWishesList(remoteWishes);
      }
    });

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
      cancelled = true;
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

  const handleRefreshWishes = async () => {
    const latest = await rsvpService.fetchRemoteWishes();
    setWishesList(latest);
  };

  return (
    <LanguageProvider>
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

        {/* 1. CINEMATIC PARALLAX SHOWCASE */}
        <ScrollFirstScreen
          config={invitationData}
          isPlayingMusic={isPlayingMusic}
          onToggleMusic={handleToggleMusic}
          onScrollDown={handleScrollDown}
          guestName={guestName}
          isFlowerRainActive={isFlowerRainActive}
          onToggleFlowerRain={handleToggleFlowerRain}
          onPageChange={setActivePage}
          onOpenLinkBuilder={() => setIsLinkBuilderOpen(true)}
        />

        {/* 2. EVENT DETAILS & CELEBRATION PROGRAM */}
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

                {/* Dress Code, Arrival & Family Coordinators */}
                <div className="vine-connected-section" data-vine-section="details">
                  <DressCodeAndLogistics config={invitationData} />
                </div>

                {/* RSVP Form */}
                <div className="vine-connected-section" data-vine-section="rsvp">
                  <RSVPForm
                    initialGuestName={guestName}
                    config={invitationData}
                    onSubmitted={handleRSVPSubmitted}
                  />
                </div>

                {/* Gift Registry / Bank Accounts */}
                <div className="vine-connected-section" data-vine-section="gifts">
                  <GiftRegistryModal accounts={invitationData.banking} />
                </div>

                {/* Wishes & Blessings Wall */}
                <div className="vine-connected-section" data-vine-section="guestbook">
                  <GuestbookWall wishes={wishesList} onRefresh={handleRefreshWishes} />
                </div>

                {/* Footer */}
                <div className="vine-connected-footer" data-vine-tail-target>
                  <Footer config={invitationData} />
                </div>
              </>
            }
          >
            <div id="countdown">
              <FamilyBlessing couple={invitationData.couple} />
              <CountdownTimer targetDate={invitationData.event.targetDate} />
            </div>
          </OurStorySection>
        </main>

        {/* Floating Bottom-Right Controls (Music & Flower Rain) */}
        {activePage === 2 && (
          <AudioPlayer
            isPlaying={isPlayingMusic}
            onToggle={handleToggleMusic}
            isFlowerRainActive={isFlowerRainActive}
            onToggleFlowerRain={handleToggleFlowerRain}
            showOnMobile={isScrolledPastHero}
          />
        )}

        {/* Host Tool: Personalized Guest Invite Link Generator */}
        <InviteLinkBuilderModal
          isOpen={isLinkBuilderOpen}
          onClose={() => setIsLinkBuilderOpen(false)}
          config={invitationData}
        />
      </div>
    </LanguageProvider>
  );
}

export default App;
