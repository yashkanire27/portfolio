import React from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SectionHeaderProps {
  sector: string;
  heading: string;
  subheading?: string;
  theme?: 'light' | 'dark' | 'red';
  rightMeta?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  sector,
  heading,
  subheading,
  theme = 'light',
  rightMeta,
}) => {
  const reducedMotion = useReducedMotion();

  const textColor =
    theme === 'light' ? 'text-[#171717]' : 'text-white';
  const subColor =
    theme === 'light'
      ? 'text-[#77716B]'
      : theme === 'red'
      ? 'text-white/85'
      : 'text-[#A8A29E]';
  const borderColor =
    theme === 'light' ? 'border-[#171717]/15' : 'border-white/15';
  const badgeColor =
    theme === 'red'
      ? 'bg-[#111111] text-[#FFD43B]'
      : 'bg-[#C8102E] text-white';

  return (
    <motion.div
      initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 border-b pb-6 md:mb-14 md:pb-8 ${borderColor}`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`font-mono-telemetry inline-flex items-center px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${badgeColor}`}
          >
            {sector}
          </span>
          <span className="hidden h-[2px] w-10 bg-[#C8102E] sm:inline-block" />
        </div>
        {rightMeta && (
          <span className={`font-mono-telemetry text-[11px] uppercase tracking-[0.16em] ${subColor}`}>
            {rightMeta}
          </span>
        )}
      </div>

      <h2
        className={`font-display text-5xl uppercase tracking-tight sm:text-6xl md:text-7xl lg:text-8xl ${textColor}`}
      >
        {heading}
      </h2>

      {subheading && (
        <p className={`font-grotesk mt-3 max-w-2xl text-base md:text-lg ${subColor}`}>
          “{subheading}”
        </p>
      )}
    </motion.div>
  );
};
