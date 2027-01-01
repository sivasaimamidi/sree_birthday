import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { sound } from '../utils/sound';

export const AudioToggle: React.FC = () => {
  const [muted, setMuted] = useState(sound.getMuted());

  const handleToggle = () => {
    const isPlayingNow = sound.toggleMusic();
    setMuted(!isPlayingNow);
  };

  return (
    <button
      onClick={handleToggle}
      title={muted ? 'Unmute Music' : 'Mute Music'}
      className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-pink-200 hover:text-white hover:bg-white/20 shadow-xl transition-all duration-300 cursor-pointer group"
    >
      {muted ? (
        <VolumeX className="w-5 h-5 text-pink-300 group-hover:scale-110 transition-transform" />
      ) : (
        <Volume2 className="w-5 h-5 text-amber-300 animate-pulse group-hover:scale-110 transition-transform" />
      )}
    </button>
  );
};
