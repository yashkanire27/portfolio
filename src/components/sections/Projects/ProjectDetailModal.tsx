import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Github, ExternalLink, AlertCircle, CheckCircle2, Wrench } from 'lucide-react';
import type { ProjectItem } from '../../../types/portfolio';
import { ProjectSchematic } from './ProjectSchematic';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0A0A]/85 backdrop-blur-sm"
          />

          {/* Modal Dossier Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#111111] text-white shadow-2xl"
          >
            {/* Top Pit-Wall Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#171717] px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-[#C8102E] px-2.5 py-0.5 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                  {project.code}
                </span>
                <span className="font-mono-telemetry text-[11px] uppercase tracking-[0.16em] text-[#FFD43B]">
                  {project.statusLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-white/80 transition-colors hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Domain Schematic Banner */}
            <div className="h-48 border-b border-white/10 sm:h-56">
              <ProjectSchematic project={project} />
            </div>

            <div className="space-y-6 p-5 sm:p-7">
              <div>
                <div className="font-mono-telemetry text-[11px] uppercase tracking-[0.16em] text-[#77716B]">
                  {project.category} // {project.engagementType.toUpperCase()} ENGAGEMENT
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display mt-1 text-4xl uppercase tracking-tight text-white sm:text-5xl"
                >
                  {project.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D6D3CD] sm:text-base">
                  {project.description}
                </p>
              </div>

              {project.disclaimer && (
                <div className="flex items-start gap-3 border border-[#FFD43B]/40 bg-[#FFD43B]/10 p-3.5 text-xs text-[#FFD43B]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{project.disclaimer}</span>
                </div>
              )}

              {/* Contribution & Features */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="border border-white/10 bg-[#171717] p-4">
                  <div className="mb-2.5 flex items-center gap-2 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFD43B]">
                    <Wrench className="h-3.5 w-3.5" />
                    MY CONTRIBUTION
                  </div>
                  <p className="text-sm leading-relaxed text-[#D6D3CD]">
                    {project.contribution}
                  </p>
                </div>

                <div className="border border-white/10 bg-[#171717] p-4">
                  <div className="mb-2.5 flex items-center gap-2 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    CORE FEATURES &amp; SCOPE
                  </div>
                  <ul className="space-y-1.5">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-sm text-[#D6D3CD]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 bg-[#C8102E]" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="mb-2.5 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.16em] text-[#77716B]">
                  TECHNOLOGY STACK
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-telemetry border border-white/15 bg-[#171717] px-3 py-1 text-xs text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Repository & Verification Note */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <span className="font-mono-telemetry text-xs text-[#A8A29E]">
                  {project.repositoryNote}
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#C8102E] px-4 py-2.5 font-mono-telemetry text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#950B20]"
                    >
                      <Github className="h-4 w-4" />
                      VIEW REPOSITORY
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 font-mono-telemetry text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#FFD43B] hover:text-[#FFD43B]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      LIVE DEMO
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
