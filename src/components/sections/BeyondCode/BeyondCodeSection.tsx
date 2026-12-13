import React from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../../../data/profile';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SectionHeader } from '../../common/SectionHeader';

export const BeyondCodeSection: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="beyond-code"
      className="relative overflow-hidden bg-[#C8102E] py-20 text-white md:py-28"
    >
      {/* Subtle Racing Stripes & Geometric Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-64 w-64 rotate-12 border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-8 select-none font-display text-[14rem] leading-none text-black/10 md:text-[22rem]"
      >
        TEAM
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="SECTOR 07 // PADDOCK CULTURE"
          heading={PROFILE.beyondCode.heading}
          subheading={PROFILE.beyondCode.subheading}
          theme="red"
          rightMeta="HUMAN CAPABILITIES // 10"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROFILE.beyondCode.strengths.map((item, idx) => (
            <motion.article
              key={item.code}
              initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: Math.min(idx * 0.04, 0.28),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between border border-black/20 bg-[#111111]/92 p-5 text-white transition-transform duration-200 hover:-translate-y-1 hover:border-[#FFD43B]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-telemetry text-xs font-bold text-[#FFD43B]">
                    {item.code}
                  </span>
                  <span className="h-1.5 w-6 bg-[#C8102E] transition-all group-hover:w-10 group-hover:bg-[#FFD43B]" />
                </div>

                <h3 className="font-headline text-xl tracking-wider text-white">
                  {item.title.toUpperCase()}
                </h3>

                <p className="mt-2.5 text-xs leading-relaxed text-[#D6D3CD]">
                  {item.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
