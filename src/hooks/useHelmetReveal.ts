import { useCallback, useEffect, useRef, useState } from 'react';

interface LobeSpec {
  offsetX: number;
  offsetY: number;
  radiusX: number;
  radiusY: number;
  rotation: number;
  jaggedAngle: number;
  jaggedDist: number;
}

interface BrushStamp {
  x: number;
  y: number;
  createdAt: number;
  baseRadius: number;
  lobes: LobeSpec[];
}

interface UseHelmetRevealOptions {
  faceSrc: string;
  helmetSrc: string;
  trailDurationMs?: number;
  reducedMotion?: boolean;
}

function createOrganicLobes(baseRadius: number): LobeSpec[] {
  const count = 7;
  const lobes: LobeSpec[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.78;
    const dist = baseRadius * (0.12 + Math.random() * 0.42);
    lobes.push({
      offsetX: Math.cos(angle) * dist,
      offsetY: Math.sin(angle) * dist,
      radiusX: baseRadius * (0.45 + Math.random() * 0.5),
      radiusY: baseRadius * (0.3 + Math.random() * 0.4),
      rotation: Math.random() * Math.PI,
      jaggedAngle: angle + (Math.random() - 0.5) * 0.65,
      jaggedDist: baseRadius * (0.5 + Math.random() * 0.48),
    });
  }
  return lobes;
}

/**
 * Full-body organic canvas brush reveal across the complete aligned driver portrait
 * (helmet, head, shoulders, arms, and visible torso).
 */
export function useHelmetReveal({
  faceSrc,
  helmetSrc,
  trailDurationMs = 1100,
  reducedMotion = false,
}: UseHelmetRevealOptions) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const helmetWorkCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const faceImgRef = useRef<HTMLImageElement | null>(null);
  const helmetImgRef = useRef<HTMLImageElement | null>(null);

  const stampsRef = useRef<BrushStamp[]>([]);
  const targetNormRef = useRef<{ x: number; y: number } | null>(null);
  const smoothPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastStampPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastInteractionRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const needsDrawRef = useRef<boolean>(true);

  const [imagesReady, setImagesReady] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);

  // Preload both aligned portrait layers
  useEffect(() => {
    let active = true;
    const face = new Image();
    const helmet = new Image();
    let loaded = 0;

    const onDone = () => {
      loaded += 1;
      if (loaded === 2 && active) {
        faceImgRef.current = face;
        helmetImgRef.current = helmet;
        setImagesReady(true);
        needsDrawRef.current = true;
      }
    };

    face.decoding = 'async';
    helmet.decoding = 'async';
    face.onload = onDone;
    helmet.onload = onDone;
    face.src = faceSrc;
    helmet.src = helmetSrc;

    return () => {
      active = false;
    };
  }, [faceSrc, helmetSrc]);

  const stampSegmentTo = useCallback(
    (x: number, y: number, brushRadiusFactor = 0.115) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.width;
      const baseRadius = Math.max(28, w * brushRadiusFactor);
      const now = performance.now();
      lastInteractionRef.current = now;

      const prev = lastStampPointRef.current;
      if (prev) {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const dist = Math.hypot(dx, dy);
        // Consistent spacing so rapid pointer sweeps never leave gaps
        const step = Math.max(6, baseRadius * 0.18);
        const steps = Math.min(36, Math.max(1, Math.ceil(dist / step)));

        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          const ix = prev.x + dx * t;
          const iy = prev.y + dy * t;
          stampsRef.current.push({
            x: ix,
            y: iy,
            createdAt: now,
            baseRadius: baseRadius * (0.9 + Math.random() * 0.25),
            lobes: createOrganicLobes(baseRadius),
          });
        }
      } else {
        stampsRef.current.push({
          x,
          y,
          createdAt: now,
          baseRadius,
          lobes: createOrganicLobes(baseRadius),
        });
      }

      if (stampsRef.current.length > 320) {
        stampsRef.current.splice(0, stampsRef.current.length - 320);
      }

      lastStampPointRef.current = { x, y };
      needsDrawRef.current = true;
    },
    []
  );

  const addBrushSegment = useCallback(
    (normX: number, normY: number, brushRadiusFactor = 0.115) => {
      if (reducedMotion) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const clampedX = Math.max(0, Math.min(1, normX));
      const clampedY = Math.max(0, Math.min(1, normY));
      const targetX = clampedX * canvas.width;
      const targetY = clampedY * canvas.height;

      targetNormRef.current = { x: clampedX, y: clampedY };

      if (!smoothPointRef.current) {
        smoothPointRef.current = { x: targetX, y: targetY };
        stampSegmentTo(targetX, targetY, brushRadiusFactor);
      } else {
        // Immediate high-responsiveness stamp interpolation to eliminate lag
        stampSegmentTo(targetX, targetY, brushRadiusFactor);
        smoothPointRef.current = { x: targetX, y: targetY };
      }
    },
    [reducedMotion, stampSegmentTo]
  );

  const resetPointerChain = useCallback(() => {
    targetNormRef.current = null;
    smoothPointRef.current = null;
    lastStampPointRef.current = null;
  }, []);

  // Keep canvas HiDPI synchronized
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;

        if (!maskCanvasRef.current) {
          maskCanvasRef.current = document.createElement('canvas');
        }
        if (!helmetWorkCanvasRef.current) {
          helmetWorkCanvasRef.current = document.createElement('canvas');
        }
        maskCanvasRef.current.width = targetW;
        maskCanvasRef.current.height = targetH;
        helmetWorkCanvasRef.current.width = targetW;
        helmetWorkCanvasRef.current.height = targetH;
        needsDrawRef.current = true;
      }
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  // Main compositing loop
  useEffect(() => {
    if (!imagesReady) return;

    let idleTick = 0;
    const isTouchDevice =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window);

    const drawMaskAndComposite = (now: number) => {
      const canvas = canvasRef.current;
      const maskCanvas = maskCanvasRef.current;
      const helmetWork = helmetWorkCanvasRef.current;
      const faceImg = faceImgRef.current;
      const helmetImg = helmetImgRef.current;
      if (!canvas || !maskCanvas || !helmetWork || !faceImg || !helmetImg) return;

      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;

      // Mobile gentle idle organic sweep when user hasn't dragged recently
      if (
        isTouchDevice &&
        !reducedMotion &&
        now - lastInteractionRef.current > 3600 &&
        stampsRef.current.length === 0
      ) {
        idleTick += 1;
        if (idleTick % 3 === 0) {
          const phase = (now * 0.0024) % (Math.PI * 2);
          const sweepX = 0.5 + Math.sin(phase) * 0.14;
          const sweepY = 0.34 + Math.sin(phase * 2) * 0.04;
          addBrushSegment(sweepX, sweepY, 0.095);
          if (phase > Math.PI * 1.4) {
            lastInteractionRef.current = now;
            resetPointerChain();
          }
        }
      }

      // Prune expired brush stamps (> 1100ms)
      const alive: BrushStamp[] = [];
      for (let i = 0; i < stampsRef.current.length; i++) {
        const s = stampsRef.current[i];
        if (now - s.createdAt < trailDurationMs) {
          alive.push(s);
        }
      }
      stampsRef.current = alive;

      const activeReveal = alive.length > 0;
      setIsRevealing((prev) => (prev === activeReveal ? prev : activeReveal));

      if (!activeReveal && !needsDrawRef.current) {
        return;
      }
      needsDrawRef.current = activeReveal;

      const mainCtx = canvas.getContext('2d');
      const maskCtx = maskCanvas.getContext('2d');
      const workCtx = helmetWork.getContext('2d');
      if (!mainCtx || !maskCtx || !workCtx) return;

      // 1. Paint full-body organic irregular brush trail onto offscreen maskCanvas
      maskCtx.clearRect(0, 0, w, h);

      if (alive.length > 0) {
        for (let i = 0; i < alive.length; i++) {
          const stamp = alive[i];
          const progress = (now - stamp.createdAt) / trailDurationMs;
          const shrinkCurve =
            progress < 0.22
              ? 1
              : Math.max(0, 1 - Math.pow((progress - 0.22) / 0.78, 1.55));
          const alphaCurve =
            progress < 0.32
              ? 1
              : Math.max(0, 1 - Math.pow((progress - 0.32) / 0.68, 1.35));

          if (shrinkCurve <= 0.02 || alphaCurve <= 0.02) continue;

          for (let j = 0; j < stamp.lobes.length; j++) {
            const lobe = stamp.lobes[j];
            const lx = stamp.x + lobe.offsetX * shrinkCurve;
            const ly = stamp.y + lobe.offsetY * shrinkCurve;
            const rx = Math.max(2, lobe.radiusX * shrinkCurve);
            const ry = Math.max(2, lobe.radiusY * shrinkCurve);

            maskCtx.save();
            maskCtx.translate(lx, ly);
            maskCtx.rotate(lobe.rotation);
            maskCtx.scale(1, ry / rx);

            const grad = maskCtx.createRadialGradient(0, 0, rx * 0.24, 0, 0, rx);
            grad.addColorStop(0, `rgba(0,0,0,${(0.96 * alphaCurve).toFixed(3)})`);
            grad.addColorStop(0.66, `rgba(0,0,0,${(0.76 * alphaCurve).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(0,0,0,0)');

            maskCtx.fillStyle = grad;
            maskCtx.beginPath();
            maskCtx.arc(0, 0, rx, 0, Math.PI * 2);
            maskCtx.fill();
            maskCtx.restore();

            // Torn edge satellite flecks along irregular perimeter
            if (j % 2 === 0 && shrinkCurve > 0.22) {
              const jx = stamp.x + Math.cos(lobe.jaggedAngle) * lobe.jaggedDist * shrinkCurve;
              const jy = stamp.y + Math.sin(lobe.jaggedAngle) * lobe.jaggedDist * shrinkCurve;
              const jr = Math.max(2, stamp.baseRadius * 0.26 * shrinkCurve);

              const jGrad = maskCtx.createRadialGradient(jx, jy, 0, jx, jy, jr);
              jGrad.addColorStop(0, `rgba(0,0,0,${(0.82 * alphaCurve).toFixed(3)})`);
              jGrad.addColorStop(1, 'rgba(0,0,0,0)');
              maskCtx.fillStyle = jGrad;
              maskCtx.beginPath();
              maskCtx.arc(jx, jy, jr, 0, Math.PI * 2);
              maskCtx.fill();
            }
          }
        }
      }

      // 2. Erase helmeted top layer inside the organic trail (never exposes background)
      workCtx.clearRect(0, 0, w, h);
      workCtx.globalCompositeOperation = 'source-over';
      workCtx.drawImage(helmetImg, 0, 0, w, h);

      if (alive.length > 0) {
        workCtx.globalCompositeOperation = 'destination-out';
        workCtx.drawImage(maskCanvas, 0, 0, w, h);
        workCtx.globalCompositeOperation = 'source-over';
      }

      // 3. Draw complete unhelmeted base + masked helmeted top onto visible canvas
      mainCtx.clearRect(0, 0, w, h);
      mainCtx.drawImage(faceImg, 0, 0, w, h);
      mainCtx.drawImage(helmetWork, 0, 0, w, h);
    };

    const loop = (now: number) => {
      drawMaskAndComposite(now);
      rafRef.current = window.requestAnimationFrame(loop);
    };

    rafRef.current = window.requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [imagesReady, trailDurationMs, reducedMotion, addBrushSegment, resetPointerChain]);

  return {
    canvasRef,
    imagesReady,
    isRevealing,
    addBrushSegment,
    resetPointerChain,
  };
}
