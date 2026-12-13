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
  /** Normalized -1..1 from viewport center */
  nx: number;
  ny: number;
  /** Velocity components in px/frame */
  vx: number;
  vy: number;
  /** Smoothed speed 0..1 */
  speed: number;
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

  const telemetryRef = useRef<PointerTelemetry>({
    rawX: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    rawY: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
    smoothX: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    smoothY: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
    nx: 0,
    ny: 0,
    vx: 0,
    vy: 0,
    speed: 0,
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

    const tick = () => {
      const t = telemetryRef.current;
      const lerp = reducedMotion ? 1 : 0.16;

      const prevSmoothX = t.smoothX;
      const prevSmoothY = t.smoothY;

      t.smoothX += (t.rawX - t.smoothX) * lerp;
      t.smoothY += (t.rawY - t.smoothY) * lerp;

      const instVx = t.rawX - lastRawX;
      const instVy = t.rawY - lastRawY;
      lastRawX = t.rawX;
      lastRawY = t.rawY;

      t.vx = t.smoothX - prevSmoothX;
      t.vy = t.smoothY - prevSmoothY;

      const rawSpeed = Math.min(1, Math.hypot(instVx, instVy) / 48);
      t.speed += (rawSpeed - t.speed) * 0.18;

      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      t.nx = (t.smoothX / vw) * 2 - 1;
      t.ny = (t.smoothY / vh) * 2 - 1;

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
