import React from 'react';
import { useCustomCursor } from '../../hooks/useCustomCursor';

export const CustomCursor: React.FC = () => {
  const { dotRef, trackerRef, labelRef, speedStreakRef, enabled } = useCustomCursor();

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Subtle velocity speed-line trail */}
      <div
        ref={speedStreakRef}
        className="fixed left-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C8102E] to-[#FFD43B] opacity-0 will-change-transform"
        style={{ width: '24px' }}
      />

      {/* Secondary tracking bracket/ring */}
      <div
        ref={trackerRef}
        data-mode="default"
        className="fixed left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#C8102E]/65 opacity-0 transition-[border-color,background-color] duration-200 will-change-transform data-[mode=helmet]:border-[#FFD43B] data-[mode=helmet]:bg-[#FFD43B]/10 data-[mode=project]:border-[#C8102E] data-[mode=project]:bg-[#C8102E]/15 data-[mode=telemetry]:rounded-none data-[mode=telemetry]:border-[#FFD43B]"
      >
        <span
          ref={labelRef}
          className="font-mono-telemetry select-none text-[7px] font-semibold tracking-[0.14em] text-[#FFFFFF] bg-[#111111]/85 px-1 py-0.5 rounded-[2px] opacity-0 transition-opacity duration-150 translate-y-6 whitespace-nowrap"
        />
      </div>

      {/* Primary racing-red precision dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-[#C8102E] opacity-0 will-change-transform"
      />
    </div>
  );
};
