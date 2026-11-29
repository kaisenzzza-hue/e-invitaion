import React from 'react';
import { Volume2, VolumeX, Flower2 } from 'lucide-react';

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  isFlowerRainActive?: boolean;
  onToggleFlowerRain?: () => void;
  showOnMobile?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  isPlaying,
  onToggle,
  isFlowerRainActive,
  onToggleFlowerRain,
  showOnMobile = true,
}) => {
  return (
    <div
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 items-center gap-2 sm:gap-2.5 transition-opacity duration-300 ${
        showOnMobile ? 'flex' : 'hidden sm:flex'
      }`}
    >
      {/* Optional Rumdul Flower Rain Toggle */}
      {onToggleFlowerRain && (
        <button
          onClick={onToggleFlowerRain}
          aria-label="Toggle Rumdul flower rain"
          className={`group relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all duration-300 shadow-xl md:backdrop-blur-md cursor-pointer ${
            isFlowerRainActive
              ? 'bg-slate-900/90 text-gold-300 border border-gold-400 shadow-gold-500/25'
              : 'bg-slate-950/80 text-slate-500 border border-slate-700/60 hover:text-gold-300 hover:border-gold-400/40'
          }`}
        >
          <Flower2
            className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110 ${
              isFlowerRainActive ? 'text-gold-300 animate-spin-slow' : 'text-slate-500'
            }`}
          />
          {/* Floating tooltip */}
          <span className="hidden sm:block absolute right-14 whitespace-nowrap bg-royal-950/95 border border-gold-500/30 text-gold-200 text-xs px-2.5 py-1 rounded shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200">
            {isFlowerRainActive ? 'ផ្អាកផ្ការំដួល (Pause Flowers)' : 'បើកផ្ការំដួល (Show Flowers)'}
          </span>
        </button>
      )}

      {/* Background Music Toggle */}
      <button
        onClick={onToggle}
        aria-label="Toggle background music"
        className={`group relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all duration-300 shadow-xl cursor-pointer ${
          isPlaying
            ? 'bg-gradient-to-tr from-gold-600 to-gold-400 text-royal-950 shadow-gold-500/30'
            : 'bg-royal-950/90 text-gold-300 border border-gold-500/40 hover:border-gold-400'
        }`}
      >
        {isPlaying && (
          <span className="absolute -inset-1 rounded-full bg-gold-400/30 animate-ping opacity-60" />
        )}
        
        {isPlaying ? (
          <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110" />
        ) : (
          <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-gold-400/70" />
        )}

        {/* Floating tooltip */}
        <span className="hidden sm:block absolute right-14 whitespace-nowrap bg-royal-950/95 border border-gold-500/30 text-gold-200 text-xs px-2.5 py-1 rounded shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200">
          {isPlaying ? 'ផ្អាកតន្ត្រី (Pause Music)' : 'ចាក់តន្ត្រី (Play Music)'}
        </span>
      </button>
    </div>
  );
};
