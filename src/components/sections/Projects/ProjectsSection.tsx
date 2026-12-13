import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Github, SlidersHorizontal } from 'lucide-react';
import { PROJECTS, PROJECT_FILTERS } from '../../../data/projects';
import type { ProjectFilter, ProjectItem } from '../../../types/portfolio';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SectionHeader } from '../../common/SectionHeader';
import { ProjectSchematic } from './ProjectSchematic';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  featured: boolean;
  onSelect: (project: ProjectItem) => void;
  reducedMotion: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  featured,
  onSelect,
  reducedMotion,
}) => {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const rx = (-ny * 4.5).toFixed(2);
    const ry = (nx * 5.5).toFixed(2);
    el.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -4px, 0)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform =
      'perspective(950px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
  };

  return (
    <motion.article
      initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="project"
      data-cursor-label="INSPECT"
      className={`group relative flex flex-col justify-between border border-white/12 bg-[#161616] transition-[border-color,box-shadow] duration-300 hover:border-[#C8102E] hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)] will-change-transform ${
        featured ? 'md:col-span-2 lg:col-span-6' : 'md:col-span-1 lg:col-span-4'
      }`}
    >
      {/* Top Engineering Bay Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#1B1B1B] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="font-mono-telemetry bg-[#C8102E] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
            {project.code}
          </span>
          <span className="font-mono-telemetry text-[10px] uppercase tracking-[0.14em] text-[#A8A29E]">
            {project.category}
          </span>
        </div>

        <span
          className={`font-mono-telemetry border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] ${
            project.engagementType === 'Ongoing'
              ? 'border-[#FFD43B]/50 text-[#FFD43B]'
              : project.engagementType === 'Client'
              ? 'border-[#C8102E]/60 text-[#FF7A8C]'
              : 'border-white/15 text-[#A8A29E]'
          }`}
        >
          {project.engagementType}
        </span>
      </div>

      {/* Interactive Domain Telemetry Visual */}
      <div
        onClick={() => onSelect(project)}
        className={`relative cursor-pointer overflow-hidden border-b border-white/10 ${
          featured ? 'h-52 sm:h-60' : 'h-44'
        }`}
      >
        <ProjectSchematic project={project} />

        {/* Subtle Hover Overlay Prompt */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#111111]/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="font-mono-telemetry inline-flex items-center gap-1.5 border border-[#FFD43B] bg-[#111111] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFD43B]">
            OPEN ENGINEERING DOSSIER
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left focus-visible:outline-2"
          >
            <h3 className="font-headline text-2xl tracking-wider text-white transition-colors group-hover:text-[#FFD43B] sm:text-3xl">
              {project.name}
            </h3>
          </button>

          <p className="mt-2 text-sm leading-relaxed text-[#A8A29E]">
            {project.description}
          </p>

          {/* Key Features (always visible for mobile clarity, enhanced on desktop) */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.features.slice(0, 3).map((feat) => (
              <span
                key={feat}
                className="font-mono-telemetry bg-[#111111] px-2 py-0.5 text-[10px] text-[#D6D3CD]"
              >
                + {feat}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 border-t border-white/10 pt-4">
          {/* Tech Tags */}
          <div className="mb-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono-telemetry border border-white/12 px-2 py-0.5 text-[10px] text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="font-mono-telemetry inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#C8102E]"
            >
              INSPECT BUILD
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} repository on GitHub`}
                className="inline-flex items-center gap-1.5 border border-white/20 px-2.5 py-1 font-mono-telemetry text-[10px] uppercase tracking-[0.14em] text-white/90 transition-colors hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
              >
                <Github className="h-3 w-3" />
                GITHUB
              </a>
            ) : (
              <span className="font-mono-telemetry text-[10px] uppercase tracking-[0.12em] text-[#77716B]">
                {project.engagementType} Build
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All Projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const reducedMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterCategories.includes(activeFilter));

  return (
    <section
      id="projects"
      className="bg-editorial-grid relative overflow-hidden bg-[#EAE5DC] py-20 text-[#171717] md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="04 / ENGINEERING GARAGE"
          heading="THE ENGINEERING GARAGE."
          subheading="Every project starts with a problem worth solving."
          theme="light"
          rightMeta={`ACTIVE BUILDS // ${PROJECTS.length}`}
        />

        {/* Pit-Lane Category Filter Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border border-[#171717]/15 bg-[#151515] p-3 text-white">
          <div className="flex items-center gap-2 px-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#C8102E]" />
            <span className="font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A8A29E]">
              FILTER GARAGE BAY:
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap gap-1.5"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-3.5 py-2 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? 'bg-[#C8102E] text-white'
                      : 'bg-[#111111] text-[#A8A29E] hover:bg-[#222222] hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Speed Transition Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={reducedMotion ? undefined : { opacity: 0, x: 36 }}
            animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, x: -36 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
          >
            {filteredProjects.map((project, idx) => {
              // Varied asymmetric layout when viewing All Projects (first 2 featured wide, then 3-col rhythm, etc.)
              const isFeatured =
                activeFilter === 'All Projects'
                  ? idx === 0 || idx === 1 || idx === 8 || idx === 9
                  : idx === 0 && filteredProjects.length % 3 !== 0;

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  featured={isFeatured}
                  onSelect={setSelectedProject}
                  reducedMotion={reducedMotion}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
