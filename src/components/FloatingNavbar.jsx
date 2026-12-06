import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export default function FloatingNavbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });

      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 z-50 w-[94%] max-w-2xl -translate-x-1/2 sm:top-6"
    >
      <nav
        aria-label="Primary Navigation"
        className={`relative flex items-center justify-between gap-2 rounded-full border px-2.5 py-2 transition-all duration-300 sm:px-4 ${
          scrolled
            ? 'border-[#6b8e5a]/55 bg-[#0c0f0c]/88 shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(85,122,70,0.28)]'
            : 'border-zinc-700/70 bg-[#101310]/80 shadow-[0_8px_28px_rgba(0,0,0,0.5)]'
        } backdrop-blur-xl`}
      >
        {/* Top subtle moss-gradient highlight */}
        <span className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-[#7ea46d] to-transparent opacity-85" />

        {/* Brand Monogram */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="group flex items-center gap-2 rounded-full px-2.5 py-1.5 text-left transition hover:bg-white/5"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-zinc-800 to-[#395530] font-tnr text-xs font-bold text-[#c7dab9] ring-1 ring-[#6c935c]/60 shadow-[0_0_12px_rgba(85,122,70,0.35)]">
            {PROFILE.monogram}
          </span>
          <span className="hidden font-tnr text-sm font-bold tracking-wide text-zinc-100 sm:inline">
            Fikri<span className="text-[#8ab076]">.</span>
          </span>
        </button>

        {/* Center Navigation Links */}
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3f5936] via-[#557a46] to-[#688f57] shadow-[0_0_20px_rgba(85,122,70,0.55)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Quick Connect CTA */}
        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          className="hidden items-center gap-1.5 rounded-full border border-[#6c935c]/50 bg-[#557a46]/15 px-3 py-1.5 text-xs font-medium text-[#c5d9b8] transition hover:bg-gradient-to-r hover:from-[#4a6b3e] hover:to-[#638b52] hover:text-white hover:shadow-[0_0_18px_rgba(85,122,70,0.45)] sm:inline-flex"
        >
          <Compass className="h-3.5 w-3.5" />
          <span>Connect</span>
        </button>
      </nav>
    </motion.header>
  );
}
