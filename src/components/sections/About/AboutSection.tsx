import React from 'react';
import { motion } from 'motion/react';
import { MapPin, GraduationCap, Compass } from 'lucide-react';
import { PROFILE } from '../../../data/profile';
import { useParallax } from '../../../hooks/useParallax';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SectionHeader } from '../../common/SectionHeader';
import { PitLaneReveal } from '../../motion/PitLaneReveal';
import { assetUrl } from '../../../utils/assetUrl';

export const AboutSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const bgNumberRef = useParallax<HTMLDivElement>({ depthX: -22, depthY: 16 });
  const cardParallaxRef = useParallax<HTMLDivElement>({ depthX: 10, depthY: 8 });

  return (
    <section
      id="about"
      className="bg-editorial-grid relative overflow-hidden bg-[#F4F1EB] py-20 text-[#171717] md:py-28"
    >
      {/* Oversized Watermark 27 */}
      <div
        ref={bgNumberRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-10 select-none font-display text-[22rem] leading-none text-[#171717]/[0.045] will-change-transform md:text-[32rem]"
      >
        {PROFILE.racingNumber}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="01 / DRIVER PROFILE"
          heading={PROFILE.about.heading}
          subheading={PROFILE.about.subheading}
          theme="light"
          rightMeta={`IDENTITY // NO. ${PROFILE.racingNumber}`}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Paddock Identity Card */}
          <div className="lg:col-span-5">
            <PitLaneReveal direction="left">
              <div
                ref={cardParallaxRef}
                className="relative border border-white/15 bg-[#171717] p-4 sm:p-5 will-change-transform"
              >
                {/* Racing Red Top Strip */}
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-[#C8102E]" />
                    <span className="font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FFD43B]">
                      PADDOCK IDENTITY CARD
                    </span>
                  </div>
                  <span className="font-mono-telemetry text-xs font-bold text-white/75">
                    #{PROFILE.racingNumber}
                  </span>
                </div>

                {/* Portrait + Number Overlay */}
                <div className="relative aspect-[4/4.3] overflow-hidden bg-[#111111]">
                  <img
                    src={assetUrl('images/yash-portrait.jpg')}
                    alt="Yash Kanire portrait"
                    loading="lazy"
                    className="h-full w-full object-cover object-top grayscale-[15%] contrast-105 transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <div>
                      <div className="font-mono-telemetry text-[10px] uppercase tracking-[0.18em] text-[#FFD43B]">
                        COMPUTER SCIENCE &amp; ENGINEERING
                      </div>
                      <div className="font-headline text-3xl tracking-wider text-white">
                        {PROFILE.name.toUpperCase()}
                      </div>
                    </div>
                    <div className="bg-[#C8102E] px-3 py-1 font-display text-3xl leading-none text-white">
                      {PROFILE.racingNumber}
                    </div>
                  </div>
                </div>

                {/* Telemetry Identity Specs (Factual only) */}
                <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 text-xs sm:grid-cols-2">
                  <div className="flex items-start gap-2.5 bg-[#111111]/75 p-2.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8102E]" />
                    <div>
                      <div className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#77716B]">
                        BASE LOCATION
                      </div>
                      <div className="font-medium text-white/90">
                        Kolhapur, Maharashtra
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 bg-[#111111]/75 p-2.5">
                    <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD43B]" />
                    <div>
                      <div className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#77716B]">
                        INSTITUTE
                      </div>
                      <div className="font-medium text-white/90">
                        DKTE Ichalkaranji
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center gap-2.5 bg-[#111111]/75 p-2.5 text-xs">
                  <Compass className="h-3.5 w-3.5 shrink-0 text-[#C8102E]" />
                  <div>
                    <span className="font-mono-telemetry mr-2 text-[9px] uppercase tracking-[0.16em] text-[#77716B]">
                      FOCUS:
                    </span>
                    <span className="text-white/90">
                      Software Development • Data Analytics • AI/ML • Cloud Fundamentals
                    </span>
                  </div>
                </div>
              </div>
            </PitLaneReveal>
          </div>

          {/* Right: Editorial Narrative + Four Pillars */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <PitLaneReveal delay={0.08}>
              <div className="space-y-4 border-l-2 border-[#C8102E] pl-5 sm:pl-7">
                {PROFILE.about.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={`leading-relaxed ${
                      idx === 0
                        ? 'font-grotesk text-lg font-semibold text-[#171717] sm:text-xl'
                        : 'text-sm text-[#171717]/80 sm:text-base'
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </PitLaneReveal>

            {/* 4 Pillars Grid */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROFILE.about.pillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.number}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative border border-[#171717]/15 bg-white p-5 transition-colors hover:border-[#C8102E]"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-display text-3xl text-[#C8102E]">
                      {pillar.number}
                    </span>
                    <span className="h-[2px] w-8 bg-[#171717]/15 transition-all duration-300 group-hover:w-14 group-hover:bg-[#FFD43B]" />
                  </div>
                  <h3 className="font-headline text-xl tracking-wider text-[#171717]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#77716B]">
                    {pillar.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
