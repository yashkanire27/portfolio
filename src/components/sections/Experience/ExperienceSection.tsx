import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../../../data/experience';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SectionHeader } from '../../common/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const line = progressLineRef.current;
    if (!container || !line || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>('.experience-lap-card');
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 60%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        gsap.from(card, {
          opacity: 0,
          y: 28,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      className="bg-editorial-grid relative overflow-hidden bg-[#F4F1EB] py-20 text-[#171717] md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="SECTOR 03 // RACING SEASON TIMELINE"
          heading="THE JOURNEY SO FAR."
          subheading="Practical training, data science internship, client delivery, and student leadership."
          theme="light"
          rightMeta="CAREER LAPS // 04"
        />

        <div ref={containerRef} className="relative mx-auto max-w-5xl">
          {/* Vertical Track Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-[2px] bg-[#171717]/15 md:left-8"
          >
            <div
              ref={progressLineRef}
              className="h-full w-full origin-top bg-[#C8102E]"
              style={{ transform: reducedMotion ? 'scaleY(1)' : 'scaleY(0)' }}
            />
          </div>

          <div className="space-y-8 md:space-y-10">
            {EXPERIENCES.map((exp, idx) => {
              const isActive = activeIndex === idx;
              return (
                <article
                  key={exp.id}
                  className="experience-lap-card relative pl-12 md:pl-20"
                >
                  {/* Milestone Lap Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-4 top-6 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 transition-all duration-300 md:left-8 ${
                      isActive
                        ? 'scale-125 border-[#C8102E] bg-[#C8102E] shadow-[0_0_0_4px_rgba(200,16,46,0.18)]'
                        : 'border-[#171717]/35 bg-[#F4F1EB]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-[#FFD43B]' : 'bg-[#171717]/40'
                      }`}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`border bg-white/85 p-5 transition-all duration-300 sm:p-7 ${
                      isActive
                        ? 'border-[#C8102E] shadow-lg'
                        : 'border-[#171717]/15 hover:border-[#171717]/35'
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#171717]/10 pb-3">
                      <span
                        className={`font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.18em] ${
                          isActive ? 'text-[#C8102E]' : 'text-[#77716B]'
                        }`}
                      >
                        {exp.sector}
                      </span>

                      <span className="font-mono-telemetry inline-flex items-center gap-1.5 bg-[#EAE5DC] px-2.5 py-1 text-[11px] font-semibold text-[#171717]">
                        <Calendar className="h-3 w-3 text-[#C8102E]" />
                        {exp.period}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-headline text-2xl tracking-wider text-[#171717] sm:text-3xl">
                        {exp.role}
                      </h3>
                      <span className="font-mono-telemetry border border-[#171717]/15 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#77716B]">
                        {exp.type}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-4 text-sm font-medium text-[#171717]/80">
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-[#C8102E]" />
                        {exp.organization}
                      </span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1 text-[#77716B]">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      )}
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-[#171717]/10 pt-4">
                      {exp.responsibilities.map((item, rIdx) => (
                        <li
                          key={rIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#171717]/85"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C8102E]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
