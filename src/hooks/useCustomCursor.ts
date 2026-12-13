import { useEffect, useRef } from 'react';
import { useMotionTelemetry, type PointerTelemetry } from '../context/MotionContext';

/**
 * Provides imperative DOM refs for the primary racing-red cursor dot,
 * velocity-aware secondary tracking ring/bracket, and subtle speed-line trail.
 */
export function useCustomCursor() {
  const { subscribe, reducedMotion, isFinePointer } = useMotionTelemetry();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const trackerRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const speedStreakRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    return subscribe((t: PointerTelemetry) => {
      const dot = dotRef.current;
      const tracker = trackerRef.current;
      const labelEl = labelRef.current;
      const streak = speedStreakRef.current;
      if (!dot || !tracker) return;

      if (!t.isActive || t.isTouch) {
        dot.style.opacity = '0';
        tracker.style.opacity = '0';
        if (streak) streak.style.opacity = '0';
        return;
      }

      dot.style.opacity = '1';
      tracker.style.opacity = '1';

      // Primary racing-red dot follows responsive smoothX/smoothY
      const dotScale =
        t.mode === 'helmet'
          ? 0.55
          : t.mode === 'cta'
          ? 1.35
          : t.mode === 'project'
          ? 0.75
          : 1;

      dot.style.transform = `translate3d(${t.smoothX.toFixed(2)}px, ${t.smoothY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${dotScale})`;

      // Velocity-aware trailing tracker ring from MotionContext
      tracker.dataset.mode = t.mode;
      const trackerScale =
        t.mode === 'project'
          ? 1.9
          : t.mode === 'helmet'
          ? 1.65
          : t.mode === 'cta'
          ? 1.25
          : t.mode === 'telemetry'
          ? 1.35
          : t.mode === 'nav'
          ? 1.15
          : 1 + t.speed * 0.34;

      tracker.style.transform = `translate3d(${t.trailX.toFixed(2)}px, ${t.trailY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${trackerScale.toFixed(3)})`;

      if (labelEl) {
        if (t.mode === 'project') {
          labelEl.textContent = t.label || 'INSPECT';
          labelEl.style.opacity = '1';
        } else if (t.mode === 'helmet') {
          labelEl.textContent = 'REVEAL';
          labelEl.style.opacity = '1';
        } else if (t.mode === 'telemetry') {
          labelEl.textContent = t.label || 'TELEMETRY';
          labelEl.style.opacity = '1';
        } else {
          labelEl.style.opacity = '0';
        }
      }

      // Subtle velocity speed-line effect when cursor moves quickly
      if (streak) {
        const angle = Math.atan2(t.vy, t.vx) * (180 / Math.PI);
        const speedVis = t.speed > 0.24 ? Math.min(0.68, (t.speed - 0.24) * 0.95) : 0;
        const length = 18 + t.speed * 52;
        streak.style.opacity = speedVis.toFixed(3);
        streak.style.width = `${length.toFixed(1)}px`;
        streak.style.transform = `translate3d(${t.trailX.toFixed(2)}px, ${t.trailY.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg)`;
      }
    });
  }, [subscribe, reducedMotion, isFinePointer]);

  return {
    dotRef,
    trackerRef,
    labelRef,
    speedStreakRef,
    enabled: isFinePointer && !reducedMotion,
  };
}
