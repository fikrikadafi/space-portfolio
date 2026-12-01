import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: width / 2, y: height / 2, active: false };

    const STAR_COUNT = Math.min(200, Math.floor((width * height) / 7500));
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.3,
      depth: Math.random() * 0.8 + 0.2,
      alpha: Math.random() * 0.65 + 0.25,
      twinkleSpeed: Math.random() * 0.018 + 0.005,
      phase: Math.random() * Math.PI * 2,
      isBlue: Math.random() > 0.78,
    }));

    const meteors = [];
    let meteorTimer = 0;

    const spawnMeteor = () => {
      const startX = Math.random() * width * 1.1;
      const startY = Math.random() * height * 0.4;
      meteors.push({
        x: startX,
        y: startY,
        vx: -(Math.random() * 5 + 6),
        vy: Math.random() * 3 + 3.2,
        length: Math.random() * 90 + 70,
        alpha: 1,
      });
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseleave', handlePointerLeave);

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      const offsetX = pointer.active ? (pointer.x - width / 2) * 0.025 : 0;
      const offsetY = pointer.active ? (pointer.y - height / 2) * 0.025 : 0;

      // Draw twinkling parallax stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y -= s.depth * 0.08;
        if (s.y < -5) {
          s.y = height + 5;
          s.x = Math.random() * width;
        }

        const sx = (s.x - offsetX * s.depth + width) % width;
        const sy = (s.y - offsetY * s.depth + height) % height;
        const twinkle = 0.55 + 0.45 * Math.sin(time * s.twinkleSpeed * 0.06 + s.phase);
        const alpha = s.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.isBlue
          ? `rgba(92, 148, 255, ${alpha})`
          : `rgba(226, 236, 255, ${alpha})`;
        ctx.fill();

        // Subtle interactive constellation links near cursor
        if (pointer.active) {
          const dx = pointer.x - sx;
          const dy = pointer.y - sy;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(44, 103, 237, ${(1 - dist / 130) * 0.25})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Periodically spawn shooting stars
      meteorTimer += 1;
      if (meteorTimer > 190) {
        meteorTimer = 0;
        if (Math.random() > 0.25) spawnMeteor();
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.alpha -= 0.016;

        if (m.alpha <= 0) {
          meteors.splice(i, 1);
          continue;
        }

        const tailX = m.x - m.vx * (m.length / 8);
        const tailY = m.y - m.vy * (m.length / 8);
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
        grad.addColorStop(0.35, `rgba(44, 103, 237, ${m.alpha * 0.85})`);
        grad.addColorStop(1, 'rgba(44, 103, 237, 0)');

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03050c]">
      {/* Subtle space grid */}
      <div className="space-grid absolute inset-0 opacity-45" />

      {/* Drifting cosmic nebula clouds */}
      <motion.div
        animate={{
          x: [0, 40, -25, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-44 -left-32 h-[540px] w-[540px] rounded-full bg-[#2c67ed]/16 blur-[140px]"
      />
      <motion.div
        animate={{
          x: [0, -45, 30, 0],
          y: [0, 35, -25, 0],
          scale: [1, 0.94, 1.1, 1],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-[#2c67ed]/12 blur-[160px]"
      />
      <motion.div
        animate={{
          x: [0, 25, -20, 0],
          y: [0, 25, -20, 0],
        }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-48 left-1/3 h-[500px] w-[500px] rounded-full bg-indigo-600/12 blur-[150px]"
      />

      {/* Interactive starfield & meteors */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(2,4,10,0.75)_100%)]" />
    </div>
  );
}
