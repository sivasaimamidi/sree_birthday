import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LandingScreen } from './components/LandingScreen';
import { BackgroundEffects } from './components/BackgroundEffects';
import { ThreeCanvas } from './components/ThreeCanvas';
import { BirthdayWishes } from './components/BirthdayWishes';
import { SurpriseGiftSection } from './components/SurpriseGiftSection';
import { EndingScreen } from './components/EndingScreen';
import { AudioToggle } from './components/AudioToggle';
import { launchCelebration } from './utils/fireworks';
import { sound } from './utils/sound';
import { CONFIG } from './config';
import { Sparkles, Heart } from 'lucide-react';

export function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [hasWatchedVideo, setHasWatchedVideo] = useState(false);

  const handleStart = () => {
    setHasStarted(true);
    sound.startBackgroundMusic();
    launchCelebration();
  };

  const handleVideoRedirect = () => {
    setHasWatchedVideo(true);
  };

  return (
    <div className="min-h-screen w-full relative bg-[#0d0914] text-white overflow-x-hidden selection:bg-pink-500/30">
      {/* 1. Landing Screen Experience */}
      {!hasStarted && <LandingScreen onStart={handleStart} />}

      {/* 2. Interactive Background Particle Effects Layer */}
      {hasStarted && <BackgroundEffects />}

      {/* 3. Audio Control Toggle */}
      {hasStarted && <AudioToggle />}

      {/* 4. Main Magical Experience Container */}
      <AnimatePresence>
        {hasStarted && (
          <motion.main
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="w-full min-h-screen flex flex-col items-center justify-start pb-24 relative z-20"
          >
            {/* Ambient Background Gradient Glows */}
            <div className="fixed inset-0 pointer-events-none z-0">
              <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-pink-500/15 via-purple-500/15 to-amber-400/15 rounded-full blur-[120px]" />
              <div className="absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-gradient-to-tr from-sky-400/10 to-pink-400/10 rounded-full blur-[100px]" />
            </div>

            {/* Header Title Badge */}
            <motion.header
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="pt-8 pb-4 flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg my-6"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span className="text-xs sm:text-sm font-medium tracking-widest uppercase text-pink-200/90">
                A Special Gift For {CONFIG.RECIPIENT_NAME}
              </span>
              <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
            </motion.header>

            {/* 3D Birthday Cake Stage */}
            <section className="w-full max-w-4xl px-4 flex flex-col items-center">
              <ThreeCanvas mode="cake" isGiftOpen={false} onGiftClick={() => {}} />
            </section>

            {/* Animated Line-by-Line Birthday Wishes */}
            <section className="w-full my-8">
              <BirthdayWishes />
            </section>

            {/* Main Interactive 3D Surprise Gift Box */}
            <section className="w-full my-12">
              <SurpriseGiftSection onVideoRedirect={handleVideoRedirect} />
            </section>

            {/* Ending Screen (Shows after watching video or at bottom) */}
            <section className="w-full my-8">
              <EndingScreen />
            </section>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
