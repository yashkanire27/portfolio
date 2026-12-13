import React from 'react';
import { motion } from 'motion/react';
import { FileDown, FileWarning, FolderOpen } from 'lucide-react';
import { RESUME_DOSSIERS, resolveResumeUrl } from '../../../data/resumes';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SectionHeader } from '../../common/SectionHeader';

export const ResumeSection: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="resumes"
      className="bg-editorial-grid relative overflow-hidden bg-[#F4F1EB] py-20 text-[#171717] md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="SECTOR 08 // TECHNICAL DOSSIERS"
          heading="ROLE-SPECIFIC RESUMES."
          subheading="Five focused engineering dossiers tailored to software, analytics, AI/ML, and cloud fundamentals roles."
          theme="light"
          rightMeta="CONFIGURABLE // SRC/ASSETS/RESUMES"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {RESUME_DOSSIERS.map((dossier, idx) => {
            const pdfUrl = resolveResumeUrl(dossier.expectedFilename);
            const isAvailable = Boolean(pdfUrl);

            return (
              <motion.article
                key={dossier.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between border border-[#171717]/15 bg-white p-6 transition-colors hover:border-[#C8102E]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between border-b border-[#171717]/10 pb-3">
                    <span className="font-mono-telemetry bg-[#111111] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFD43B]">
                      {dossier.code}
                    </span>
                    <span
                      className={`font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isAvailable ? 'text-emerald-700' : 'text-[#C8102E]'
                      }`}
                    >
                      {isAvailable ? 'PDF READY' : 'AWAITING PDF'}
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl tracking-wider text-[#171717] sm:text-3xl">
                    {dossier.category.toUpperCase()}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#77716B]">
                    {dossier.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {dossier.targetRoles.map((role) => (
                      <span
                        key={role}
                        className="font-mono-telemetry bg-[#EAE5DC] px-2 py-0.5 text-[10px] text-[#171717]"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#171717]/10 pt-4">
                  {pdfUrl ? (
                    <a
                      href={pdfUrl}
                      download={dossier.expectedFilename}
                      data-cursor="cta"
                      className="inline-flex w-full items-center justify-center gap-2 bg-[#C8102E] px-4 py-3 font-mono-telemetry text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#950B20]"
                    >
                      <FileDown className="h-4 w-4" />
                      DOWNLOAD PDF
                    </a>
                  ) : (
                    <div className="border border-dashed border-[#171717]/25 bg-[#F4F1EB] p-3">
                      <div className="flex items-center gap-2 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8102E]">
                        <FileWarning className="h-3.5 w-3.5 shrink-0" />
                        PDF FILE NOT YET ADDED
                      </div>
                      <p className="mt-1.5 font-mono-telemetry break-all text-[10px] leading-relaxed text-[#77716B]">
                        Add file: <strong className="text-[#171717]">{dossier.directoryHint}</strong>
                      </p>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}

          {/* Configuration Guide Card */}
          <div className="flex flex-col justify-between border border-[#171717]/15 bg-[#111111] p-6 text-white">
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFD43B]">
                <FolderOpen className="h-4 w-4" />
                ASSET CONFIGURATION
              </div>
              <h3 className="font-headline text-2xl tracking-wider text-white sm:text-3xl">
                DIRECT PDF INTEGRATION
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A8A29E]">
                Each resume dossier remains separate and points strictly to verified PDF files stored in{' '}
                <code className="font-mono-telemetry text-xs text-[#FFD43B]">
                  src/assets/resumes/
                </code>
                . Missing files display an honest placeholder rather than dead links.
              </p>
            </div>
            <div className="mt-6 border-t border-white/10 pt-4 font-mono-telemetry text-[11px] text-[#77716B]">
              STATUS: AUTO-DETECT VIA VITE GLOB
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
