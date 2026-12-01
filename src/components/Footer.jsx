import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#02040a]/90 px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-center text-xs text-slate-400 sm:text-left">
          © 2026 <span className="font-semibold text-white">{PROFILE.name}</span>.
          Crafted in deep space with React, Tailwind CSS & Framer Motion.
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#2c67ed]/40 bg-[#2c67ed]/10 px-4 py-1.5 font-mono text-xs text-blue-200 transition hover:bg-[#2c67ed] hover:text-white hover:shadow-[0_0_18px_rgba(44,103,237,0.6)]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to Orbit</span>
        </button>
      </div>
    </footer>
  );
}
