import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function EngineeringBackground() {
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: width / 2, y: height / 2, active: false };

    // Finite-element style ambient mesh nodes & organic particles
    const NODE_COUNT = Math.min(72, Math.floor((width * height) / 18000));
    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: Math.random() * 1.8 + 0.9,
      isMoss: Math.random() > 0.38,
      phase: Math.random() * Math.PI * 2,
    }));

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

      // Subtle flowing topographic wave contours
      for (let w = 0; w < 4; w++) {
        ctx.beginPath();
        const baseY = height * (0.22 + w * 0.2);
        const amp = 22 + w * 8;
        const freq = 0.0022 + w * 0.0005;
        const speed = time * (0.00025 + w * 0.00008);

        for (let x = 0; x <= width; x += 28) {
          const y =
            baseY +
            Math.sin(x * freq + speed + w) * amp +
            Math.cos(x * freq * 0.55 - speed * 0.8) * (amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          w % 2 === 0
            ? 'rgba(104, 140, 88, 0.08)'
            : 'rgba(160, 166, 160, 0.05)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Update nodes & draw FEM / structural lattice connections
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        const pulse = 0.65 + 0.35 * Math.sin(time * 0.002 + a.phase);

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fillStyle = a.isMoss
          ? `rgba(128, 164, 108, ${0.42 * pulse})`
          : `rgba(175, 180, 175, ${0.28 * pulse})`;
        ctx.fill();

        // Connect neighboring mesh nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(98, 134, 84, ${(1 - dist / 145) * 0.14})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Interactive cursor CAD triangulation
        if (pointer.active) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 165) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(146, 178, 124, ${(1 - dist / 165) * 0.3})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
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
    <>
      {/* Top scroll progress indicator */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-zinc-500 via-[#5c844c] to-[#a7c294] shadow-[0_0_12px_rgba(108,147,92,0.65)]"
      />

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#070807] via-[#111411] to-[#131d13]">
        {/* Architectural CAD grid */}
        <div className="cad-grid absolute inset-0 opacity-60" />

        {/* Organic gradient ambient light washes (Charcoal & Moss Green) */}
        <motion.div
          animate={{
            x: [0, 36, -24, 0],
            y: [0, -24, 18, 0],
            scale: [1, 1.07, 0.96, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-44 -left-32 h-[540px] w-[540px] rounded-full bg-[#3f5e36]/22 blur-[145px]"
        />
        <motion.div
          animate={{
            x: [0, -40, 26, 0],
            y: [0, 32, -22, 0],
            scale: [1, 0.95, 1.09, 1],
          }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-40 h-[580px] w-[580px] rounded-full bg-[#576355]/18 blur-[160px]"
        />
        <motion.div
          animate={{
            x: [0, 22, -18, 0],
            y: [0, 24, -18, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-48 left-1/3 h-[500px] w-[500px] rounded-full bg-[#4e7242]/18 blur-[150px]"
        />

        {/* Interactive FEM mesh & contour wave canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Grounded charcoal vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(6,8,6,0.78)_100%)]" />
      </div>
    </>
  );
}
