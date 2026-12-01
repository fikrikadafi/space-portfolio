import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, Cpu, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function TypewriterRole({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 72);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1750);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 38);
    } else if (isDeleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 220);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex, roles]);

  return (
    <span className="inline-flex items-center font-mono text-lg font-medium text-[#7aa7ff] sm:text-2xl md:text-[1.65rem]">
      <span className="mr-2 text-[#2c67ed]">&gt;_</span>
      <span className="min-h-[1.5em] drop-shadow-[0_0_14px_rgba(44,103,237,0.55)]">
        {displayed}
      </span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
        className="ml-1 inline-block h-6 w-[3px] rounded-full bg-[#2c67ed] shadow-[0_0_12px_#2c67ed] sm:h-7"
      />
    </span>
  );
}

export default function HeroSection() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-28 pb-16 sm:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left Main Content */}
        <div className="relative z-10 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#2c67ed]/40 bg-[#2c67ed]/10 px-4 py-1.5 text-xs font-medium tracking-wider text-blue-200 uppercase shadow-[0_0_20px_rgba(44,103,237,0.25)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2c67ed] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2c67ed]" />
            </span>
            <span>Space Telemetry Active</span>
            <span className="text-slate-500">•</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="h-3 w-3 text-[#2c67ed]" />
              Palembang, ID
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mb-2 font-mono text-xs tracking-[0.26em] text-slate-400 uppercase sm:text-sm"
          >
            Hello, Universe — I am
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
          >
            <span className="block">Muhammad Fikri</span>
            <span className="bg-gradient-to-r from-white via-blue-200 to-[#2c67ed] bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(44,103,237,0.35)]">
              Kadafi
            </span>
          </motion.h1>

          {/* Auto-typing alternating titles */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-5 flex min-h-[2.6rem] items-center"
          >
            <TypewriterRole roles={PROFILE.typingRoles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            {PROFILE.heroSummary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('portfolio')}
              className="group relative inline-flex items-center gap-2 rounded-full bg-[#2c67ed] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(44,103,237,0.65)] transition hover:scale-[1.02] hover:bg-[#3a75f5] hover:shadow-[0_0_40px_rgba(44,103,237,0.85)]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Explore Portfolio</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-[#2c67ed]/45 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:border-[#2c67ed] hover:bg-[#2c67ed]/15 hover:text-white hover:shadow-[0_0_24px_rgba(44,103,237,0.35)]"
            >
              <span>Transmit Message</span>
            </button>
          </motion.div>

          {/* Quick Telemetry Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-400"
          >
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-[#2c67ed]" />
              <span>200+ CAD & Multiphysics Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#2c67ed]" />
              <span>B.Eng Mechanical • GPA 3.82/4.00</span>
            </div>
          </motion.div>
        </div>

        {/* Right Cosmic Orbital Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
            {/* Ambient core aura */}
            <div className="absolute h-56 w-56 rounded-full bg-[#2c67ed]/25 blur-[70px]" />

            {/* Outer dashed orbit */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-[#2c67ed]/35"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#2c67ed] shadow-[0_0_16px_#2c67ed]" />
              <span className="absolute bottom-6 left-8 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />
            </motion.div>

            {/* Middle tilted orbit */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-7 rounded-full border border-[#2c67ed]/30 shadow-[inset_0_0_30px_rgba(44,103,237,0.12)]"
            >
              <span className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_#ffffff]" />
            </motion.div>

            {/* Inner glowing ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-16 rounded-full border border-blue-400/25"
            >
              <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#2c67ed] shadow-[0_0_12px_#2c67ed]" />
            </motion.div>

            {/* Central Core Card */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-space relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-full border border-[#2c67ed]/55 p-4 text-center shadow-[0_0_45px_rgba(44,103,237,0.4)] sm:h-48 sm:w-48"
            >
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="h-full w-full rounded-full object-cover object-top opacity-95 ring-2 ring-[#2c67ed]/50"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#03050c]/60 via-transparent to-transparent" />
              <span className="absolute -bottom-3 rounded-full border border-[#2c67ed]/60 bg-[#050a18] px-3 py-1 font-mono text-[10px] font-semibold tracking-widest text-blue-300 uppercase shadow-[0_0_16px_rgba(44,103,237,0.5)]">
                ENG • DEV
              </span>
            </motion.div>

            {/* Floating telemetry chips */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-space absolute -top-2 right-0 rounded-xl border border-[#2c67ed]/40 px-3 py-2 shadow-[0_0_20px_rgba(44,103,237,0.25)] sm:right-2"
            >
              <p className="font-mono text-[10px] text-slate-400">SIMULATIONS</p>
              <p className="font-display text-sm font-bold text-white">200+ CAE</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="glass-space absolute bottom-2 -left-2 rounded-xl border border-[#2c67ed]/40 px-3 py-2 shadow-[0_0_20px_rgba(44,103,237,0.25)] sm:left-0"
            >
              <p className="font-mono text-[10px] text-slate-400">INSPECTIONS</p>
              <p className="font-display text-sm font-bold text-white">43 OHS / NDT</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 7, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.6 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
        aria-label="Scroll to About Me"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-mono tracking-widest text-slate-400 uppercase transition hover:text-blue-300"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4 text-[#2c67ed]" />
      </motion.button>
    </section>
  );
}
