import React, { createContext, useContext, useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export type CursorMode =
  | 'default'
  | 'project'
  | 'nav'
  | 'cta'
  | 'helmet'
  | 'telemetry';

export interface PointerTelemetry {
  rawX: number;
  rawY: number;
  smoothX: number;
  smoothY: number;
  trailX: number;
  trailY: number;
  /** Normalized -1..1 from viewport center */
  nx: number;
  ny: number;
  /** Velocity components in px/s normalized */
  vx: number;
  vy: number;
  /** Smoothed speed 0..1 */
  speed: number;
  dt: number;
  isActive: boolean;
  isTouch: boolean;
  mode: CursorMode;
  label: string;
}

type FrameListener = (telemetry: PointerTelemetry) => void;

interface MotionContextValue {
  subscribe: (fn: FrameListener) => () => void;
  getSnapshot: () => PointerTelemetry;
  reducedMotion: boolean;
  isFinePointer: boolean;
}

const MotionContext = createContext<MotionContextValue | null>(null);

export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const reducedMotion = useReducedMotion();
  const listenersRef = useRef<Set<FrameListener>>(new Set());

  const isFinePointer =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;

  const initX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
  const initY = typeof window !== 'undefined' ? window.innerHeight / 2 : 0;

  const telemetryRef = useRef<PointerTelemetry>({
    rawX: initX,
    rawY: initY,
    smoothX: initX,
    smoothY: initY,
    trailX: initX,
    trailY: initY,
    nx: 0,
    ny: 0,
    vx: 0,
    vy: 0,
    speed: 0,
    dt: 0.016,
    isActive: false,
    isTouch: !isFinePointer,
    mode: 'default',
    label: '',
  });

  useEffect(() => {
    const html = document.documentElement;
    if (isFinePointer && !reducedMotion) {
      html.classList.add('has-custom-cursor');
    } else {
      html.classList.remove('has-custom-cursor');
    }
    return () => {
      html.classList.remove('has-custom-cursor');
    };
  }, [isFinePointer, reducedMotion]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let lastRawX = telemetryRef.current.rawX;
    let lastRawY = telemetryRef.current.rawY;

    const resolveCursorMode = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        return { mode: 'default' as CursorMode, label: '' };
      }
      const cursorEl = target.closest('[data-cursor]');
      if (cursorEl) {
        const mode = (cursorEl.getAttribute('data-cursor') || 'default') as CursorMode;
        const label = cursorEl.getAttribute('data-cursor-label') || '';
        return { mode, label };
      }
      if (target.closest('a, button, [role="button"]')) {
        return { mode: 'cta' as CursorMode, label: '' };
      }
      return { mode: 'default' as CursorMode, label: '' };
    };

    const onPointerMove = (e: PointerEvent) => {
      const t = telemetryRef.current;
      // Snap on initial entry so cursor doesn't fly across from screen center
      if (!t.isActive) {
        t.smoothX = e.clientX;
        t.smoothY = e.clientY;
        t.trailX = e.clientX;
        t.trailY = e.clientY;
        lastRawX = e.clientX;
        lastRawY = e.clientY;
      }
      t.rawX = e.clientX;
      t.rawY = e.clientY;
      t.isActive = true;
      t.isTouch = e.pointerType === 'touch';

      const { mode, label } = resolveCursorMode(e.target);
      t.mode = mode;
      t.label = label;
    };

    const onPointerLeave = () => {
      telemetryRef.current.isActive = false;
    };

    const tick = (now: number) => {
      const t = telemetryRef.current;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      t.dt = dt;

      // Time-based exponential smoothing coefficients (frame-rate independent)
      const instDx = t.rawX - lastRawX;
      const instDy = t.rawY - lastRawY;
      lastRawX = t.rawX;
      lastRawY = t.rawY;

      const instVelocity = Math.hypot(instDx, instDy) / dt;
      const rawSpeed = Math.min(1, instVelocity / 2400);
      const speedAlpha = 1 - Math.exp(-14 * dt);
      t.speed += (rawSpeed - t.speed) * speedAlpha;

      // Primary cursor: crisp, responsive exponential tracking (no mechanical lag)
      const primaryAlpha = reducedMotion ? 1 : 1 - Math.exp(-42 * dt);
      const prevSmoothX = t.smoothX;
      const prevSmoothY = t.smoothY;
      t.smoothX += (t.rawX - t.smoothX) * primaryAlpha;
      t.smoothY += (t.rawY - t.smoothY) * primaryAlpha;

      // Velocity-aware secondary trail cursor (catches up faster during rapid sweeps)
      const trailRate = 12 + t.speed * 11;
      const trailAlpha = reducedMotion ? 1 : 1 - Math.exp(-trailRate * dt);
      t.trailX += (t.rawX - t.trailX) * trailAlpha;
      t.trailY += (t.rawY - t.trailY) * trailAlpha;

      t.vx = (t.smoothX - prevSmoothX) / Math.max(dt * 60, 0.5);
      t.vy = (t.smoothY - prevSmoothY) / Math.max(dt * 60, 0.5);

      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      t.nx = (t.trailX / vw) * 2 - 1;
      t.ny = (t.trailY / vh) * 2 - 1;

      if (!reducedMotion) {
        document.documentElement.style.setProperty('--pointer-nx', t.nx.toFixed(4));
        document.documentElement.style.setProperty('--pointer-ny', t.ny.toFixed(4));
        document.documentElement.style.setProperty('--pointer-speed', t.speed.toFixed(4));
      }

      listenersRef.current.forEach((fn) => fn(t));
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const value: MotionContextValue = {
    subscribe: (fn) => {
      listenersRef.current.add(fn);
      return () => {
        listenersRef.current.delete(fn);
      };
    },
    getSnapshot: () => telemetryRef.current,
    reducedMotion,
    isFinePointer,
  };

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
};

export function useMotionTelemetry() {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error('useMotionTelemetry must be used inside MotionProvider');
  }
  return ctx;
}
