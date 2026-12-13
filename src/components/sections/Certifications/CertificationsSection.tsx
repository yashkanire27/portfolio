import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../../../data/certifications';
import type { CertificationItem } from '../../../types/portfolio';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SectionHeader } from '../../common/SectionHeader';

type CertCategoryFilter = 'All' | CertificationItem['category'];

const CERT_FILTERS: CertCategoryFilter[] = [
  'All',
  'Data & AI',
  'Programming',
  'Cloud & Security',
  'Simulation',
];

export const CertificationsSection: React.FC = () => {
  const [filter, setFilter] = useState<CertCategoryFilter>('All');
  const reducedMotion = useReducedMotion();

  const visibleCerts =
    filter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === filter);

  return (
    <section
      id="certifications"
      className="bg-carbon-weave relative overflow-hidden py-20 text-white md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="05 / DEVELOPMENT RECORD — CREDENTIALS"
          heading="MILESTONES & RECOGNITION."
          subheading="Verified technical certifications, industry programs, and practical simulations."
          theme="dark"
          rightMeta={`CREDENTIALS // ${CERTIFICATIONS.length}`}
        />

        {/* Category Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {CERT_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'bg-[#C8102E] text-white'
                    : 'border border-white/15 bg-[#171717] text-[#A8A29E] hover:border-white/35 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Achievement Modules Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.04, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between border border-white/10 bg-[#171717]/95 p-5 transition-colors hover:border-[#FFD43B]/60"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFD43B]">
                    {cert.issuer}
                  </span>
                  <Award className="h-4 w-4 text-[#C8102E] transition-transform group-hover:scale-110" />
                </div>

                <h3 className="font-grotesk text-base font-semibold leading-snug text-white">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono-telemetry text-[10px] uppercase tracking-[0.14em] text-[#77716B]">
                  {cert.category}
                  {cert.year ? ` • ${cert.year}` : ''}
                </span>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-telemetry text-[10px] uppercase tracking-[0.14em] text-[#FFD43B] hover:underline"
                  >
                    CREDENTIAL
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
