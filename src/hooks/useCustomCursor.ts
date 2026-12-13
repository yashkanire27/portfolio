import { useEffect, useRef } from 'react';
import { useMotionTelemetry, type PointerTelemetry } from '../context/MotionContext';

/**
 * Provides imperative DOM refs for the primary racing-red cursor dot,
 * secondary subtle tracking ring/bracket, and optional speed-line trail.
 */
export function useCustomCursor() {
  const { subscribe, reducedMotion, isFinePointer } = useMotionTelemetry();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const trackerRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const speedStreakRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    let trackerX = window.innerWidth / 2;
    let trackerY = window.innerHeight / 2;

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

      // Secondary tracker follows with slightly slower damping
      trackerX += (t.rawX - trackerX) * 0.11;
      trackerY += (t.rawY - trackerY) * 0.11;

      // Primary racing-red dot
      const dotScale =
        t.mode === 'helmet'
          ? 0.55
          : t.mode === 'cta'
          ? 1.35
          : t.mode === 'project'
          ? 0.75
          : 1;

      dot.style.transform = `translate3d(${t.smoothX.toFixed(2)}px, ${t.smoothY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${dotScale})`;

      // Context-sensitive secondary tracking element
      tracker.dataset.mode = t.mode;
      const trackerScale =
        t.mode === 'project'
          ? 1.9
          : t.mode === 'helmet'
          ? 1.55
          : t.mode === 'cta'
          ? 1.25
          : t.mode === 'telemetry'
          ? 1.35
          : t.mode === 'nav'
          ? 1.15
          : 1 + t.speed * 0.28;

      tracker.style.transform = `translate3d(${trackerX.toFixed(2)}px, ${trackerY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${trackerScale.toFixed(3)})`;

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
        const speedVis = t.speed > 0.28 ? Math.min(0.65, (t.speed - 0.28) * 0.9) : 0;
        const length = 16 + t.speed * 44;
        streak.style.opacity = speedVis.toFixed(3);
        streak.style.width = `${length.toFixed(1)}px`;
        streak.style.transform = `translate3d(${t.smoothX.toFixed(2)}px, ${t.smoothY.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg)`;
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
