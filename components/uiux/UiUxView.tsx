'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Smartphone,
  Cpu,
  MousePointerClick,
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
    match: 'tode ui',
    rank: 2,
    category: 'Design Systems',
    uxFocus: 'Composable component primitives, dark-mode tokens & keyboard-first accessibility',
  },
  {
    match: 'trailbit',
    rank: 3,
    category: 'Design Systems',
    uxFocus: 'Progressive disclosure, crisp typographic hierarchy & frictionless multi-step flows',
  },
  {
    match: 'tracelab',
    rank: 4,
    category: 'Motion & WebGL',
    uxFocus: 'OGL WebGL Aurora fragment shaders & synchronized live algorithm tracing',
  },
  {
    match: 'padharoedu',
    rank: 5,
    category: 'Motion & WebGL',
    uxFocus: 'Spatial 3D classroom UI with Three.js, React Three Fiber & WebXR controller ergonomics',
  },
  {
    match: 'webp wizard',
    rank: 6,
    category: 'Interactive Apps',
    uxFocus: 'Zero-upload drag-and-drop media studio with real-time visual compression feedback',
  },
  {
    match: 'candlecrush',
    rank: 7,
    category: 'Interactive Apps',
    uxFocus: 'Gamified financial chart interface with responsive feedback & pixel-art flair',
  },
  {
    match: 'yearbook generator',
    rank: 8,
    category: 'Interactive Apps',
    uxFocus: 'Dynamic CSS grid layout heuristics for heterogeneous aspect-ratio photo collages',
  },
  {
    match: 'atlast',
    rank: 9,
    category: 'Interactive Apps',
    uxFocus: 'Cyber-command geospatial UI with interactive Leaflet maps & SSE clue streaming',
  },
  {
    match: 'infinite kitchen',
    rank: 10,
    category: 'Interactive Apps',
    uxFocus: 'Tactile drag-and-drop culinary sandbox with Framer Motion particle celebrations',
  },
  {
    match: 'project aura',
    rank: 11,
    category: 'Motion & WebGL',
    uxFocus: 'WebRTC AR spatial annotation overlays & multi-window digital twin telemetry',
  },
  {
    match: 'aqualedger',
    rank: 12,
    category: 'Production & Client',
    uxFocus: 'Offline-first coastal PWA UX designed for low-connectivity field usability',
  },
  {
    match: 'thaniya brand portfolio',
    rank: 13,
    category: 'Production & Client',
    uxFocus: 'Client brand showcase with fluid page transitions & conversion-focused layout',
  },
  {
    match: 'foodfilm',
    rank: 14,
    category: 'Production & Client',
    uxFocus: 'Editorial typography and responsive festival schedule experience',
  },
  {
    match: 'arena',
    rank: 15,
    category: 'Design Systems',
    uxFocus: 'Satoshi typography, dark minimalism, sub-second FCP & Framer Motion micro-interactions (WIP)',
  },
  {
    match: 'gta-vi',
    rank: 16,
    category: 'Motion & WebGL',
    uxFocus: 'High-contrast Vice City neon visual theme with CSS animations & audio cues',
  },
];

const CATEGORIES: UiUxCategory[] = [
  'All',
  'Production & Client',
  'Design Systems',
  'Motion & WebGL',
  'Interactive Apps',
];

const PILLARS = [
  {
    icon: Layers,
    title: 'Design Systems & Tokens',
    description:
      'Consistent dark-mode surfaces (#080808 / #1C1C1E), hairline borders, and Satoshi typographic scales.',
  },
  {
    icon: MousePointerClick,
    title: 'Spring Motion Physics',
    description:
      'Tactile Framer Motion springs and signature blur-in reveals that make interfaces feel physical and responsive.',
  },
  {
    icon: Cpu,
    title: 'WebGL & Spatial Interfaces',
    description:
      'GPU fragment shaders (OGL), Three.js / WebXR classrooms, and interactive geospatial command centers.',
  },
  {
    icon: Smartphone,
    title: 'Production Consumer UX',
    description:
      'Shipped real-world mobile-first flows for live users, including Sparkorama (sparkorama.fr) during my internship.',
  },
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
          <motion.div variants={itemBlurVariant} className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-mono text-neutral-300 tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>UI/UX &amp; Frontend Craft</span>
            </div>
          </motion.div>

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
            A curated ranking of my UI/UX engineering work — spanning production consumer platforms
            like{' '}
            <a
              href="https://sparkorama.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-blue-400 transition-colors"
            >
              sparkorama.fr
            </a>
            , composable design systems like Tode UI &amp; Trailbit, and WebGL/spatial experiences.
          </motion.p>

          <motion.div
            variants={itemBlurVariant}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#uiux-projects"
              className="px-7 py-3.5 bg-white text-black rounded-full font-semibold text-sm tracking-tight hover:bg-neutral-200 transition-colors inline-flex items-center gap-2"
            >
              <span>Explore Ranked Work ({rankedProjects.length})</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://sparkorama.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-white/5 border border-white/10 backdrop-blur-sm text-white rounded-full font-medium text-sm tracking-tight hover:bg-white/10 hover:border-white/30 transition-all inline-flex items-center gap-2"
            >
              <span>Visit sparkorama.fr</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Design Pillars */}
      <section className="py-12 px-6 border-t border-neutral-900">
        <motion.div
          className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={itemBlurVariant}
                className="bg-[#080808] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-base font-semibold text-white tracking-tight mb-2">
                  {pillar.title}
                </h2>
                <p className="text-sm text-neutral-400 leading-relaxed">{pillar.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Internship Spotlight: Sparkorama */}
      {sparkoramaProject && (
        <section className="py-16 px-6">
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
              className="group relative rounded-[2rem] bg-[#080808] border border-white/10 hover:border-white/20 p-8 md:p-12 overflow-hidden cursor-pointer transition-colors shadow-2xl"
            >
              <div
                className="absolute top-0 right-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[90px] pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono uppercase tracking-wider mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Internship Production Work · #1 Ranked</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {sparkoramaProject.title}
                  </h2>
                  <p className="text-neutral-300 text-base leading-relaxed mb-6">
                    {sparkoramaProject.description} Built during my remote UI/UX &amp; Frontend
                    internship, focusing on 24/7 salon booking flows, mobile responsiveness, and
                    consistent component architecture.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {sparkoramaProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[11px] font-medium text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                  <a
                    href="https://sparkorama.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="px-6 py-3 bg-white text-black rounded-full font-semibold text-sm hover:bg-neutral-200 transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <span>Live Site (sparkorama.fr)</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(sparkoramaProject);
                    }}
                    className="px-6 py-3 bg-white/5 border border-white/10 text-white rounded-full font-medium text-sm hover:bg-white/10 transition-colors"
                  >
                    Read UI/UX Case Study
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
                Ranked UI/UX Showcase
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
                  <div className="relative aspect-video overflow-hidden bg-neutral-900">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      loading="lazy"
                      className="relative z-10 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src =
                          'https://placehold.co/600x400/1C1C1E/3A3A3C?text=UI%2FUX+Preview';
                      }}
                    />
                    <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-black/70 border border-white/10 backdrop-blur-md text-[11px] font-mono text-white">
                      #{String(project.uiuxRank).padStart(2, '0')}
                    </div>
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

      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal project={selectedProject} onClose={closeModal} />
        )}
      </AnimatePresence>
    </div>
  );
};
