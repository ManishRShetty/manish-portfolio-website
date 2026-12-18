'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
} from 'lucide-react';
import { CaseStudyModal } from '@/components/CaseStudyModal';
import type { Project } from '@/types';

interface UiUxViewProps {
  initialProjects: Project[];
}

type UiUxCategory =
  | 'All'
  | 'Production & Client'
  | 'Design Systems'
  | 'Motion & WebGL'
  | 'Interactive Apps';

interface UiUxRule {
  match: string;
  rank: number;
  category: Exclude<UiUxCategory, 'All'>;
  uxFocus: string;
}

// Ranked specifically for UI/UX craft, visual systems, motion, and product polish
const UIUX_RANKING_RULES: UiUxRule[] = [
  {
    match: 'sparkorama',
    rank: 1,
    category: 'Production & Client',
    uxFocus: 'Production consumer booking flows, mobile-first salon discovery & visual consistency (Internship)',
  },
  {
    match: 'tulunadu diaries',
    rank: 2,
    category: 'Production & Client',
    uxFocus: 'UI/UX & Frontend Lead — bilingual (EN/KN) editorial portal, dark/light themes & news discovery',
  },
  {
    match: 'thaniya technologies',
    rank: 3,
    category: 'Production & Client',
    uxFocus: 'Corporate brand showcase with fluid page transitions & conversion-focused layout',
  },
  {
    match: 'toadui',
    rank: 4,
    category: 'Design Systems',
    uxFocus: 'macOS-inspired glassmorphic New Tab extension with Dynamic Island YTM player, 24h sun cycle & draggable layout',
  },
  {
    match: 'candlecrush',
    rank: 5,
    category: 'Interactive Apps',
    uxFocus: 'Gamified pixel-art trading adventure with interactive candlestick charts, contest arena & mentor UI',
  },
  {
    match: 'campus spatial ai',
    rank: 6,
    category: 'Motion & WebGL',
    uxFocus: 'Interactive 3D React Three Fiber campus twin, Gemini Agentic Bridge & Apple-style Bento dashboard',
  },
  {
    match: 'tracelab',
    rank: 8,
    category: 'Motion & WebGL',
    uxFocus: 'OGL WebGL Aurora fragment shaders & synchronized live algorithm tracing',
  },
  // Temporarily hidden from /uiux:
  // {
  //   match: 'padharoedu',
  //   rank: 99,
  //   category: 'Motion & WebGL',
  //   uxFocus: 'Spatial 3D classroom UI with Three.js, React Three Fiber & WebXR controller ergonomics',
  // },
  {
    match: 'webp wizard',
    rank: 9,
    category: 'Interactive Apps',
    uxFocus: 'Zero-upload drag-and-drop media studio with real-time visual compression feedback',
  },
  // {
  //   match: 'yearbook generator',
  //   rank: 99,
  //   category: 'Interactive Apps',
  //   uxFocus: 'Dynamic CSS grid layout heuristics for heterogeneous aspect-ratio photo collages',
  // },
  {
    match: 'atlast',
    rank: 10,
    category: 'Interactive Apps',
    uxFocus: 'Cyber-command geospatial UI with interactive Leaflet maps & SSE clue streaming',
  },
  // {
  //   match: 'infinite kitchen',
  //   rank: 99,
  //   category: 'Interactive Apps',
  //   uxFocus: 'Tactile drag-and-drop culinary sandbox with Framer Motion particle celebrations',
  // },
  // {
  //   match: 'project aura',
  //   rank: 99,
  //   category: 'Motion & WebGL',
  //   uxFocus: 'WebRTC AR spatial annotation overlays & multi-window digital twin telemetry',
  // },
  // {
  //   match: 'aqualedger',
  //   rank: 99,
  //   category: 'Interactive Apps',
  //   uxFocus: 'Offline-first coastal PWA prototype designed for low-connectivity field usability',
  // },
  {
    match: 'thaniya certificate',
    rank: 11,
    category: 'Interactive Apps',
    uxFocus: 'Split-pane credential studio with live LaTeX template editor & instant PDF preview',
  },
  {
    match: 'trailbit',
    rank: 12,
    category: 'Interactive Apps',
    uxFocus: 'Currently in development — glassmorphic 2D game HUD, hotbar & adaptive mobile touch controls',
  },
  // {
  //   match: 'foodfilm',
  //   rank: 99,
  //   category: 'Interactive Apps',
  //   uxFocus: 'Editorial typography and responsive event schedule concept',
  // },
  // {
  //   match: 'arena',
  //   rank: 99,
  //   category: 'Design Systems',
  //   uxFocus: 'Satoshi typography, dark minimalism, sub-second FCP & Framer Motion micro-interactions (WIP)',
  // },
  // {
  //   match: 'gta-vi',
  //   rank: 99,
  //   category: 'Motion & WebGL',
  //   uxFocus: 'High-contrast Vice City neon visual theme with CSS animations & audio cues',
  // },
];

const CATEGORIES: UiUxCategory[] = [
  'All',
  'Production & Client',
  'Design Systems',
  'Motion & WebGL',
  'Interactive Apps',
];

const springPhysics = { type: 'spring', stiffness: 100, damping: 20 } as const;

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemBlurVariant: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: springPhysics,
  },
};

interface EnrichedUiUxProject extends Project {
  uiuxRank: number;
  uiuxCategory: Exclude<UiUxCategory, 'All'>;
  uxFocus: string;
}

export const UiUxView: React.FC<UiUxViewProps> = ({ initialProjects }) => {
  const [activeCategory, setActiveCategory] = useState<UiUxCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, []);

  const rankedProjects = useMemo<EnrichedUiUxProject[]>(() => {
    const matched: EnrichedUiUxProject[] = [];

    for (const project of initialProjects) {
      const lowerTitle = project.title.toLowerCase();
      const rule = UIUX_RANKING_RULES.find((r) => lowerTitle.includes(r.match));
      if (rule) {
        matched.push({
          ...project,
          uiuxRank: rule.rank,
          uiuxCategory: rule.category,
          uxFocus: rule.uxFocus,
        });
      }
    }

    return matched.sort((a, b) => a.uiuxRank - b.uiuxRank);
  }, [initialProjects]);

  const sparkoramaProject = useMemo(
    () => rankedProjects.find((p) => p.title.toLowerCase().includes('sparkorama')),
    [rankedProjects]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return rankedProjects;
    return rankedProjects.filter((p) => p.uiuxCategory === activeCategory);
  }, [rankedProjects, activeCategory]);

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-6">
        {/* Ambient Aurora Glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-blue-600/20 rounded-[100%] blur-[120px] opacity-30 pointer-events-none"
          aria-hidden="true"
        />

        <motion.div
          className="relative z-10 max-w-5xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemBlurVariant}
            className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-white mb-6"
          >
            Interfaces Built for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50">
              Clarity &amp; Feel.
            </span>
          </motion.h1>

          <motion.p
            variants={itemBlurVariant}
            className="max-w-2xl mx-auto text-lg md:text-xl text-neutral-400 font-light leading-relaxed mb-10"
          >
            A curated showcase of my UI/UX engineering work — spanning production consumer platforms
            like{' '}
            <a
              href="https://mydblink.com/index.php/sparkorama/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-blue-400 transition-colors"
            >
              Sparkorama
            </a>
            , composable design systems like ToadUI &amp; Trailbit, and WebGL/spatial experiences.
          </motion.p>

          <motion.div
            variants={itemBlurVariant}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#uiux-projects"
              className="px-7 py-3.5 bg-white text-black rounded-full font-semibold text-sm tracking-tight hover:bg-neutral-200 transition-colors inline-flex items-center gap-2"
            >
              <span>Explore Projects ({rankedProjects.length})</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://mydblink.com/index.php/sparkorama/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-white/5 border border-white/10 backdrop-blur-sm text-white rounded-full font-medium text-sm tracking-tight hover:bg-white/10 hover:border-white/30 transition-all inline-flex items-center gap-2"
            >
              <span>View Sparkorama</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Internship Spotlight: Sparkorama */}
      {sparkoramaProject && (
        <section className="py-16 px-6 border-t border-neutral-900">
          <motion.div
            className="max-w-6xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={containerVariants}
          >
            <motion.div
              variants={itemBlurVariant}
              onClick={() => openModal(sparkoramaProject)}
              className="group relative rounded-[2.25rem] bg-gradient-to-b from-[#111113] to-[#080809] border border-white/[0.08] hover:border-white/20 p-8 sm:p-12 md:p-16 overflow-hidden cursor-pointer transition-all duration-500 shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
            >
              <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -top-24 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-14">
                <div className="max-w-2xl">
                  {/* Apple-style Eyebrow & Company Highlight */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-6">
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400">
                      Production Internship
                    </span>
                    <span className="text-neutral-700" aria-hidden="true">
                      /
                    </span>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs sm:text-sm font-medium text-white tracking-tight">
                      MyDBLink · Casablanca, Morocco
                    </span>
                  </div>

                  <h2 className="text-4xl sm:text-5xl md:text-[3.25rem] font-bold tracking-tighter leading-[1.06] text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/75 mb-5">
                    {sparkoramaProject.title}
                  </h2>

                  <p className="text-neutral-300 text-lg md:text-xl font-light leading-relaxed mb-8">
                    Engineered the consumer-facing beauty, spa, and salon booking experience for{' '}
                    <span className="text-white font-normal">Sparkorama</span> under{' '}
                    <span className="text-white font-normal">MyDBLink (Casablanca, Morocco)</span>{' '}
                    — crafting 24/7 appointment flows, mobile-first layouts, and a consistent
                    production component system.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {sparkoramaProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 bg-white/[0.04] border border-white/[0.07] rounded-full text-xs font-medium text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 shrink-0">
                  <a
                    href="https://mydblink.com/index.php/sparkorama/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="px-7 py-3.5 bg-white text-black rounded-full font-semibold text-sm tracking-tight hover:bg-neutral-200 transition-colors inline-flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.12)]"
                  >
                    <span>View Sparkorama</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(sparkoramaProject);
                    }}
                    className="px-7 py-3.5 bg-white/[0.05] border border-white/15 text-white rounded-full font-medium text-sm tracking-tight hover:bg-white/10 hover:border-white/30 transition-all"
                  >
                    Read Case Study
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>
      )}

      {/* Ranked UI/UX Projects Grid */}
      <section id="uiux-projects" className="py-20 md:py-28 px-6 border-t border-neutral-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                Curated From Portfolio Catalog
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-2">
                Selected UI/UX Work
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-white text-black'
                        : 'bg-white/5 border border-white/10 text-neutral-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.95, filter: 'blur(8px)' }}
                  transition={springPhysics}
                  onClick={() => openModal(project)}
                  className="group relative flex flex-col bg-[#080808] border border-white/5 rounded-3xl overflow-hidden hover:border-white/15 transition-colors duration-500 cursor-pointer"
                >
                  {/* Thumbnail */}
                  <div
                    className={`relative aspect-video overflow-hidden ${
                      project.thumbnail.toLowerCase().endsWith('.svg')
                        ? 'bg-black flex items-center justify-center p-10'
                        : 'bg-neutral-900'
                    }`}
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      loading="lazy"
                      className={`relative z-10 transition-transform duration-700 ease-out group-hover:scale-105 ${
                        project.thumbnail.toLowerCase().endsWith('.svg')
                          ? 'max-h-24 w-auto object-contain'
                          : 'w-full h-full object-cover'
                      }`}
                      onError={(e) => {
                        e.currentTarget.src =
                          'https://placehold.co/600x400/1C1C1E/3A3A3C?text=UI%2FUX+Preview';
                      }}
                    />
                    <div className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/70 border border-white/10 backdrop-blur-md text-[10px] font-mono text-blue-400 uppercase tracking-wider">
                      {project.uiuxCategory}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-70 z-10" />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col flex-grow p-6">
                    <div className="flex justify-between items-start gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-white tracking-tight group-hover:text-blue-400 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="flex gap-2.5 shrink-0 pt-0.5">
                        {project.codeUrl && (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.title} source code`}
                            className="text-neutral-500 hover:text-white transition-colors"
                          >
                            <Github size={16} />
                          </a>
                        )}
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.title} live demo`}
                            className="text-neutral-500 hover:text-white transition-colors"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="text-xs font-mono text-blue-400/90 mb-3 leading-relaxed">
                      UX Focus: {project.uxFocus}
                    </p>

                    <p className="text-neutral-400 text-sm leading-relaxed mb-5 flex-grow line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-white/5 border border-white/5 rounded-full text-[11px] font-medium text-neutral-300 tracking-wide"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Bottom Portfolio CTA */}
      <section className="py-20 md:py-28 px-6 border-t border-neutral-900">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={containerVariants}
        >
          <motion.p
            variants={itemBlurVariant}
            className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500 mb-4"
          >
            Beyond UI/UX
          </motion.p>
          <motion.h2
            variants={itemBlurVariant}
            className="text-3xl sm:text-5xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/65 mb-5"
          >
            Explore My Other Engineering Projects
          </motion.h2>
          <motion.p
            variants={itemBlurVariant}
            className="text-neutral-400 text-base sm:text-lg font-light max-w-xl mx-auto leading-relaxed mb-10"
          >
            Dive into my full-stack systems, multi-agent AI pipelines, and distributed backend work
            across the rest of my portfolio.
          </motion.p>
          <motion.div
            variants={itemBlurVariant}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="/#projects"
              className="px-7 py-3.5 bg-white text-black rounded-full font-semibold text-sm tracking-tight hover:bg-neutral-200 transition-colors inline-flex items-center gap-2"
            >
              <span>Explore Other Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="/"
              className="px-7 py-3.5 bg-white/5 border border-white/10 backdrop-blur-sm text-white rounded-full font-medium text-sm tracking-tight hover:bg-white/10 hover:border-white/30 transition-all inline-flex items-center gap-2"
            >
              <span>Visit Full Portfolio</span>
            </a>
          </motion.div>
        </motion.div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal project={selectedProject} onClose={closeModal} />
        )}
      </AnimatePresence>
    </div>
  );
};
