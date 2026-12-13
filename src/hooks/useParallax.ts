import { useEffect, useRef } from 'react';
import { useMotionTelemetry } from '../context/MotionContext';

interface UseParallaxOptions {
  depthX?: number;
  depthY?: number;
  rotateZ?: number;
  velocityScale?: number;
}

/**
 * Applies smooth GPU-accelerated transform parallax to a ref based on global
 * interpolated pointer telemetry and velocity. Zero React re-renders.
 */
export function useParallax<T extends HTMLElement | SVGElement>({
  depthX = 18,
  depthY = 14,
  rotateZ = 0,
  velocityScale = 0,
}: UseParallaxOptions = {}) {
  const ref = useRef<T | null>(null);
  const { subscribe, reducedMotion } = useMotionTelemetry();

  useEffect(() => {
    if (reducedMotion) return;

    return subscribe((t) => {
      const el = ref.current;
      if (!el || t.isTouch) return;
      const x = t.nx * depthX;
      const y = t.ny * depthY;
      const rot = rotateZ ? t.nx * rotateZ : 0;
      const skew = velocityScale ? Math.max(-2.5, Math.min(2.5, t.vx * velocityScale)) : 0;

      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) skewX(${skew.toFixed(2)}deg)`;
    });
  }, [subscribe, reducedMotion, depthX, depthY, rotateZ, velocityScale]);

  return ref;
}
