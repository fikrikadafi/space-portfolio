import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, Cpu, Layers, MapPin } from 'lucide-react';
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
    <span className="inline-flex items-center font-mono text-lg font-medium text-[#b8cca9] sm:text-2xl md:text-[1.6rem]">
      <span className="mr-2 text-[#6e965b]">&gt;_</span>
      <span className="min-h-[1.5em] drop-shadow-[0_0_12px_rgba(85,122,70,0.45)]">
        {displayed}
      </span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
        className="ml-1 inline-block h-6 w-[3px] rounded-full bg-[#7fa86d] shadow-[0_0_10px_#6e965b] sm:h-7"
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
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#6c935c]/45 bg-gradient-to-r from-zinc-900/90 via-[#1a2419]/90 to-[#273824]/80 px-4 py-1.5 text-xs font-medium tracking-wider text-[#cfe0c3] uppercase shadow-[0_0_20px_rgba(79,114,68,0.25)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7ea46d] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8eb67c]" />
            </span>
            <span>Engineering &amp; CAE Active</span>
            <span className="text-zinc-500">•</span>
            <span className="inline-flex items-center gap-1 text-zinc-300">
              <MapPin className="h-3 w-3 text-[#7ea46d]" />
              Palembang, ID
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mb-2 font-tnr text-sm italic tracking-[0.14em] text-zinc-400 sm:text-base"
          >
            Mechanical &amp; Simulation Engineer — Portfolio Dossier
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-6xl lg:text-[4.2rem]"
          >
            <span className="block text-zinc-100">Muhammad Fikri</span>
            <span className="font-tnr italic bg-gradient-to-r from-zinc-100 via-[#b7cca9] to-[#689157] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(85,122,70,0.3)]">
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
            className="text-copy-justify mt-5 max-w-2xl text-base leading-relaxed text-zinc-300/95 sm:text-lg"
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
              className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3a5232] via-[#557a46] to-[#6b9459] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(72,108,60,0.45)] transition hover:scale-[1.02] hover:brightness-110 hover:shadow-[0_10px_36px_rgba(95,138,79,0.6)]"
            >
              <Layers className="h-4 w-4" />
              <span>Explore Portfolio</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-600/70 bg-gradient-to-r from-zinc-900/70 to-[#182117]/70 px-7 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-md transition hover:border-[#7ea46d] hover:text-white hover:shadow-[0_0_24px_rgba(85,122,70,0.3)]"
            >
              <span>Get In Touch</span>
            </button>
          </motion.div>

          {/* Quick Engineering Credential Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-zinc-800 pt-6 text-xs text-zinc-400"
          >
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-[#7ea46d]" />
              <span>200+ CAD &amp; Multiphysics Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#7ea46d]" />
              <span>B.Eng Mechanical • GPA 3.82/4.00</span>
            </div>
          </motion.div>
        </div>

        {/* Right Precision CAD Reticle & Portrait Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
            {/* Ambient charcoal & moss core glow */}
            <div className="absolute h-60 w-60 rounded-full bg-gradient-to-tr from-[#3a5232]/30 via-[#557a46]/20 to-zinc-600/20 blur-[65px]" />

            {/* Outer rotating CAD Vernier / Degree dial */}
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              viewBox="0 0 200 200"
              className="pointer-events-none absolute inset-0 h-full w-full text-[#7ea46d]/45"
            >
              <circle
                cx="100"
                cy="100"
                r="95"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
                strokeDasharray="3 6"
              />
              <circle
                cx="100"
                cy="100"
                r="87"
                fill="none"
                stroke="rgba(161, 161, 170, 0.28)"
                strokeWidth="1.2"
                strokeDasharray="24 14 6 14"
              />
              <path d="M100 2 V12 M100 188 V198 M2 100 H12 M188 100 H198" stroke="currentColor" strokeWidth="1.4" />
            </motion.svg>

            {/* Middle counter-rotating mechanical ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-8 rounded-full border border-zinc-600/45 shadow-[inset_0_0_28px_rgba(85,122,70,0.14)]"
            >
              <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-sm rotate-45 bg-[#8eb67c] shadow-[0_0_12px_#6e965b]" />
              <span className="absolute top-1/2 -left-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-sm rotate-45 bg-zinc-400" />
            </motion.div>

            {/* Inner subtle ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-16 rounded-full border border-[#6c935c]/30"
            />

            {/* Central Portrait Frame */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-full border border-[#6c935c]/60 p-3.5 text-center shadow-[0_0_45px_rgba(79,114,68,0.34)] sm:h-48 sm:w-48"
            >
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="h-full w-full rounded-full object-cover object-top opacity-95 ring-2 ring-[#6c935c]/55"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#080a08]/65 via-transparent to-transparent" />
              <span className="absolute -bottom-3 rounded-full border border-[#6c935c]/65 bg-gradient-to-r from-[#121612] via-[#1c261a] to-[#273823] px-3.5 py-1 font-mono text-[10px] font-semibold tracking-widest text-[#cfe0c3] uppercase shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                ENG • CAE • DEV
              </span>
            </motion.div>

            {/* Floating engineering metric chips */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel absolute -top-2 right-0 rounded-xl border border-[#6c935c]/45 px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:right-2"
            >
              <p className="font-mono text-[10px] text-zinc-400">SIMULATIONS</p>
              <p className="font-display text-sm font-bold text-[#d4e3c9]">200+ CAE</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="glass-panel absolute bottom-2 -left-2 rounded-xl border border-zinc-600/55 px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:left-0"
            >
              <p className="font-mono text-[10px] text-zinc-400">INSPECTIONS</p>
              <p className="font-display text-sm font-bold text-zinc-100">43 OHS / NDT</p>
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
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-zinc-400 transition hover:text-[#a8c398]"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <ArrowDown className="h-4 w-4" />
      </motion.button>
    </section>
  );
}
