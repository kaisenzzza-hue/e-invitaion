import { useState, useEffect, useRef } from 'react';
import { invitationData } from './data/invitationData';
import { ScrollFirstScreen } from './components/ScrollFirstScreen';
import { CountdownTimer } from './components/CountdownTimer';
import { OurStorySection } from './components/OurStorySection';
import { EventTimeline } from './components/EventTimeline';
import { LocationCard } from './components/LocationCard';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { RSVPForm } from './components/RSVPForm';
import { GiftRegistryModal } from './components/GiftRegistryModal';
import { GuestbookWall } from './components/GuestbookWall';
import { Footer } from './components/Footer';
import { AudioPlayer } from './components/AudioPlayer';
import { rsvpService } from './services/rsvpService';
import { RSVPSubmission } from './types';

export function App() {
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [guestName, setGuestName] = useState<string>('');
  const [wishesList, setWishesList] = useState<RSVPSubmission[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // 1. Parse guest name from URL (?to=Name)
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    if (toParam) {
      setGuestName(toParam);
    }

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

  const handleScrollDown = () => {
    const el = document.getElementById('countdown');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRSVPSubmitted = (newSubmission: RSVPSubmission) => {
    setWishesList((prev) => [newSubmission, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans selection:bg-gold-500/25 selection:text-gold-200">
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
      />

      {/* 2. EVENT DETAILS & CELEBRATION PROGRAM */}
      <main className="relative z-10 space-y-4">
        {/* Live Countdown */}
        <div id="countdown">
          <CountdownTimer targetDate={invitationData.event.targetDate} />
        </div>

        {/* Our Love Story */}
        <OurStorySection story={invitationData.story} />

        {/* Ceremony Timeline */}
        <div id="timeline">
          <EventTimeline events={invitationData.timeline} />
        </div>

        {/* Location & Directions */}
        <div id="location">
          <LocationCard venue={invitationData.event.venue} />
        </div>

        {/* Pre-Wedding Photo Gallery */}
        <PhotoGallerySection gallery={invitationData.gallery} />

        {/* RSVP Form */}
        <div id="rsvp">
          <RSVPForm
            initialGuestName={guestName}
            onSubmitted={handleRSVPSubmitted}
          />
        </div>

        {/* Gift Registry / Bank Accounts */}
        <div id="gifts">
          <GiftRegistryModal accounts={invitationData.banking} />
        </div>

        {/* Wishes & Blessings Wall */}
        <GuestbookWall wishes={wishesList} />

        {/* Footer */}
        <Footer config={invitationData} />
      </main>

      {/* Floating Bottom-Right Music Button */}
      <AudioPlayer
        isPlaying={isPlayingMusic}
        onToggle={handleToggleMusic}
      />
    </div>
  );
}

export default App;
