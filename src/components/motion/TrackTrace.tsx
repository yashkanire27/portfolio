import React, { useEffect, useRef } from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Fixed minimal side racing circuit telemetry indicator that progressively
 * traces an SVG circuit outline as the visitor scrolls through the portfolio.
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
      : `${len * (1 - Math.min(1, Math.max(0.05, progress)))}`;
  }, [progress, reducedMotion]);

  const pct = Math.round(progress * 100);

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed bottom-6 right-5 z-30 hidden flex-col items-end gap-1.5 xl:flex"
    >
      <div className="flex items-center gap-2 rounded-sm border border-[#171717]/15 bg-[#111111]/88 px-2.5 py-2 backdrop-blur-sm">
        <svg
          width="42"
          height="42"
          viewBox="0 0 80 80"
          fill="none"
          className="overflow-visible"
        >
          {/* Base dim track outline */}
          <path
            d="M14 62 C10 42, 16 18, 36 14 C52 10, 68 20, 66 36 C64 48, 48 46, 46 56 C44 66, 26 70, 14 62 Z"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Progressive racing-red track trace */}
          <path
            ref={pathRef}
            d="M14 62 C10 42, 16 18, 36 14 C52 10, 68 20, 66 36 C64 48, 48 46, 46 56 C44 66, 26 70, 14 62 Z"
            stroke="#C8102E"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Start/Finish line marker */}
          <circle cx="14" cy="62" r="3" fill="#FFD43B" />
        </svg>

        <div className="flex flex-col text-right">
          <span className="font-mono-telemetry text-[9px] font-semibold uppercase tracking-[0.16em] text-[#FFD43B]">
            {activeSection.replace('-', ' ')}
          </span>
          <span className="font-mono-telemetry text-[11px] font-semibold text-white">
            LAP {String(pct).padStart(3, '0')}%
          </span>
        </div>
      </div>
    </aside>
  );
};
