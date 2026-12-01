import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';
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
            ? 'border-[#2c67ed]/55 bg-[#050918]/85 shadow-[0_0_32px_rgba(44,103,237,0.42)]'
            : 'border-[#2c67ed]/40 bg-[#060b1c]/75 shadow-[0_0_24px_rgba(44,103,237,0.28)]'
        } backdrop-blur-xl`}
      >
        {/* Top subtle glowing line accent */}
        <span className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-[#2c67ed] to-transparent opacity-90" />

        {/* Brand Monogram */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="group flex items-center gap-2 rounded-full px-2.5 py-1.5 text-left transition hover:bg-white/5"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2c67ed]/20 font-mono text-xs font-semibold text-[#6ea0ff] ring-1 ring-[#2c67ed]/60 shadow-[0_0_14px_rgba(44,103,237,0.5)]">
            {PROFILE.monogram}
          </span>
          <span className="hidden font-display text-xs font-semibold tracking-wider text-slate-200 uppercase sm:inline">
            Fikri<span className="text-[#2c67ed]">.</span>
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
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#2c67ed] shadow-[0_0_20px_rgba(44,103,237,0.7)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Quick Launch CTA */}
        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          className="hidden items-center gap-1.5 rounded-full border border-[#2c67ed]/50 bg-[#2c67ed]/15 px-3 py-1.5 text-xs font-medium text-blue-200 transition hover:bg-[#2c67ed] hover:text-white hover:shadow-[0_0_20px_rgba(44,103,237,0.6)] sm:inline-flex"
        >
          <Rocket className="h-3.5 w-3.5" />
          <span>Connect</span>
        </button>
      </nav>
    </motion.header>
  );
}
