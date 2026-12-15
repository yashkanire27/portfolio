import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  FileDown,
  ExternalLink,
  Loader2,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import type { ResumeDossier } from '../../../types/portfolio';
import { getResumePublicUrl, verifyPdfExists } from '../../../data/resumes';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

interface ResumePreviewModalProps {
  dossier: ResumeDossier | null;
  allDossiers: ResumeDossier[];
  onSelectDossier: (dossier: ResumeDossier) => void;
  onClose: () => void;
}

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({
  dossier,
  allDossiers,
  onSelectDossier,
  onClose,
}) => {
  const reducedMotion = useReducedMotion();
  const [status, setStatus] = useState<'checking' | 'available' | 'missing'>('checking');
  const [iframeLoading, setIframeLoading] = useState(true);

  const pdfUrl = dossier ? getResumePublicUrl(dossier.pdfFilename) : '';

  // Close on Escape key & lock background scroll cleanly
  useEffect(() => {
    if (!dossier) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dossier, onClose]);

  // Verify the PDF actually exists before rendering the iframe
  useEffect(() => {
    if (!dossier) return;
    const controller = new AbortController();
    setStatus('checking');
    setIframeLoading(true);

    verifyPdfExists(getResumePublicUrl(dossier.pdfFilename), controller.signal).then(
      (ok) => {
        if (!controller.signal.aborted) {
          setStatus(ok ? 'available' : 'missing');
        }
      }
    );

    return () => controller.abort();
  }, [dossier]);

  return (
    <AnimatePresence>
      {dossier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0A0A]/88 backdrop-blur-sm"
          />

          {/* F1 Telemetry Resume Preview Panel */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden border border-white/15 bg-[#111111] text-white shadow-2xl"
          >
            {/* Top Telemetry Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#171717] px-4 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="bg-[#C8102E] px-2.5 py-0.5 font-mono-telemetry text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                  RESUME GARAGE
                </span>
                <span className="font-mono-telemetry text-[11px] uppercase tracking-[0.15em] text-[#A8A29E]">
                  DRIVER: <strong className="text-white">YASH KANIRE</strong>
                </span>
                <span className="font-mono-telemetry flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      status === 'available'
                        ? 'bg-[#FFD43B]'
                        : status === 'missing'
                        ? 'bg-[#C8102E]'
                        : 'bg-white/60 animate-pulse'
                    }`}
                  />
                  DOCUMENT STATUS:{' '}
                  <strong
                    className={
                      status === 'available'
                        ? 'text-[#FFD43B]'
                        : status === 'missing'
                        ? 'text-[#FF6B7F]'
                        : 'text-white'
                    }
                  >
                    {status === 'available'
                      ? 'AVAILABLE'
                      : status === 'missing'
                      ? 'FILE NOT FOUND'
                      : 'VERIFYING'}
                  </strong>
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-white/80 transition-colors hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Selected Profile & Role Quick-Switch Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#151515] px-4 py-3 sm:px-6">
              <div>
                <div className="font-mono-telemetry text-[10px] uppercase tracking-[0.16em] text-[#89827D]">
                  SELECTED PROFILE // {dossier.code}
                </div>
                <h3
                  id="resume-modal-title"
                  className="font-headline text-2xl uppercase tracking-wider text-white sm:text-3xl"
                >
                  {dossier.roleTitle}
                </h3>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                {status === 'available' && (
                  <>
                    <a
                      href={pdfUrl}
                      download={dossier.downloadFilename}
                      className="inline-flex items-center gap-2 bg-[#C8102E] px-4 py-2.5 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#950B20]"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      DOWNLOAD PDF
                    </a>

                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-white/25 bg-[#1B1B1B] px-4 py-2.5 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#FFD43B] hover:text-[#FFD43B]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      OPEN IN NEW TAB
                    </a>
                  </>
                )}
              </div>
            </div>

            {/* Quick Switcher Between All 5 Resumes */}
            <div className="flex items-center gap-1.5 overflow-x-auto border-b border-white/10 bg-[#121212] px-4 py-2 sm:px-6">
              {allDossiers.map((item) => {
                const active = item.id === dossier.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectDossier(item)}
                    className={`shrink-0 px-3 py-1.5 font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? 'bg-[#FFD43B] text-[#111111]'
                        : 'border border-white/10 bg-[#191919] text-[#A8A29E] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {item.roleTitle}
                  </button>
                );
              })}
            </div>

            {/* Embedded PDF Preview Body */}
            <div className="relative flex-1 bg-[#1B1B1E] min-h-[55vh] sm:min-h-[65vh]">
              {status === 'checking' && (
                <div className="flex h-[55vh] flex-col items-center justify-center gap-3 text-[#A8A29E] sm:h-[65vh]">
                  <Loader2 className="h-7 w-7 animate-spin text-[#C8102E]" />
                  <span className="font-mono-telemetry text-xs uppercase tracking-[0.16em]">
                    VERIFYING TELEMETRY DOCUMENT...
                  </span>
                </div>
              )}

              {status === 'missing' && (
                <div className="flex h-[55vh] flex-col items-center justify-center p-6 text-center sm:h-[65vh]">
                  <AlertTriangle className="h-10 w-10 text-[#C8102E]" />
                  <h4 className="font-headline mt-3 text-2xl tracking-wider text-white">
                    RESUME PDF NOT FOUND
                  </h4>
                  <p className="mt-2 max-w-md text-sm text-[#A8A29E]">
                    Expected file at{' '}
                    <code className="font-mono-telemetry text-[#FFD43B]">
                      public/resumes/{dossier.pdfFilename}
                    </code>{' '}
                    could not be loaded. Please verify the file exists inside{' '}
                    <code className="font-mono-telemetry text-white">
                      public/resumes/
                    </code>
                    .
                  </p>
                </div>
              )}

              {status === 'available' && (
                <>
                  {iframeLoading && (
                    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#151515]/90">
                      <Loader2 className="h-6 w-6 animate-spin text-[#FFD43B]" />
                      <span className="font-mono-telemetry text-[11px] uppercase tracking-[0.16em] text-[#F0E9DF]">
                        LOADING PDF VIEWER...
                      </span>
                    </div>
                  )}

                  <iframe
                    key={pdfUrl}
                    src={`${pdfUrl}#view=FitH`}
                    title={`Yash Kanire — ${dossier.roleTitle} Resume PDF`}
                    onLoad={() => setIframeLoading(false)}
                    className="h-[58vh] w-full border-0 bg-white sm:h-[68vh]"
                  />
                </>
              )}
            </div>

            {/* Bottom Metadata & Mobile Helper Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#151515] px-4 py-2.5 sm:px-6">
              <div className="flex items-center gap-2 font-mono-telemetry text-[10px] text-[#89827D]">
                <FileText className="h-3.5 w-3.5 text-[#C8102E]" />
                <span>FILE: {pdfUrl}</span>
              </div>
              <span className="font-mono-telemetry text-[10px] uppercase tracking-[0.14em] text-[#A8A29E]">
                PRESS ESC TO CLOSE • ON MOBILE USE OPEN IN NEW TAB IF VIEWER IS COLLAPSED
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
