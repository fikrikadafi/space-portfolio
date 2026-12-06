import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  GraduationCap,
  MapPin,
  Trophy,
  X,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECT_STATS,
} from '../data/portfolioData';

function AnimatedCounter({ value, suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1300;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [isInView, value]);

  const formatted =
    decimals > 0 ? displayValue.toFixed(decimals) : Math.round(displayValue);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

const EXPERIENCE_FILTERS = ['All', 'Work', 'Internship', 'Organization'];

export default function AboutSection() {
  const [expFilter, setExpFilter] = useState('All');
  const [achTab, setAchTab] = useState('all');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const filteredExperiences =
    expFilter === 'All'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === expFilter);

  const allAchievements = [
    ...EDUCATION.achievementsEngineering,
    ...EDUCATION.achievementsSports,
    ...EDUCATION.achievementsCampus,
  ];

  const visibleAchievements =
    achTab === 'all'
      ? allAchievements
      : achTab === 'engineering'
        ? EDUCATION.achievementsEngineering
        : achTab === 'sports'
          ? EDUCATION.achievementsSports
          : EDUCATION.achievementsCampus;

  return (
    <section id="about" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6c935c]/45 bg-gradient-to-r from-zinc-900/90 to-[#1f2c1c]/80 px-4 py-1 font-mono text-xs tracking-widest text-[#bfd4b2] uppercase">
            <Compass className="h-3.5 w-3.5 text-[#7ea46d]" />
            Engineering Dossier
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            About <span className="font-tnr italic text-[#8ab076]">Me</span>
          </h2>
          <p className="text-copy-justify mx-auto mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
            Engineering precision meets systematic execution — uniting field inspection
            reliability, multiphysics simulation, and spreadsheet workflow automation.
          </p>
        </motion.div>

        {/* Top Grid: Profile Photo + Bio + Stats */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Profile Photo Card */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
            className="glass-panel relative flex flex-col items-center justify-between overflow-hidden rounded-3xl border border-[#6c935c]/35 p-7 text-center shadow-[0_12px_40px_rgba(0,0,0,0.45)] lg:col-span-4"
          >
            <div className="pointer-events-none absolute -top-20 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-[#4b6f44]/25 blur-[60px]" />

            <div className="relative mt-2">
              {/* Rotating Precision CAD Reticle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 rounded-full border border-dashed border-[#7ea46d]/60"
              />
              <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-[#6c935c] shadow-[0_0_32px_rgba(79,114,68,0.45)]">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <span className="absolute right-2 bottom-2 flex items-center gap-1.5 rounded-full border border-[#8ab076]/50 bg-[#0d100d]/95 px-2.5 py-0.5 text-[11px] font-medium text-[#c5dbb8] shadow-lg">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#8ab076]" />
                Available
              </span>
            </div>

            <div className="mt-7 w-full">
              <h3 className="font-tnr text-2xl font-bold text-white">
                {PROFILE.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#a5bf97]">
                B.Eng Mechanical Engineering • Unsri
              </p>
              <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-[#7ea46d]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-6 grid w-full grid-cols-1 gap-2.5 border-t border-zinc-800 pt-5 text-left">
              <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-3">
                <p className="font-mono text-[10px] text-zinc-400 uppercase">Languages</p>
                <p className="text-copy-justify mt-0.5 text-xs font-medium text-zinc-200">
                  Indonesian (Fluent) • English (Intermediate)
                </p>
              </div>
              <div className="rounded-xl border border-[#6c935c]/25 bg-gradient-to-br from-zinc-900/70 to-[#192418]/60 p-3">
                <p className="font-mono text-[10px] text-[#9cb88b] uppercase">Focus</p>
                <p className="text-copy-justify mt-1 text-xs leading-relaxed font-medium text-zinc-200">
                  Industrial Equipment Inspection (OHS &amp; NDT) • Heavy-Duty Hydraulic Maintenance (HPU) • 3D CAD &amp; Multiphysics CAE (SolidWorks, ANSYS, COMSOL) • Workflow &amp; Spreadsheet Automation
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bio + Project Statistics */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65 }}
              className="glass-panel rounded-3xl border border-zinc-800 p-7 sm:p-8"
            >
              <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-[#a5bf97] uppercase">
                <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-zinc-500 to-[#6e965b]" />
                Profile Overview
              </div>
              <p className="text-copy-justify text-sm leading-relaxed text-zinc-300 sm:text-base">
                {PROFILE.aboutBio}
              </p>
            </motion.div>

            {/* Project Statistics Cards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {PROJECT_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-panel group relative overflow-hidden rounded-2xl border border-zinc-800 p-5 transition hover:border-[#6c935c]/70 hover:shadow-[0_8px_28px_rgba(79,114,68,0.28)]"
                >
                  <div className="pointer-events-none absolute -top-8 -right-8 h-20 w-20 rounded-full bg-[#557a46]/15 blur-xl transition group-hover:bg-[#6c935c]/30" />
                  <p className="font-tnr text-3xl font-bold text-white drop-shadow-[0_0_12px_rgba(85,122,70,0.35)]">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </p>
                  <p className="mt-1.5 font-display text-sm font-semibold text-[#c5dbb8]">
                    {stat.label}
                  </p>
                  <p className="text-copy-justify mt-1 text-xs leading-snug text-zinc-400">
                    {stat.sublabel}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Education & Experience Section */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Education + Achievements Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl border border-zinc-800 p-7 lg:col-span-5"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-[#2e4429] text-[#bfd4b2] ring-1 ring-[#6c935c]/50">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-tnr text-xl font-bold text-white">
                  Education
                </h3>
                <p className="text-xs text-zinc-400">Academic Background</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#6c935c]/35 bg-gradient-to-br from-zinc-900/75 via-[#141914]/80 to-[#1c2919]/65 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#a5bf97]">
                  {EDUCATION.period}
                </span>
                <span className="rounded-full bg-[#557a46]/25 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#d2e4c6] ring-1 ring-[#6c935c]/50">
                  GPA {EDUCATION.gpa}
                </span>
              </div>
              <h4 className="mt-2 font-tnr text-lg font-bold text-white">
                {EDUCATION.institution}
              </h4>
              <p className="text-sm font-medium text-zinc-200">
                {EDUCATION.degree}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Concentration: {EDUCATION.concentration}
              </p>

              <div className="mt-4 border-t border-zinc-800 pt-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#a5bf97] uppercase">
                  Undergraduate Thesis
                </p>
                <p className="font-tnr text-copy-justify mt-1 text-sm italic leading-relaxed text-zinc-200">
                  &ldquo;{EDUCATION.thesisTitle}&rdquo;
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {EDUCATION.thesisPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-zinc-400">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7ea46d]" />
                      <span className="text-copy-justify">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Complete Achievements (28) */}
            <div className="mt-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                  <Trophy className="h-4 w-4 text-[#7ea46d]" />
                  <span>Achievements ({allAchievements.length})</span>
                </div>
                <div className="flex flex-wrap gap-1 rounded-full border border-zinc-800 bg-black/40 p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setAchTab('all')}
                    className={`rounded-full px-2.5 py-0.5 font-medium transition ${
                      achTab === 'all'
                        ? 'bg-gradient-to-r from-[#45623b] to-[#638b52] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    All ({allAchievements.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAchTab('engineering')}
                    className={`rounded-full px-2.5 py-0.5 font-medium transition ${
                      achTab === 'engineering'
                        ? 'bg-gradient-to-r from-[#45623b] to-[#638b52] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Engineering ({EDUCATION.achievementsEngineering.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAchTab('sports')}
                    className={`rounded-full px-2.5 py-0.5 font-medium transition ${
                      achTab === 'sports'
                        ? 'bg-gradient-to-r from-[#45623b] to-[#638b52] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Sports ({EDUCATION.achievementsSports.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAchTab('campus')}
                    className={`rounded-full px-2.5 py-0.5 font-medium transition ${
                      achTab === 'campus'
                        ? 'bg-gradient-to-r from-[#45623b] to-[#638b52] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Campus ({EDUCATION.achievementsCampus.length})
                  </button>
                </div>
              </div>
              <div className="max-h-[680px] space-y-2.5 overflow-y-auto pr-1">
                {visibleAchievements.map((ach, i) => (
                  <div
                    key={`${achTab}-${i}`}
                    className="flex items-start gap-3 rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-3 transition hover:border-[#6c935c]/55"
                  >
                    <span className="mt-0.5 shrink-0 rounded-md bg-[#557a46]/25 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#c5dbb8]">
                      {ach.year}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-copy-justify text-xs font-semibold text-zinc-100">
                        {ach.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        {ach.event} •{' '}
                        <span className="text-[#a5bf97]">{ach.category}</span>
                      </p>
                    </div>
                    {ach.image && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxPhoto({
                            src: ach.image,
                            caption: `${ach.title} — ${ach.event} (${ach.year})`,
                          })
                        }
                        title="View achievement certificate"
                        className="group relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-zinc-700 bg-black/50 transition hover:border-[#7ea46d] hover:shadow-[0_0_12px_rgba(85,122,70,0.45)]"
                      >
                        <img
                          src={ach.image}
                          alt={ach.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                        />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Experience Timeline Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel rounded-3xl border border-zinc-800 p-7 lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-[#2e4429] text-[#bfd4b2] ring-1 ring-[#6c935c]/50">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-tnr text-xl font-bold text-white">
                    Experience
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Work, Internships &amp; Research Leadership
                  </p>
                </div>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-1.5 rounded-full border border-zinc-800 bg-black/40 p-1">
                {EXPERIENCE_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setExpFilter(cat)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      expFilter === cat
                        ? 'bg-gradient-to-r from-[#45623b] to-[#638b52] text-white shadow-[0_0_15px_rgba(85,122,70,0.5)]'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative space-y-4 pl-5 before:absolute before:top-2 before:bottom-2 before:left-1.5 before:w-px before:bg-gradient-to-b before:from-[#7ea46d] before:via-zinc-600 before:to-transparent">
              <AnimatePresence mode="popLayout">
                {filteredExperiences.map((exp) => (
                  <motion.div
                    layout
                    key={exp.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28 }}
                    className="relative rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900/50 to-[#141a13]/40 p-4 transition hover:border-[#6c935c]/55 hover:bg-[#1b2419]/40"
                  >
                    {/* Timeline Node */}
                    <span className="absolute top-5 -left-[22px] h-3 w-3 rounded-full border-2 border-[#7ea46d] bg-[#080a08] shadow-[0_0_10px_#557a46]" />

                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="inline-block rounded-md bg-[#557a46]/25 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#bfd4b2] uppercase">
                          {exp.category}
                        </span>
                        <h4 className="mt-1.5 font-display text-base font-bold text-white">
                          {exp.role}
                        </h4>
                        <p className="text-xs font-medium text-zinc-300">
                          {exp.organization}
                          {exp.location ? (
                            <span className="text-zinc-500"> • {exp.location}</span>
                          ) : null}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-mono text-[11px] text-zinc-400">
                          {exp.period}
                        </p>
                        <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-[#6c935c]/40 bg-[#557a46]/15 px-2.5 py-0.5 text-[10px] font-medium text-[#cfe0c3]">
                          <Award className="h-3 w-3 text-[#7ea46d]" />
                          {exp.highlight}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-3 space-y-1.5">
                      {exp.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7ea46d]" />
                          <span className="text-copy-justify">{b}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.photos && exp.photos.length > 0 && (
                      <div className="mt-3.5 flex flex-wrap gap-2 border-t border-zinc-800 pt-3">
                        {exp.photos.map((photo) => (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={() => setLightboxPhoto(photo)}
                            className="group relative h-14 w-20 overflow-hidden rounded-lg border border-zinc-700 bg-black/40 transition hover:border-[#7ea46d] hover:shadow-[0_0_14px_rgba(85,122,70,0.4)]"
                            title={photo.caption}
                          >
                            <img
                              src={photo.src}
                              alt={photo.caption}
                              loading="lazy"
                              className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Experience Photo Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#6c935c]/55 p-4 shadow-[0_0_50px_rgba(79,114,68,0.35)] sm:p-5"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-black/75 text-zinc-200 transition hover:border-[#7ea46d] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.caption}
                className="max-h-[70vh] w-full rounded-2xl bg-black/50 object-contain"
              />
              <p className="text-copy-justify mt-3 text-xs font-medium text-zinc-200 sm:text-sm">
                {lightboxPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
