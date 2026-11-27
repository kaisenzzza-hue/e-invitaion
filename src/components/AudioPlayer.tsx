import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isPlaying, onToggle }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={onToggle}
        aria-label="Toggle background music"
        className={`group relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 shadow-xl ${
          isPlaying
            ? 'bg-gradient-to-tr from-gold-600 to-gold-400 text-royal-950 shadow-gold-500/30'
            : 'bg-royal-950/90 text-gold-300 border border-gold-500/40 hover:border-gold-400'
        }`}
      >
        {isPlaying && (
          <span className="absolute -inset-1 rounded-full bg-gold-400/30 animate-ping opacity-60" />
        )}
        
        {isPlaying ? (
          <Volume2 className="w-5 h-5 transition-transform group-hover:scale-110" />
        ) : (
          <VolumeX className="w-5 h-5 text-gold-400/70" />
        )}

        {/* Floating tooltip */}
        <span className="absolute right-14 whitespace-nowrap bg-royal-950/95 border border-gold-500/30 text-gold-200 text-xs px-2.5 py-1 rounded shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200">
          {isPlaying ? 'Pause Music' : 'Play Music'}
        </span>
      </button>
    </div>
  );
};
