import React, { useEffect, useRef } from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Fixed minimal side racing circuit telemetry indicator that progressively
 * traces an open-ended career route while communicating ongoing momentum.
 */
export const TrackTrace: React.FC = () => {
  const { progress, activeSection } = useScrollProgress();
  const reducedMotion = useReducedMotion();
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = reducedMotion
      ? '0'
      : `${len * (1 - Math.min(1, Math.max(0.08, progress)))}`;
  }, [progress, reducedMotion]);

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed bottom-6 right-5 z-30 hidden flex-col items-end gap-1.5 xl:flex"
    >
      <div className="flex items-center gap-2.5 rounded-sm border border-white/15 bg-[#111111]/90 px-3 py-2 backdrop-blur-sm shadow-lg">
        <svg
          width="42"
          height="42"
          viewBox="0 0 80 80"
          fill="none"
          className="overflow-visible"
        >
          {/* Base dim open-ended route outline */}
          <path
            d="M10 62 L38 62 C52 62, 54 46, 36 44 C18 42, 18 18, 42 18 L66 18"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Progressive racing-red track trace */}
          <path
            ref={pathRef}
            d="M10 62 L38 62 C52 62, 54 46, 36 44 C18 42, 18 18, 42 18 L66 18"
            stroke="#C8102E"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Open-ended dashed continuation */}
          <path
            d="M66 18 L76 18"
            stroke="#FFD43B"
            strokeWidth="2.5"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
          {/* Grid Entry marker */}
          <circle cx="10" cy="62" r="3" fill="#FFD43B" />
        </svg>

        <div className="flex flex-col text-right">
          <span className="font-mono-telemetry text-[9px] font-semibold uppercase tracking-[0.16em] text-[#89827D]">
            CAREER STATUS
          </span>
          <span className="font-mono-telemetry flex items-center justify-end gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E] animate-telemetry-pulse" />
            IN MOTION
          </span>
          <span className="font-mono-telemetry text-[8px] uppercase tracking-[0.14em] text-[#FFD43B]/80">
            {activeSection.replace('-', ' ')}
          </span>
        </div>
      </div>
    </aside>
  );
};
