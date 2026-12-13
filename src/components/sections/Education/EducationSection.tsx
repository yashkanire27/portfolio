import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award } from 'lucide-react';
import { EDUCATION } from '../../../data/profile';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SectionHeader } from '../../common/SectionHeader';

export const EducationSection: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="bg-editorial-grid relative overflow-hidden bg-[#F4F1EB] py-20 text-[#171717] md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="05 / DEVELOPMENT RECORD — ACADEMICS"
          heading="BUILT ON STRONG FOUNDATIONS."
          subheading="Structured engineering education and consistent academic discipline."
          theme="light"
          rightMeta="ACADEMIC MILESTONES // 03"
        />

        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between border border-[#171717]/15 bg-white p-6 transition-colors hover:border-[#C8102E]"
            >
              {/* Top Timeline Marker */}
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-[#171717]/10 pb-3">
                  <span className="font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8102E]">
                    {edu.level}
                  </span>
                  <span className="font-mono-telemetry bg-[#111111] px-2.5 py-1 text-[10px] font-semibold text-white">
                    {edu.period}
                  </span>
                </div>

                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center bg-[#171717] text-[#FFD43B]">
                  <GraduationCap className="h-5 w-5" />
                </div>

                <h3 className="font-headline text-2xl tracking-wider text-[#171717] sm:text-3xl">
                  {edu.degree}
                </h3>

                <p className="mt-2 font-grotesk text-sm font-semibold text-[#171717]/85">
                  {edu.institution}
                </p>

                {edu.notes && (
                  <p className="mt-3 text-sm leading-relaxed text-[#77716B]">
                    {edu.notes}
                  </p>
                )}
              </div>

              <div className="mt-6 border-t border-[#171717]/10 pt-4">
                {edu.metric ? (
                  <div className="inline-flex items-center gap-2 bg-[#111111] px-3 py-1.5 font-mono-telemetry text-xs font-semibold text-[#FFD43B]">
                    <Award className="h-3.5 w-3.5 text-[#C8102E]" />
                    {edu.metric}
                  </div>
                ) : (
                  <span className="font-mono-telemetry text-[11px] uppercase tracking-[0.14em] text-[#77716B]">
                    COMPLETED // HIGHER SECONDARY
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
