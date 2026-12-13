import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Eye, FileDown, FileWarning, CheckCircle2 } from 'lucide-react';
import {
  RESUME_DOSSIERS,
  getResumePublicUrl,
  verifyPdfExists,
} from '../../../data/resumes';
import type { ResumeDossier } from '../../../types/portfolio';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SectionHeader } from '../../common/SectionHeader';
import { ResumePreviewModal } from './ResumePreviewModal';

export const ResumeSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [selectedDossier, setSelectedDossier] = useState<ResumeDossier | null>(null);
  const [availabilityMap, setAvailabilityMap] = useState<
    Record<string, 'checking' | 'available' | 'missing'>
  >({});

  // Verify every configured PDF file exists at runtime before enabling downloads
  useEffect(() => {
    const controller = new AbortController();

    const checkAll = async () => {
      const results = await Promise.all(
        RESUME_DOSSIERS.map(async (d) => {
          const ok = await verifyPdfExists(
            getResumePublicUrl(d.pdfFilename),
            controller.signal
          );
          return [d.id, ok ? 'available' : 'missing'] as const;
        })
      );

      if (!controller.signal.aborted) {
        setAvailabilityMap(Object.fromEntries(results));
      }
    };

    checkAll();
    return () => controller.abort();
  }, []);

  return (
    <section
      id="resumes"
      className="bg-editorial-grid relative overflow-hidden bg-[#F4F1EB] py-20 text-[#171717] md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="05 / DEVELOPMENT RECORD — RESUME VAULT"
          heading="ROLE-SPECIFIC RESUMES."
          subheading="Select a target career profile to preview the full PDF inline or download it directly."
          theme="light"
          rightMeta="VERIFIED PDF VAULT // 05 PROFILES"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {RESUME_DOSSIERS.map((dossier, idx) => {
            const pdfUrl = getResumePublicUrl(dossier.pdfFilename);
            const state = availabilityMap[dossier.id] ?? 'checking';
            const isAvailable = state === 'available';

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
                className="group flex flex-col justify-between border border-[#171717]/15 bg-white p-6 transition-all duration-200 hover:border-[#C8102E] hover:shadow-lg"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between border-b border-[#171717]/10 pb-3">
                    <span className="font-mono-telemetry bg-[#111111] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFD43B]">
                      {dossier.code}
                    </span>

                    {isAvailable ? (
                      <span className="font-mono-telemetry inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        AVAILABLE
                      </span>
                    ) : state === 'missing' ? (
                      <span className="font-mono-telemetry inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8102E]">
                        <FileWarning className="h-3.5 w-3.5" />
                        MISSING FILE
                      </span>
                    ) : (
                      <span className="font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.14em] text-[#77716B]">
                        CHECKING...
                      </span>
                    )}
                  </div>

                  <h3 className="font-headline text-2xl tracking-wider text-[#171717] transition-colors group-hover:text-[#C8102E] sm:text-3xl">
                    {dossier.roleTitle.toUpperCase()}
                  </h3>

                  <div className="font-mono-telemetry mt-1 text-[11px] font-medium text-[#77716B]">
                    {dossier.pdfHeadline}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#171717]/80">
                    {dossier.description}
                  </p>

                  {/* Actual Skill Tags from the PDF */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {dossier.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono-telemetry bg-[#EAE5DC] px-2 py-0.5 text-[10px] text-[#171717]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#171717]/10 pt-4">
                  {state === 'missing' ? (
                    <div className="border border-dashed border-[#C8102E]/40 bg-[#C8102E]/5 p-3">
                      <div className="font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8102E]">
                        MISSING: {dossier.pdfFilename}
                      </div>
                      <p className="mt-1 font-mono-telemetry text-[10px] text-[#77716B]">
                        Place file at public/resumes/{dossier.pdfFilename}
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedDossier(dossier)}
                        data-cursor="cta"
                        data-cursor-label="PREVIEW"
                        className="inline-flex flex-1 items-center justify-center gap-2 bg-[#111111] px-4 py-3 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#C8102E]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        VIEW FULL RESUME
                      </button>

                      {isAvailable && (
                        <a
                          href={pdfUrl}
                          download={dossier.downloadFilename}
                          aria-label={`Download ${dossier.roleTitle} Resume PDF`}
                          data-cursor="cta"
                          className="inline-flex items-center justify-center border border-[#171717]/20 bg-[#F4F1EB] px-3.5 py-3 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.12em] text-[#171717] transition-colors hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
                        >
                          <FileDown className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ResumePreviewModal
        dossier={selectedDossier}
        allDossiers={RESUME_DOSSIERS}
        onSelectDossier={setSelectedDossier}
        onClose={() => setSelectedDossier(null)}
      />
    </section>
  );
};
