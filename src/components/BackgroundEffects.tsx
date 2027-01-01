import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  opacity: number;
  fadeSpeed: number;
  type: 'heart' | 'star' | 'sparkle' | 'balloon' | 'firefly' | 'butterfly';
  rotation: number;
  rotationSpeed: number;
  wingAngle?: number;
  stringY?: number;
}

export const BackgroundEffects: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const colors = ['#FF9EAA', '#FFD0EC', '#E8A0BF', '#D8B4F8', '#FFD700', '#A0E9FF', '#FFFFFF'];

    // Initialize floating balloons, fireflies, stars
    const backgroundParticles: Particle[] = [];

    // Add 18 balloons
    for (let i = 0; i < 18; i++) {
      backgroundParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 16 + Math.random() * 24,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: -0.3 - Math.random() * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 0.6 + Math.random() * 0.35,
        fadeSpeed: 0,
        type: 'balloon',
        rotation: (Math.random() - 0.5) * 0.2,
        rotationSpeed: (Math.random() - 0.5) * 0.005,
      });
    }

    // Add 35 fireflies
    for (let i = 0; i < 35; i++) {
      backgroundParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 2 + Math.random() * 3.5,
        speedX: (Math.random() - 0.5) * 0.8,
        speedY: (Math.random() - 0.5) * 0.8,
        color: '#FFF099',
        opacity: 0.2 + Math.random() * 0.8,
        fadeSpeed: (Math.random() - 0.5) * 0.02,
        type: 'firefly',
        rotation: 0,
        rotationSpeed: 0,
      });
    }

    // Add 12 butterflies
    for (let i = 0; i < 12; i++) {
      backgroundParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 10 + Math.random() * 12,
        speedX: (Math.random() - 0.5) * 1.2,
        speedY: (Math.random() - 0.5) * 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 0.7 + Math.random() * 0.3,
        fadeSpeed: 0,
        type: 'butterfly',
        rotation: Math.random() * Math.PI,
        rotationSpeed: 0.05,
        wingAngle: 0,
      });
    }

    // Interactive cursor particles
    const interactiveParticles: Particle[] = [];

    const spawnCursorParticles = (x: number, y: number, count = 3) => {
      const types: ('heart' | 'star' | 'sparkle')[] = ['heart', 'star', 'sparkle'];
      for (let i = 0; i < count; i++) {
        interactiveParticles.push({
          x: x + (Math.random() - 0.5) * 15,
          y: y + (Math.random() - 0.5) * 15,
          size: 4 + Math.random() * 10,
          speedX: (Math.random() - 0.5) * 2,
          speedY: (Math.random() - 0.5) * 2 - 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          opacity: 1,
          fadeSpeed: 0.015 + Math.random() * 0.02,
          type: types[Math.floor(Math.random() * types.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.1,
        });
      }
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      spawnCursorParticles(x, y, 2);
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      spawnCursorParticles(x, y, 12);
    };

    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('touchmove', handlePointerMove);
    window.addEventListener('click', handlePointerDown);

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Background Soft Radial Light Rays
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        50,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.8
      );
      gradient.addColorStop(0, 'rgba(255, 230, 245, 0.12)');
      gradient.addColorStop(0.5, 'rgba(232, 160, 191, 0.06)');
      gradient.addColorStop(1, 'rgba(10, 8, 20, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Render & Update Background Particles
      backgroundParticles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        if (p.type === 'balloon') {
          // Reset balloon if it floats off top
          if (p.y < -50) {
            p.y = height + 50;
            p.x = Math.random() * width;
          }
          if (p.x < -30) p.x = width + 30;
          if (p.x > width + 30) p.x = -30;

          // Draw Balloon
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.opacity;

          // Balloon Body
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.75, p.size, 0, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          // Highlight shine
          ctx.beginPath();
          ctx.ellipse(-p.size * 0.25, -p.size * 0.35, p.size * 0.2, p.size * 0.3, -Math.PI / 4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.fill();

          // Knot
          ctx.beginPath();
          ctx.moveTo(-3, p.size);
          ctx.lineTo(3, p.size);
          ctx.lineTo(0, p.size + 4);
          ctx.closePath();
          ctx.fillStyle = p.color;
          ctx.fill();

          // Wavy string
          ctx.beginPath();
          ctx.moveTo(0, p.size + 4);
          ctx.bezierCurveTo(-10, p.size + 20, 10, p.size + 35, 0, p.size + 50);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.restore();
        } else if (p.type === 'firefly') {
          // Bounce off edges smoothly
          if (p.x < 0 || p.x > width) p.speedX *= -1;
          if (p.y < 0 || p.y > height) p.speedY *= -1;

          // Pulse opacity
          p.opacity += p.fadeSpeed;
          if (p.opacity > 0.95 || p.opacity < 0.15) {
            p.fadeSpeed *= -1;
          }

          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.globalAlpha = p.opacity;
          ctx.fill();
          ctx.restore();
        } else if (p.type === 'butterfly') {
          if (p.x < -30) p.x = width + 30;
          if (p.x > width + 30) p.x = -30;
          if (p.y < -30) p.y = height + 30;
          if (p.y > height + 30) p.y = -30;

          if (p.wingAngle !== undefined) {
            p.wingAngle += 0.15;
          }
          const flap = Math.sin(p.wingAngle || 0);

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.opacity;

          // Left wing
          ctx.beginPath();
          ctx.ellipse(-p.size * 0.4 * Math.abs(flap), 0, p.size * 0.5 * Math.abs(flap), p.size * 0.8, -0.3, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          // Right wing
          ctx.beginPath();
          ctx.ellipse(p.size * 0.4 * Math.abs(flap), 0, p.size * 0.5 * Math.abs(flap), p.size * 0.8, 0.3, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          ctx.restore();
        }
      });

      // 3. Render Interactive Cursor Particles
      for (let i = interactiveParticles.length - 1; i >= 0; i--) {
        const p = interactiveParticles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity -= p.fadeSpeed;
        p.rotation += p.rotationSpeed;

        if (p.opacity <= 0) {
          interactiveParticles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;

        if (p.type === 'heart') {
          ctx.beginPath();
          const topCurveHeight = p.size * 0.3;
          ctx.moveTo(0, topCurveHeight);
          ctx.bezierCurveTo(0, 0, -p.size / 2, 0, -p.size / 2, topCurveHeight);
          ctx.bezierCurveTo(-p.size / 2, (p.size + topCurveHeight) / 2, 0, p.size, 0, p.size);
          ctx.bezierCurveTo(0, p.size, p.size / 2, (p.size + topCurveHeight) / 2, p.size / 2, topCurveHeight);
          ctx.bezierCurveTo(p.size / 2, 0, 0, 0, 0, topCurveHeight);
          ctx.fill();
        } else if (p.type === 'star') {
          ctx.beginPath();
          for (let s = 0; s < 5; s++) {
            ctx.lineTo(
              Math.cos(((18 + s * 72) * Math.PI) / 180) * p.size,
              -Math.sin(((18 + s * 72) * Math.PI) / 180) * p.size
            );
            ctx.lineTo(
              Math.cos(((54 + s * 72) * Math.PI) / 180) * (p.size / 2),
              -Math.sin(((54 + s * 72) * Math.PI) / 180) * (p.size / 2)
            );
          }
          ctx.closePath();
          ctx.fill();
        } else {
          // Sparkle star cross
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-p.size, 0);
          ctx.lineTo(p.size, 0);
          ctx.moveTo(0, -p.size);
          ctx.lineTo(0, p.size);
          ctx.stroke();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('click', handlePointerDown);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ touchAction: 'none' }}
    />
  );
};
