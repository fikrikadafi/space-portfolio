import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  ExternalLink,
  FolderGit2,
  Layers,
  Maximize2,
  Search,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import {
  CAE_ARCHIVE,
  CERTIFICATES,
  PHOTO_GALLERY,
  PROJECTS,
  SOLIDWORKS_PART_DOCS,
  TECH_STACK,
} from '../data/portfolioData';

const TABS = [
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'techstack', label: 'Tech Stack', icon: Layers },
];

const PROJECT_GROUPS = [
  'All',
  'CAE & Multiphysics',
  'CAD & Automotive',
  'Inspection & Reliability',
  'Hardware & Instrumentation',
  'Automation & Data Systems',
];

const DISCIPLINE_FILTERS = [
  'All Disciplines',
  '3D CAD & Mechanism',
  'Structural & FEA',
  'CFD & Aerodynamics',
  'Thermal & Energy',
  'FSI & Multiphysics',
];

function classifyDiscipline(item) {
  const text = `${item.title} ${item.analysis}`.toLowerCase();
  if (
    text.includes('fsi') ||
    text.includes('fluida-struktur') ||
    text.includes('multiphysics') ||
    text.includes('elektromagnetik') ||
    text.includes('piezoelektrik') ||
    text.includes('magnetohidrodinamika') ||
    text.includes('nvh') ||
    text.includes('aeroelastisitas')
  ) {
    return 'FSI & Multiphysics';
  }
  if (
    text.includes('cfd') ||
    text.includes('aerodinamika') ||
    text.includes('nozzle') ||
    text.includes('nosel') ||
    text.includes('aliran') ||
    text.includes('kavitasi') ||
    text.includes('sloshing') ||
    text.includes('venturi') ||
    text.includes('scramjet') ||
    text.includes('supersonik') ||
    text.includes('hvac') ||
    text.includes('aeroakustik')
  ) {
    return 'CFD & Aerodynamics';
  }
  if (
    text.includes('termal') ||
    text.includes('thermal') ||
    text.includes('heat') ||
    text.includes('panas') ||
    text.includes('pembakaran') ||
    text.includes('combustion') ||
    text.includes('surya') ||
    text.includes('solar') ||
    text.includes('heatsink') ||
    text.includes('baterai') ||
    text.includes('creep') ||
    text.includes('rangkak')
  ) {
    return 'Thermal & Energy';
  }
  if (
    item.title.toLowerCase().startsWith('desain 3d') ||
    text.includes('pemodelan') ||
    text.includes('perancangan') ||
    text.includes('perakitan')
  ) {
    return '3D CAD & Mechanism';
  }
  return 'Structural & FEA';
}

const CERTIFICATE_GROUPS = [
  {
    id: 'Sertifikasi',
    title: 'Sertifikasi Kompetensi Resmi',
    subtitle: 'Official international CAD & FEA competency certifications (Dassault Systèmes)',
  },
  {
    id: 'Pelatihan',
    title: 'Pelatihan & Seminar Teknis',
    subtitle: 'Engineering simulation courses, industrial OHS/K3 & soft-skill workshops',
  },
  {
    id: 'Sertifikat',
    title: 'Sertifikat Pengalaman, Kompetisi & Kampus',
    subtitle: 'Industrial internship, lab decrees, national/international competitions & campus leadership',
  },
];

const CERT_FILTERS = ['Semua', 'Sertifikasi', 'Pelatihan', 'Sertifikat'];

const GALLERY_CATEGORIES = [
  'All',
  'Wire Rope Tester (MDL & LDA2K3)',
  'Automation & Data Systems',
  'Auxetic Scaffold FSI',
  'PJK3 Inspections',
  'Engineering CAD Assemblies',
  'SolidWorks CAD',
  'PT TELPP Hydraulics',
  'Unsri Laboratories',
  'Industrial Field Study',
  'Sriwijaya Eco',
];

const SOFTWARE_FILTERS = [
  { id: 'All', label: `All (${CAE_ARCHIVE.length})` },
  {
    id: 'SolidWorks',
    label: `SolidWorks (${CAE_ARCHIVE.filter((p) => p.software === 'SolidWorks').length})`,
  },
  {
    id: 'ANSYS',
    label: `ANSYS (${CAE_ARCHIVE.filter((p) => p.software === 'ANSYS').length})`,
  },
  {
    id: 'COMSOL',
    label: `COMSOL (${CAE_ARCHIVE.filter((p) => p.software === 'COMSOL').length})`,
  },
];

const SCOPE_FILTERS = ['All Scope', 'Independent', 'Group'];

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState('projects');
  const [projectGroup, setProjectGroup] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [softwareFilter, setSoftwareFilter] = useState('All');
  const [scopeFilter, setScopeFilter] = useState('All Scope');
  const [disciplineFilter, setDisciplineFilter] = useState('All Disciplines');
  const [archiveQuery, setArchiveQuery] = useState('');
  const [showAllCatalog, setShowAllCatalog] = useState(false);
  const [certFilter, setCertFilter] = useState('Semua');
  const [galleryCategory, setGalleryCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredProjects = useMemo(() => {
    if (projectGroup === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.group === projectGroup);
  }, [projectGroup]);

  const filteredGallery = useMemo(() => {
    if (galleryCategory === 'All') return PHOTO_GALLERY;
    return PHOTO_GALLERY.filter((p) => p.category === galleryCategory);
  }, [galleryCategory]);

  const activeLightboxIndex = lightboxItem?.list
    ? lightboxItem.list.findIndex((x) => x.src === lightboxItem.current.src)
    : -1;

  const stepLightbox = (dir) => {
    if (!lightboxItem?.list || activeLightboxIndex < 0) return;
    const len = lightboxItem.list.length;
    const nextIdx = (activeLightboxIndex + dir + len) % len;
    setLightboxItem({ ...lightboxItem, current: lightboxItem.list[nextIdx] });
  };

  const filteredArchive = useMemo(() => {
    const q = archiveQuery.trim().toLowerCase();
    return CAE_ARCHIVE.map((item, index) => ({
      ...item,
      num: index + 1,
      discipline: classifyDiscipline(item),
    })).filter((item) => {
      const matchSoftware =
        softwareFilter === 'All' || item.software === softwareFilter;
      const matchScope =
        scopeFilter === 'All Scope' || item.scope === scopeFilter;
      const matchDiscipline =
        disciplineFilter === 'All Disciplines' ||
        item.discipline === disciplineFilter;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.analysis.toLowerCase().includes(q) ||
        item.software.toLowerCase().includes(q) ||
        item.discipline.toLowerCase().includes(q);
      return matchSoftware && matchScope && matchDiscipline && matchQuery;
    });
  }, [softwareFilter, scopeFilter, disciplineFilter, archiveQuery]);

  const displayedArchive =
    showAllCatalog ||
    archiveQuery.trim() !== '' ||
    disciplineFilter !== 'All Disciplines'
      ? filteredArchive
      : filteredArchive.slice(0, 18);

  return (
    <section id="portfolio" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6c935c]/45 bg-gradient-to-r from-zinc-900/90 to-[#1f2c1c]/80 px-4 py-1 font-mono text-xs tracking-widest text-[#bfd4b2] uppercase">
            <Compass className="h-3.5 w-3.5 text-[#7ea46d]" />
            Engineering Archive
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Featured <span className="font-tnr italic text-[#8ab076]">Portfolio</span>
          </h2>
          <p className="text-copy-justify mx-auto mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
            Explore engineering projects, multiphysics simulations, OHS field inspections,
            verified certifications, and automated workflow systems.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="mb-10 flex justify-center">
          <div className="glass-panel inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#6c935c]/35 p-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolioTabGlow"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3f5936] via-[#557a46] to-[#688f57] shadow-[0_0_22px_rgba(85,122,70,0.55)]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="space-y-10"
            >
              {/* Block 1: Core Engineering & Hardware Projects */}
              <div>
                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="font-mono text-[11px] font-semibold tracking-widest text-[#a5bf97] uppercase">
                      01 // Core Engineering &amp; R&amp;D Case Studies
                    </span>
                    <h3 className="mt-1 font-tnr text-2xl font-bold text-white">
                      Featured Projects ({filteredProjects.length})
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {PROJECT_GROUPS.map((grp) => {
                      const count =
                        grp === 'All'
                          ? PROJECTS.length
                          : PROJECTS.filter((p) => p.group === grp).length;
                      return (
                        <button
                          key={grp}
                          type="button"
                          onClick={() => setProjectGroup(grp)}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                            projectGroup === grp
                              ? 'bg-gradient-to-r from-[#45623b] to-[#638b52] text-white shadow-[0_0_16px_rgba(85,122,70,0.5)]'
                              : 'border border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-[#6c935c]/60 hover:text-white'
                          }`}
                        >
                          {grp} ({count})
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {filteredProjects.map((project, idx) => (
                    <motion.article
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      whileHover={{ y: -5 }}
                      onClick={() => setSelectedProject(project)}
                      className="glass-panel group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800 p-6 transition hover:border-[#6c935c]/70 hover:shadow-[0_12px_34px_rgba(79,114,68,0.24)]"
                    >
                      <div>
                        <div className="relative mb-5 flex h-28 items-center justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-r from-[#0d100d] via-[#171b17] to-[#1a2619] p-4">
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-25 transition duration-500 group-hover:opacity-40`}
                          />
                          {/* Precision architectural blueprint lines */}
                          <svg
                            className="pointer-events-none absolute right-2 bottom-0 h-24 w-24 text-[#7ea46d]/25 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110"
                            viewBox="0 0 100 100"
                            fill="none"
                          >
                            <rect x="18" y="18" width="64" height="64" stroke="currentColor" strokeDasharray="4 4" />
                            <circle cx="50" cy="50" r="26" stroke="currentColor" />
                            <path d="M50 10 V90 M10 50 H90" stroke="currentColor" strokeOpacity="0.6" />
                          </svg>

                          <div className="relative z-10 flex h-full flex-col justify-between">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex w-fit items-center rounded-full border border-[#6c935c]/50 bg-[#0b0e0b]/85 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#c5dbb8] uppercase">
                                {project.group}
                              </span>
                              <span className="font-mono text-[10px] text-zinc-300">
                                {project.period}
                              </span>
                            </div>
                            <span className="font-tnr text-lg font-bold tracking-wide text-white">
                              {project.metric}
                            </span>
                          </div>
                        </div>

                        <p className="font-mono text-[11px] font-medium text-[#9ec08b]">
                          {project.role}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-white transition group-hover:text-[#cfe0c3]">
                          {project.title}
                        </h3>
                        <p className="text-copy-justify mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                          {project.summary}
                        </p>

                        <ul className="mt-3.5 space-y-1.5 border-t border-zinc-800 pt-3">
                          {project.details.slice(0, 2).map((d, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7ea46d]" />
                              <span className="text-copy-justify">{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 border-t border-zinc-800 pt-4">
                        {project.docs && project.docs.length > 0 && (
                          <div onClick={(e) => e.stopPropagation()} className="mb-3.5">
                            <div className="mb-2 flex items-center justify-between gap-2">
                              <span className="font-mono text-[10px] font-semibold tracking-wider text-[#a5bf97] uppercase">
                                Visual Evidence ({project.docs.length})
                              </span>
                              {project.docs.length > 2 && (
                                <button
                                  type="button"
                                  onClick={() => setSelectedProject(project)}
                                  className="font-mono text-[10px] font-semibold text-[#c5dbb8] underline decoration-[#6c935c]/60 underline-offset-2 transition hover:text-white"
                                >
                                  View all {project.docs.length} media →
                                </button>
                              )}
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              {project.docs.slice(0, 2).map((docItem) => (
                                <button
                                  key={docItem.src}
                                  type="button"
                                  onClick={() =>
                                    setLightboxItem({
                                      current: docItem,
                                      list: project.docs,
                                    })
                                  }
                                  title={`${docItem.title} — ${docItem.caption}`}
                                  className="group/thumb flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-black/50 text-left transition hover:border-[#6c935c] hover:bg-[#557a46]/10"
                                >
                                  <div className="h-20 w-full overflow-hidden bg-black/60">
                                    <img
                                      src={docItem.src}
                                      alt={docItem.title}
                                      loading="lazy"
                                      className="h-full w-full object-cover transition duration-300 group-hover/thumb:scale-105"
                                    />
                                  </div>
                                  <div className="p-2">
                                    <p className="line-clamp-1 text-[11px] font-semibold text-white">
                                      {docItem.title}
                                    </p>
                                    <p className="text-copy-justify mt-0.5 line-clamp-2 text-[10px] leading-snug text-zinc-400">
                                      {docItem.caption}
                                    </p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-[#557a46]/15 px-2.5 py-1 font-mono text-[10px] font-medium text-[#c5dbb8] ring-1 ring-[#6c935c]/35"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#9ec08b]">
                          <span>
                            Inspect Full Details ({project.details.length} deliverables
                            {project.docs ? ` • ${project.docs.length} media` : ''})
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>

              {/* Block 2: Interactive Simulation & CAD Catalog (SolidWorks / ANSYS / COMSOL) */}
              <div className="glass-panel rounded-3xl border border-[#6c935c]/35 p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-5 lg:flex-row lg:items-center">
                  <div>
                    <span className="font-mono text-[11px] font-semibold tracking-widest text-[#a5bf97] uppercase">
                      02 // Complete Simulation &amp; CAD Index
                    </span>
                    <h3 className="mt-1 font-tnr text-xl font-bold text-white sm:text-2xl">
                      200+ CAE &amp; 3D CAD Project Catalog
                    </h3>
                    <p className="text-copy-justify mt-1 text-xs text-zinc-400">
                      Organized by software platform, engineering discipline, and scope across{' '}
                      {CAE_ARCHIVE.length} itemized SolidWorks, ANSYS, and COMSOL projects.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {SOFTWARE_FILTERS.map((sf) => (
                      <button
                        key={sf.id}
                        type="button"
                        onClick={() => setSoftwareFilter(sf.id)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                          softwareFilter === sf.id
                            ? 'bg-gradient-to-r from-[#45623b] to-[#638b52] text-white shadow-[0_0_16px_rgba(85,122,70,0.5)]'
                            : 'border border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-[#6c935c]/60 hover:text-white'
                        }`}
                      >
                        {sf.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Software Group Summary Cards */}
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      name: 'SolidWorks',
                      count: CAE_ARCHIVE.filter((p) => p.software === 'SolidWorks').length,
                      breakdown: '36 Independent • 72 Group',
                      focus: '3D CAD, Eco-Car Chassis, HPU & Combustion Rigs',
                    },
                    {
                      name: 'ANSYS',
                      count: CAE_ARCHIVE.filter((p) => p.software === 'ANSYS').length,
                      breakdown: '55 Independent • 36 Group',
                      focus: 'Nonlinear FEA, Scramjet CFD, Rotordynamics & MSMD',
                    },
                    {
                      name: 'COMSOL',
                      count: CAE_ARCHIVE.filter((p) => p.software === 'COMSOL').length,
                      breakdown: '19 Independent Projects',
                      focus: 'Biomedical FSI, Orthopedics, Acoustics & Topology',
                    },
                  ].map((sw) => (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() =>
                        setSoftwareFilter((prev) => (prev === sw.name ? 'All' : sw.name))
                      }
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        softwareFilter === sw.name
                          ? 'border-[#7ea46d] bg-[#557a46]/20 shadow-[0_0_20px_rgba(85,122,70,0.25)]'
                          : 'border-zinc-800 bg-zinc-900/40 hover:border-[#6c935c]/55'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-bold text-white">
                          {sw.name}
                        </span>
                        <span className="rounded-full bg-[#557a46]/30 px-2 py-0.5 font-mono text-xs font-semibold text-[#d2e4c6]">
                          {sw.count}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[10px] text-[#a5bf97]">
                        {sw.breakdown}
                      </p>
                      <p className="text-copy-justify mt-1 text-[11px] text-zinc-400">{sw.focus}</p>
                    </button>
                  ))}
                </div>

                {/* Search & Scope Filter Row */}
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="text"
                      value={archiveQuery}
                      onChange={(e) => setArchiveQuery(e.target.value)}
                      placeholder="Filter simulations (e.g. Scramjet, Scaffold, Hydraulic, Chassis, Thermal)..."
                      className="w-full rounded-xl border border-zinc-800 bg-[#0b0d0b]/90 py-2.5 pr-4 pl-10 text-xs text-white placeholder-zinc-500 outline-none transition focus:border-[#6c935c] sm:text-sm"
                    />
                  </div>

                  <div className="flex shrink-0 items-center gap-1 rounded-xl border border-zinc-800 bg-[#0b0d0b]/90 p-1">
                    {SCOPE_FILTERS.map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setScopeFilter(sc)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                          scopeFilter === sc
                            ? 'bg-[#557a46]/35 text-[#d2e4c6] ring-1 ring-[#6c935c]/60'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Engineering Discipline Grouping Pills */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {DISCIPLINE_FILTERS.map((disc) => (
                    <button
                      key={disc}
                      type="button"
                      onClick={() => setDisciplineFilter(disc)}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                        disciplineFilter === disc
                          ? 'bg-[#557a46]/35 text-[#d2e4c6] ring-1 ring-[#6c935c]/60'
                          : 'border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {disc}
                    </button>
                  ))}
                </div>

                {/* Live Counter Bar */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                  <span>
                    Showing{' '}
                    <span className="font-mono font-semibold text-[#a5bf97]">
                      {displayedArchive.length}
                    </span>{' '}
                    of{' '}
                    <span className="font-mono font-semibold text-white">
                      {filteredArchive.length}
                    </span>{' '}
                    matching projects
                  </span>
                  {filteredArchive.length > 18 &&
                    archiveQuery.trim() === '' &&
                    disciplineFilter === 'All Disciplines' && (
                      <button
                        type="button"
                        onClick={() => setShowAllCatalog((prev) => !prev)}
                        className="font-mono text-xs font-semibold text-[#9ec08b] transition hover:text-white"
                      >
                        {showAllCatalog
                          ? 'Collapse to Top 18'
                          : `View All ${filteredArchive.length} Projects →`}
                      </button>
                    )}
                </div>

                {/* Catalog Grid */}
                <div className="mt-3 grid max-h-[460px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
                  {displayedArchive.map((item) => (
                    <div
                      key={`${item.software}-${item.num}`}
                      className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-3.5 transition hover:border-[#6c935c]/55 hover:bg-[#192418]/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] text-zinc-500">
                            #{String(item.num).padStart(3, '0')}
                          </span>
                          <span className="rounded-md bg-[#557a46]/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#c5dbb8]">
                            {item.software}
                          </span>
                          <span className="rounded-md bg-zinc-800/80 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                            {item.discipline}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-zinc-400">
                          {item.scope}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="text-copy-justify mt-1 text-[11px] leading-relaxed text-zinc-400">
                        {item.analysis}
                      </p>
                    </div>
                  ))}
                  {displayedArchive.length === 0 && (
                    <p className="col-span-full py-6 text-center text-xs text-zinc-400">
                      No matching simulation entries found for &ldquo;{archiveQuery}&rdquo;.
                    </p>
                  )}
                </div>

                {/* SolidWorks CAD Part Documentation Strip */}
                {(softwareFilter === 'All' || softwareFilter === 'SolidWorks') && (
                  <div className="mt-6 border-t border-zinc-800 pt-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] font-semibold tracking-widest text-[#a5bf97] uppercase">
                          SolidWorks CAD Documentation
                        </span>
                        <h4 className="font-tnr text-sm font-bold text-white sm:text-base">
                          2D/3D Part Drawings &amp; Engineering Exercises ({SOLIDWORKS_PART_DOCS.length})
                        </h4>
                      </div>
                      <span className="font-mono text-[11px] text-zinc-400">
                        Click any drawing to enlarge
                      </span>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {SOLIDWORKS_PART_DOCS.map((docItem) => (
                        <button
                          key={docItem.id}
                          type="button"
                          onClick={() =>
                            setLightboxItem({
                              current: docItem,
                              list: SOLIDWORKS_PART_DOCS,
                            })
                          }
                          className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d100d] text-left transition hover:border-[#6c935c]/70 hover:shadow-[0_0_20px_rgba(85,122,70,0.25)]"
                        >
                          <div className="relative h-28 w-full overflow-hidden bg-white/95 p-1">
                            <img
                              src={docItem.src}
                              alt={docItem.title}
                              loading="lazy"
                              className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="p-3">
                            <p className="line-clamp-1 text-xs font-semibold text-white group-hover:text-[#cfe0c3]">
                              {docItem.title}
                            </p>
                            <p className="text-copy-justify mt-1 line-clamp-2 text-[10px] leading-snug text-zinc-400">
                              {docItem.caption}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Block 3: Field, Lab & Organization Photo Documentation Gallery */}
              <div className="glass-panel rounded-3xl border border-[#6c935c]/35 p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-5 lg:flex-row lg:items-center">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-widest text-[#a5bf97] uppercase">
                      <Camera className="h-3.5 w-3.5 text-[#7ea46d]" />
                      03 // Field, Lab &amp; CAD Documentation
                    </span>
                    <h3 className="mt-1 font-tnr text-xl font-bold text-white sm:text-2xl">
                      Documentation Photo Gallery ({PHOTO_GALLERY.length})
                    </h3>
                    <p className="text-copy-justify mt-1 text-xs text-zinc-400">
                      Real inspection photos, CAD assemblies, SolidWorks drawings,
                      laboratory sessions, COMSOL FSI studies, and automation dashboards.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {GALLERY_CATEGORIES.map((cat) => {
                      const catCount =
                        cat === 'All'
                          ? PHOTO_GALLERY.length
                          : PHOTO_GALLERY.filter((p) => p.category === cat).length;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setGalleryCategory(cat)}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                            galleryCategory === cat
                              ? 'bg-gradient-to-r from-[#45623b] to-[#638b52] text-white shadow-[0_0_16px_rgba(85,122,70,0.5)]'
                              : 'border border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-[#6c935c]/60 hover:text-white'
                          }`}
                        >
                          {cat} ({catCount})
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {filteredGallery.map((photo) => (
                    <motion.button
                      key={photo.id}
                      type="button"
                      whileHover={{ y: -4 }}
                      onClick={() =>
                        setLightboxItem({ current: photo, list: filteredGallery })
                      }
                      className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d100d] text-left transition hover:border-[#6c935c]/70 hover:shadow-[0_8px_24px_rgba(79,114,68,0.28)]"
                    >
                      <div className="relative h-40 w-full overflow-hidden bg-black/50">
                        <img
                          src={photo.src}
                          alt={photo.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0d100d] via-transparent to-transparent opacity-70" />
                        <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-zinc-700 bg-black/70 text-white opacity-0 transition group-hover:opacity-100">
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                        <span className="absolute bottom-2 left-2.5 rounded-md bg-gradient-to-r from-[#2e4429]/95 to-[#4f7244]/95 px-2 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                          {photo.category}
                        </span>
                      </div>
                      <div className="p-3.5">
                        <h4 className="line-clamp-1 text-xs font-bold text-white group-hover:text-[#cfe0c3]">
                          {photo.title}
                        </h4>
                        <p className="text-copy-justify mt-1 line-clamp-2 text-[11px] leading-snug text-zinc-400">
                          {photo.caption}
                        </p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'certificates' && (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              {/* Sub-filter Pills: Semua / Sertifikasi / Pelatihan / Sertifikat */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {CERT_FILTERS.map((cf) => {
                  const count =
                    cf === 'Semua'
                      ? CERTIFICATES.length
                      : CERTIFICATES.filter((c) => c.category === cf).length;
                  return (
                    <button
                      key={cf}
                      type="button"
                      onClick={() => setCertFilter(cf)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                        certFilter === cf
                          ? 'bg-gradient-to-r from-[#45623b] to-[#638b52] text-white shadow-[0_0_20px_rgba(85,122,70,0.5)]'
                          : 'border border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-[#6c935c]/60 hover:text-white'
                      }`}
                    >
                      {cf} ({count})
                    </button>
                  );
                })}
              </div>

              {CERTIFICATE_GROUPS.filter(
                (grp) => certFilter === 'Semua' || certFilter === grp.id
              ).map((grp) => {
                const items = CERTIFICATES.filter((c) => c.category === grp.id);
                return (
                  <div key={grp.id} className="space-y-5">
                    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-zinc-800 pb-3">
                      <div>
                        <span className="font-mono text-[11px] font-semibold tracking-widest text-[#a5bf97] uppercase">
                          {grp.id}
                        </span>
                        <h3 className="mt-0.5 font-tnr text-xl font-bold text-white sm:text-2xl">
                          {grp.title}{' '}
                          <span className="text-[#8ab076]">({items.length})</span>
                        </h3>
                        <p className="text-copy-justify mt-0.5 text-xs text-zinc-400">
                          {grp.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      {items.map((cert, idx) => (
                        <motion.div
                          key={cert.id}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.04 }}
                          whileHover={{ y: -4 }}
                          className="glass-panel group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 p-6 transition hover:border-[#6c935c]/65 hover:shadow-[0_10px_28px_rgba(79,114,68,0.22)]"
                        >
                          <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#557a46]/15 blur-2xl transition group-hover:bg-[#6c935c]/30" />

                          <div className="flex items-start justify-between gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-[#2e4429] text-[#bfd4b2] ring-1 ring-[#6c935c]/50">
                              <ShieldCheck className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="rounded-full border border-[#6c935c]/45 bg-[#557a46]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#cfe0c3] uppercase">
                                  {cert.type}
                                </span>
                                <span className="font-mono text-xs text-zinc-400">
                                  {cert.date}
                                </span>
                              </div>
                              <h4 className="mt-2 font-tnr text-base font-bold text-white sm:text-lg">
                                {cert.title}
                              </h4>
                              <p className="mt-0.5 text-xs font-medium text-[#a5bf97]">
                                {cert.issuer}
                              </p>
                              <p className="text-copy-justify mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                                {cert.description}
                              </p>
                            </div>
                          </div>

                          {cert.image && (
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxItem({
                                  current: {
                                    src: cert.image,
                                    title: cert.title,
                                    caption: `${cert.issuer} • ${cert.date}`,
                                  },
                                  list: null,
                                })
                              }
                              className="group/img relative mt-4 overflow-hidden rounded-xl border border-zinc-800 bg-black/45 p-2 transition hover:border-[#6c935c]"
                            >
                              <img
                                src={cert.image}
                                alt={cert.title}
                                loading="lazy"
                                className="h-44 w-full rounded-lg object-contain transition duration-300 group-hover/img:scale-[1.02]"
                              />
                              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#0d100d]/90 px-2.5 py-1 font-mono text-[10px] text-[#cfe0c3] ring-1 ring-[#6c935c]/50">
                                <Maximize2 className="h-3 w-3 text-[#7ea46d]" />
                                View Full
                              </span>
                            </button>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'techstack' && (
            <motion.div
              key="techstack"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="grid gap-6 md:grid-cols-2"
            >
              {TECH_STACK.map((group, idx) => (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                  className="glass-panel rounded-3xl border border-zinc-800 p-6 sm:p-7"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-[#2e4429] text-[#bfd4b2] ring-1 ring-[#6c935c]/50">
                      {idx % 2 === 0 ? (
                        <Cpu className="h-5 w-5" />
                      ) : (
                        <Wrench className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-tnr text-lg font-bold text-white">
                        {group.category}
                      </h3>
                      <p className="text-copy-justify text-xs text-zinc-400">{group.description}</p>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-2xl border border-zinc-800 bg-zinc-900/45 p-3.5 transition hover:border-[#6c935c]/60 hover:bg-[#557a46]/10"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-white">
                            {item.name}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="text-xs text-zinc-400">{item.level}</span>
                          <span className="rounded-full bg-[#557a46]/25 px-2 py-0.5 font-mono text-[10px] font-medium text-[#c5dbb8]">
                            {item.badge}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#6c935c]/55 p-6 shadow-[0_0_50px_rgba(79,114,68,0.35)] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/80 text-zinc-300 transition hover:border-[#7ea46d] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center rounded-full border border-[#6c935c]/45 bg-[#557a46]/20 px-3 py-1 font-mono text-xs font-semibold text-[#cfe0c3] uppercase">
                {selectedProject.category} • {selectedProject.period}
              </span>

              <h3 className="mt-3 font-tnr text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>

              <p className="mt-2 font-mono text-sm font-semibold text-[#a5bf97]">
                Key Impact: {selectedProject.metric}
              </p>

              <p className="text-copy-justify mt-3 text-sm leading-relaxed text-zinc-300">
                {selectedProject.summary}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-zinc-800 pt-5">
                {selectedProject.details.map((detail, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7ea46d]" />
                    <span className="text-copy-justify">{detail}</span>
                  </div>
                ))}
              </div>

              {selectedProject.docs && selectedProject.docs.length > 0 && (
                <div className="mt-5 border-t border-zinc-800 pt-4">
                  <p className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-[#a5bf97] uppercase">
                    Project Media &amp; Documentation ({selectedProject.docs.length}) — Click any preview to zoom
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedProject.docs.map((docItem) => (
                      <button
                        key={docItem.src}
                        type="button"
                        onClick={() => {
                          setSelectedProject(null);
                          setLightboxItem({
                            current: docItem,
                            list: selectedProject.docs,
                          });
                        }}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-black/50 text-left transition hover:border-[#6c935c] hover:bg-[#557a46]/10"
                      >
                        <div className="h-32 w-full overflow-hidden bg-black/60 sm:h-36">
                          <img
                            src={docItem.src}
                            alt={docItem.title}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3">
                          <h4 className="text-xs font-bold text-white transition group-hover:text-[#cfe0c3]">
                            {docItem.title}
                          </h4>
                          <p className="text-copy-justify mt-1 text-[11px] leading-relaxed text-zinc-300">
                            {docItem.caption}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#557a46]/25 px-3 py-1 font-mono text-xs text-[#cfe0c3] ring-1 ring-[#6c935c]/45"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery & Certificate Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#6c935c]/55 p-4 shadow-[0_0_55px_rgba(79,114,68,0.4)] sm:p-6"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-black/75 text-zinc-200 transition hover:border-[#7ea46d] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex items-center justify-center">
                {lightboxItem.list && lightboxItem.list.length > 1 && (
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous photo"
                    className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-black/75 text-white transition hover:border-[#7ea46d] hover:bg-[#557a46]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}

                <img
                  src={lightboxItem.current.src}
                  alt={lightboxItem.current.title || lightboxItem.current.caption}
                  className="max-h-[72vh] w-full rounded-2xl bg-black/50 object-contain"
                />

                {lightboxItem.list && lightboxItem.list.length > 1 && (
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next photo"
                    className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-black/75 text-white transition hover:border-[#7ea46d] hover:bg-[#557a46]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                )}
              </div>

              <div className="mt-4">
                {lightboxItem.current.title && (
                  <h4 className="font-tnr text-center text-base font-bold text-white sm:text-lg">
                    {lightboxItem.current.title}
                  </h4>
                )}
                <p className="text-copy-justify mx-auto mt-1 max-w-2xl text-xs text-zinc-300 sm:text-sm">
                  {lightboxItem.current.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
