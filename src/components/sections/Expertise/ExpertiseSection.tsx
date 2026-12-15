import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Database, Layers, Terminal } from 'lucide-react';
import { SKILL_DEPARTMENTS } from '../../../data/skills';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SectionHeader } from '../../common/SectionHeader';
import { assetUrl } from '../../../utils/assetUrl';

const DEPT_ICONS: Record<string, React.ReactNode> = {
  'software-engineering': <Terminal className="h-4 w-4" />,
  'data-intelligence': <Cpu className="h-4 w-4" />,
  'systems-infrastructure': <Database className="h-4 w-4" />,
};

export const ExpertiseSection: React.FC = () => {
  const [activeDeptId, setActiveDeptId] = useState<string>(SKILL_DEPARTMENTS[0].id);
  const reducedMotion = useReducedMotion();

  const activeDept =
    SKILL_DEPARTMENTS.find((d) => d.id === activeDeptId) ?? SKILL_DEPARTMENTS[0];

  const totalItems = activeDept.groups.reduce((acc, g) => acc + g.items.length, 0);

  return (
    <section
      id="expertise"
      className="bg-editorial-grid relative overflow-hidden bg-[#EAE5DC] py-20 text-[#171717] md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="02 / ENGINEERING TELEMETRY"
          heading="PRECISION IN EVERY LINE OF CODE."
          subheading="The tools behind the build."
          theme="light"
          rightMeta="ENGINEERING DEPARTMENTS // 03"
        />

        {/* Engineering Telemetry Console */}
        <div
          data-cursor="telemetry"
          data-cursor-label="TELEMETRY"
          className="bg-telemetry-grid-dark relative overflow-hidden border border-[#171717] bg-[#111111] text-white shadow-2xl"
        >
          {/* Top Pit-Wall Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#171717] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C8102E] animate-telemetry-pulse" />
              <span className="font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD43B]">
                PIT WALL TELEMETRY CONSOLE
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono-telemetry text-[10px] uppercase tracking-[0.16em] text-[#77716B]">
                DECORATIVE TRACE // NO INVENTED SCORES
              </span>
              <span className="font-mono-telemetry border border-white/15 px-2 py-0.5 text-[10px] text-white/80">
                {totalItems} MODULES
              </span>
            </div>
          </div>

          {/* Department Selector Tabs */}
          <div
            role="tablist"
            aria-label="Technical departments"
            className="grid grid-cols-1 border-b border-white/10 md:grid-cols-3"
          >
            {SKILL_DEPARTMENTS.map((dept) => {
              const isActive = dept.id === activeDept.id;
              return (
                <button
                  key={dept.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveDeptId(dept.id)}
                  className={`group relative flex flex-col items-start gap-1 border-b border-white/10 px-5 py-4 text-left transition-colors md:border-b-0 md:border-r md:last:border-r-0 ${
                    isActive
                      ? 'bg-[#1B1B1B] text-white'
                      : 'bg-[#111111]/60 text-[#A8A29E] hover:bg-[#161616] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="telemetry-dept-bar"
                      className="absolute inset-x-0 top-0 h-[3px] bg-[#C8102E]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        isActive ? 'text-[#FFD43B]' : 'text-[#77716B]'
                      }`}
                    >
                      {dept.code}
                    </span>
                    <span className={isActive ? 'text-[#C8102E]' : 'text-[#77716B]'}>
                      {DEPT_ICONS[dept.id] ?? <Layers className="h-4 w-4" />}
                    </span>
                  </div>
                  <span className="font-headline text-2xl tracking-wider">
                    {dept.title}
                  </span>
                  <span className="text-xs text-[#77716B]">{dept.subtitle}</span>
                </button>
              );
            })}
          </div>

          {/* Main Telemetry Body */}
          <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12">
            {/* Left Diagnostic Panel + Animated Telemetry Trace SVG */}
            <div className="flex flex-col justify-between border border-white/10 bg-[#151515]/90 p-5 lg:col-span-4">
              <div>
                <div className="font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8102E]">
                  {activeDept.telemetryTag}
                </div>
                <h3 className="font-headline mt-2 text-3xl tracking-wider text-white">
                  {activeDept.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A29E]">
                  {activeDept.description}
                </p>
              </div>

              {/* Decorative Animated Telemetry Trace & Chassis Blueprint Overlay */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#77716B]">
                    SIGNAL TRACE (DECORATIVE)
                  </span>
                  <span className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#FFD43B]">
                    {activeDept.code} ACTIVE
                  </span>
                </div>

                <svg
                  viewBox="0 0 320 90"
                  fill="none"
                  className="h-20 w-full border border-white/10 bg-[#0D0D0D] p-2"
                  aria-hidden="true"
                >
                  <line x1="0" y1="45" x2="320" y2="45" stroke="rgba(255,255,255,0.07)" />
                  <line x1="80" y1="0" x2="80" y2="90" stroke="rgba(255,255,255,0.07)" />
                  <line x1="160" y1="0" x2="160" y2="90" stroke="rgba(255,255,255,0.07)" />
                  <line x1="240" y1="0" x2="240" y2="90" stroke="rgba(255,255,255,0.07)" />

                  <motion.path
                    key={activeDept.id}
                    d={
                      activeDept.id === 'software-engineering'
                        ? 'M4 65 L48 65 L70 28 L112 28 L138 52 L195 52 L220 18 L268 18 L292 42 L316 42'
                        : activeDept.id === 'data-intelligence'
                        ? 'M4 72 Q 55 18, 95 48 T 185 26 T 265 44 L316 20'
                        : 'M4 50 L44 50 L44 22 L105 22 L105 68 L175 68 L175 30 L245 30 L245 55 L316 55'
                    }
                    stroke="#C8102E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reducedMotion ? undefined : { pathLength: 0 }}
                    animate={reducedMotion ? undefined : { pathLength: 1 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />

                  <motion.path
                    key={`${activeDept.id}-sub`}
                    d="M4 76 L90 76 L124 62 L210 62 L244 74 L316 74"
                    stroke="#FFD43B"
                    strokeOpacity="0.65"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                    initial={reducedMotion ? undefined : { pathLength: 0 }}
                    animate={reducedMotion ? undefined : { pathLength: 1 }}
                    transition={{ duration: 1.05, ease: 'easeOut' }}
                  />
                </svg>

                {/* Subtle F1 Chassis Wireframe Thumbnail */}
                <div className="mt-4 flex items-center gap-3 border border-white/10 bg-[#0B0B0B] p-2.5">
                  <img
                    src={assetUrl('images/f1-wireframe.jpg')}
                    alt="Decorative motorsport chassis wireframe graphic"
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rotate-90 object-cover opacity-80"
                  />
                  <div className="font-mono-telemetry text-[10px] leading-relaxed text-[#A8A29E]">
                    STACK CATEGORIES DISPLAY VERIFIED TOOLS &amp; CONCEPTS WITHOUT ARBITRARY PERCENTAGES.
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Technology Modules */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDept.id}
                  initial={reducedMotion ? undefined : { opacity: 0, x: 18 }}
                  animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, x: -18 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                  {activeDept.groups.map((group, gIdx) => (
                    <div
                      key={group.group}
                      className="border border-white/10 bg-[#171717]/85 p-5 transition-colors hover:border-[#C8102E]/60"
                    >
                      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2.5">
                        <span className="font-mono-telemetry text-xs font-semibold uppercase tracking-[0.16em] text-[#FFD43B]">
                          0{gIdx + 1} // {group.group}
                        </span>
                        <span className="font-mono-telemetry text-[10px] text-[#77716B]">
                          [{group.items.length}]
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-telemetry inline-flex items-center gap-1.5 border border-white/15 bg-[#111111] px-2.5 py-1.5 text-xs text-white/90 transition-colors hover:border-[#C8102E] hover:bg-[#C8102E]/15"
                          >
                            <span className="h-1 w-1 rounded-full bg-[#C8102E]" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
