import confetti from 'canvas-confetti';
import { sound } from './sound';

// Massive multi-stage celebration blast
export const launchCelebration = () => {
  sound.playCelebrationSound();

  const count = 200;
  const defaults = {
    origin: { y: 0.7 },
    colors: ['#FF9EAA', '#FFD0EC', '#E8A0BF', '#D8B4F8', '#FFD700', '#A0E9FF', '#FFFFFF'],
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
  });

  fire(0.2, {
    spread: 60,
  });

  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });

  // Additional staggered fireworks bursts
  setTimeout(() => launchSingleFirework(0.2, 0.3), 300);
  setTimeout(() => launchSingleFirework(0.8, 0.4), 600);
  setTimeout(() => launchSingleFirework(0.5, 0.25), 900);
};

// Launch a single realistic firework at specific screen coordinates
export const launchSingleFirework = (x = 0.5, y = 0.5) => {
  sound.playFireworkSound();

  confetti({
    particleCount: 80,
    spread: 100,
    origin: { x, y },
    colors: ['#FFD700', '#FF9EAA', '#D8B4F8', '#A0E9FF', '#FFFFFF'],
    ticks: 200,
    gravity: 0.8,
    decay: 0.94,
    startVelocity: 30,
    shapes: ['star', 'circle'],
    scalar: 1.1,
  });
};
