import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-zinc-800/80 bg-gradient-to-r from-[#080a08] via-[#101410] to-[#0e150e] px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-center text-xs text-zinc-400 sm:text-left">
          © 2026 <span className="font-tnr text-sm font-bold text-zinc-100">{PROFILE.name}</span>.
          Engineered with precision using React, Tailwind CSS &amp; Framer Motion.
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#6c935c]/45 bg-[#557a46]/15 px-4 py-1.5 font-mono text-xs text-[#cde0c1] transition hover:bg-gradient-to-r hover:from-[#4a6b3e] hover:to-[#638b52] hover:text-white hover:shadow-[0_0_18px_rgba(85,122,70,0.45)]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
}
