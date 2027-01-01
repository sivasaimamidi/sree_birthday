import React from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config';
import { Sparkles } from 'lucide-react';

interface BirthdayWishesProps {
  onComplete?: () => void;
}

export const BirthdayWishes: React.FC<BirthdayWishesProps> = ({ onComplete }) => {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8 flex flex-col items-center justify-center text-center space-y-6 z-20 relative">
      {CONFIG.WISHES.map((line, index) => {
        // Special styling for headers
        const isHeader = line.includes('Happy Birthday') || line.includes('Dear Sree');
        const isEmoji = line === '🎂' || line.includes('✨');

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
              duration: 0.9,
              delay: index * 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full flex justify-center"
          >
            {isEmoji ? (
              <span className="text-4xl md:text-5xl py-2 animate-bounce drop-shadow-[0_0_15px_rgba(255,215,0,0.6)]">
                {line}
              </span>
            ) : isHeader ? (
              <h2
                className={`font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-wide py-2 ${
                  line.includes('Dear Sree')
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200 drop-shadow-[0_0_25px_rgba(255,158,170,0.8)]'
                    : 'text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 to-pink-200 drop-shadow-[0_0_20px_rgba(255,215,0,0.7)]'
                }`}
              >
                {line}
              </h2>
            ) : (
              <p className="text-lg sm:text-2xl md:text-3xl font-light text-pink-100/90 leading-relaxed font-sans max-w-2xl backdrop-blur-xs py-1 px-4 rounded-xl bg-white/5 border border-white/10 shadow-lg hover:border-pink-300/40 transition-colors duration-300">
                {line}
              </p>
            )}
          </motion.div>
        );
      })}

      {/* Decorative Sparkle Divider */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: CONFIG.WISHES.length * 0.35 + 0.5, duration: 0.8 }}
        onAnimationComplete={onComplete}
        className="pt-6 flex items-center gap-3 text-amber-300"
      >
        <Sparkles className="w-6 h-6 animate-spin" style={{ animationDuration: '6s' }} />
        <span className="h-[1px] w-24 bg-gradient-to-r from-transparent via-amber-300/60 to-transparent" />
        <Sparkles className="w-6 h-6 animate-spin" style={{ animationDuration: '6s' }} />
      </motion.div>
    </div>
  );
};
