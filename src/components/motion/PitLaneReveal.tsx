import React from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PitLaneRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right';
}

export const PitLaneReveal: React.FC<PitLaneRevealProps> = ({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}) => {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'left'
      ? { x: -32, y: 0 }
      : direction === 'right'
      ? { x: 32, y: 0 }
      : { x: 0, y: 28 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface RedFlagDividerProps {
  label?: string;
  code?: string;
  variant?: 'dark-to-light' | 'light-to-dark' | 'red-wipe';
}

export const RedFlagDivider: React.FC<RedFlagDividerProps> = ({
  label = 'SECTOR TRANSITION',
  code = 'RF-27',
  variant = 'red-wipe',
}) => {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden py-3 ${
        variant === 'light-to-dark'
          ? 'bg-[#111111]'
          : variant === 'dark-to-light'
          ? 'bg-[#F4F1EB]'
          : 'bg-[#C8102E]'
      }`}
    >
      <motion.div
        initial={reducedMotion ? undefined : { scaleX: 0 }}
        whileInView={reducedMotion ? undefined : { scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center gap-3">
          <span className="h-2 w-6 bg-[#FFD43B]" />
          <span
            className={`font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.22em] ${
              variant === 'dark-to-light' ? 'text-[#171717]' : 'text-white'
            }`}
          >
            {label}
          </span>
        </div>
        <div className="hidden h-[1px] flex-1 mx-6 bg-current opacity-15 sm:block" />
        <span
          className={`font-mono-telemetry text-[10px] uppercase tracking-[0.2em] ${
            variant === 'dark-to-light' ? 'text-[#77716B]' : 'text-white/80'
          }`}
        >
          {code}
        </span>
      </motion.div>
    </div>
  );
};
