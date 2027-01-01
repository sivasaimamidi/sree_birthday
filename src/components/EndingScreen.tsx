import React from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config';
import { Sparkles, Heart, RotateCcw, ExternalLink } from 'lucide-react';
import { launchCelebration } from '../utils/fireworks';
import { sound } from '../utils/sound';

export const EndingScreen: React.FC = () => {
  const handleReplay = () => {
    sound.playSparkleSound();
    launchCelebration();
  };

  const handleOpenVideoAgain = () => {
    sound.playSparkleSound();
    window.open(CONFIG.VIDEO_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      className="w-full max-w-2xl mx-auto px-6 py-12 flex flex-col items-center justify-center text-center space-y-8 z-20 relative"
    >
      <div className="p-8 sm:p-12 rounded-3xl bg-white/5 border border-white/15 backdrop-blur-xl shadow-2xl space-y-6">
        {/* Sparkle Header */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="text-5xl"
        >
          ✨
        </motion.div>

        {/* Ending Messages */}
        <div className="space-y-4">
          {CONFIG.ENDING_MESSAGES.filter((msg) => msg !== '✨').map((msg, i) => {
            const isHeader = msg.includes('Happy Birthday');
            return (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.25 }}
                className={`${
                  isHeader
                    ? 'text-2xl sm:text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-yellow-200 to-amber-200 pt-4 drop-shadow-[0_0_20px_rgba(255,182,193,0.8)]'
                    : 'text-lg sm:text-2xl font-light text-pink-100/90 font-sans leading-relaxed'
                }`}
              >
                {msg}
              </motion.p>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReplay}
            className="px-6 py-3 rounded-full bg-pink-500/20 border border-pink-300/40 text-pink-200 hover:text-white flex items-center gap-2 text-sm font-medium backdrop-blur-md shadow-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-pink-300" />
            <span>Replay Fireworks</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenVideoAgain}
            className="px-6 py-3 rounded-full bg-amber-500/20 border border-amber-300/40 text-amber-200 hover:text-white flex items-center gap-2 text-sm font-medium backdrop-blur-md shadow-lg transition-colors cursor-pointer"
          >
            <ExternalLink className="w-4 h-4 text-amber-300" />
            <span>Open Video Again</span>
          </motion.button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-pink-200/50">
        <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
        <span>Made with endless love & magic for {CONFIG.RECIPIENT_NAME}</span>
        <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
      </div>
    </motion.div>
  );
};
