import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThreeCanvas } from './ThreeCanvas';
import { CONFIG } from '../config';
import { launchCelebration, launchSingleFirework } from '../utils/fireworks';
import { sound } from '../utils/sound';
import { Video, Sparkles, Heart } from 'lucide-react';

interface SurpriseGiftSectionProps {
  onVideoRedirect: () => void;
}

export const SurpriseGiftSection: React.FC<SurpriseGiftSectionProps> = ({ onVideoRedirect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showFinalText, setShowFinalText] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const handleOpenGift = () => {
    if (isOpen) return;

    sound.playGiftOpenSound();
    setIsOpen(true);
    launchCelebration();

    // After 800ms show final surprise header
    setTimeout(() => {
      setShowFinalText(true);
    }, 800);

    // After 1.5 seconds delay show Watch Surprise button
    setTimeout(() => {
      setShowButton(true);
      launchSingleFirework(0.5, 0.4);
    }, 2300);
  };

  const handleWatchSurprise = () => {
    sound.playSparkleSound();

    // Open video URL in new browser tab
    window.open(CONFIG.VIDEO_URL, '_blank', 'noopener,noreferrer');

    // Notify parent to transition to ending screen
    onVideoRedirect();
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 flex flex-col items-center justify-center text-center z-20 relative">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="prompt-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
            className="space-y-3 mb-6"
          >
            <div className="text-4xl animate-bounce">🎁</div>
            <h3 className="text-2xl sm:text-4xl font-serif font-semibold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-pink-200 to-amber-200 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
              A Special Surprise Is Waiting For You
            </h3>
            <p className="text-pink-200/80 font-light text-base sm:text-lg tracking-wide">
              Click the gift box below to open
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="opened-header"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-3 mb-6"
          >
            {showFinalText && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <div className="text-5xl animate-pulse">❤️</div>
                <h3 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-yellow-200 drop-shadow-[0_0_25px_rgba(255,158,170,0.8)]">
                  One Final Surprise For You, {CONFIG.RECIPIENT_NAME}
                </h3>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Gift Box Canvas */}
      <div className="w-full max-w-lg my-2 relative">
        <ThreeCanvas mode="gift" isGiftOpen={isOpen} onGiftClick={handleOpenGift} />
      </div>

      {/* Watch Birthday Surprise Button */}
      <AnimatePresence>
        {showButton && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="mt-6 flex flex-col items-center gap-4"
          >
            <motion.button
              onClick={handleWatchSurprise}
              whileHover={{ scale: 1.08, boxShadow: '0 0 40px rgba(255, 158, 170, 0.9)' }}
              whileTap={{ scale: 0.95 }}
              animate={{
                y: [0, -6, 0],
                boxShadow: [
                  '0 0 20px rgba(255, 158, 170, 0.4)',
                  '0 0 35px rgba(255, 215, 0, 0.7)',
                  '0 0 20px rgba(255, 158, 170, 0.4)',
                ],
              }}
              transition={{
                y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                boxShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="relative px-8 py-5 rounded-full bg-gradient-to-r from-pink-500/30 via-purple-600/30 to-amber-500/30 border-2 border-pink-300/60 backdrop-blur-xl flex items-center gap-4 text-white text-lg sm:text-xl font-semibold shadow-2xl cursor-pointer group overflow-hidden"
            >
              {/* Glassmorphism Shine Reflection */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

              <Video className="w-7 h-7 text-pink-300 group-hover:rotate-12 transition-transform duration-300" />
              <span className="tracking-wide drop-shadow-md">🎥 Watch Your Birthday Surprise</span>
              <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
            </motion.button>

            <div className="flex items-center gap-2 text-xs text-pink-200/70">
              <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
              <span>Opens your special video gift</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
