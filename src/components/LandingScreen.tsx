import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

interface LandingScreenProps {
  onStart: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onStart }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      onClick={!loading ? onStart : undefined}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white px-6 cursor-pointer select-none overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Glowing Particle Ring */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-t-pink-400 border-r-purple-400 border-b-yellow-300 border-l-cyan-300 blur-[1px]"
              />
              <motion.div
                animate={{ scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Sparkles className="w-10 h-10 text-pink-300 animate-pulse" />
              </motion.div>
            </div>

            <motion.p
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="text-pink-200/80 font-light text-sm tracking-widest uppercase"
            >
              Preparing your magical surprise...
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="prompt"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="flex flex-col items-center text-center max-w-lg space-y-8"
          >
            {/* Sparkle Icon Header */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-4xl"
            >
              ✨
            </motion.div>

            {/* Glowing Message */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-purple-200 to-amber-100 font-medium leading-relaxed drop-shadow-[0_0_15px_rgba(255,182,193,0.5)]">
              &quot;Someone prepared something special just for you...&quot;
            </h1>

            {/* Glowing Tap Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 0 15px rgba(255,182,193,0.3)',
                  '0 0 35px rgba(255,182,193,0.7)',
                  '0 0 15px rgba(255,182,193,0.3)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-6 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-pink-500/20 border border-pink-300/40 backdrop-blur-md flex items-center gap-3 text-pink-100 font-medium tracking-wide shadow-xl group cursor-pointer"
            >
              <Heart className="w-5 h-5 text-pink-400 fill-pink-400 group-hover:scale-125 transition-transform duration-300" />
              <span>Tap Anywhere To Begin</span>
              <Sparkles className="w-5 h-5 text-yellow-300" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
