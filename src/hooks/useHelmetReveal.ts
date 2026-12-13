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
  const count = 6;
  const lobes: LobeSpec[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.7;
    const dist = baseRadius * (0.14 + Math.random() * 0.34);
    lobes.push({
      offsetX: Math.cos(angle) * dist,
      offsetY: Math.sin(angle) * dist,
      radiusX: baseRadius * (0.48 + Math.random() * 0.44),
      radiusY: baseRadius * (0.34 + Math.random() * 0.38),
      rotation: Math.random() * Math.PI,
      jaggedAngle: angle + (Math.random() - 0.5) * 0.6,
      jaggedDist: baseRadius * (0.45 + Math.random() * 0.42),
    });
  }
  return lobes;
}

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
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastInteractionRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const needsDrawRef = useRef<boolean>(true);

  const [imagesReady, setImagesReady] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);

  // Load both aligned portrait layers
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

  const addBrushSegment = useCallback(
    (normX: number, normY: number, brushRadiusFactor = 0.105) => {
      if (reducedMotion) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const w = canvas.width;
      const h = canvas.height;
      // Restrict active reveal strictly to the helmet / head zone above the collar
      const maxHelmetY = h * 0.61;
      const x = normX * w;
      const y = normY * h;

      if (y > maxHelmetY) {
        lastPointRef.current = null;
        return;
      }

      const baseRadius = Math.max(26, w * brushRadiusFactor);
      const now = performance.now();
      lastInteractionRef.current = now;

      const prev = lastPointRef.current;
      if (prev) {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const dist = Math.hypot(dx, dy);
        const step = Math.max(8, baseRadius * 0.22);
        const steps = Math.min(28, Math.max(1, Math.ceil(dist / step)));

        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          const ix = prev.x + dx * t;
          const iy = prev.y + dy * t;
          if (iy <= maxHelmetY) {
            stampsRef.current.push({
              x: ix,
              y: iy,
              createdAt: now,
              baseRadius: baseRadius * (0.9 + Math.random() * 0.24),
              lobes: createOrganicLobes(baseRadius),
            });
          }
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

      // Cap stamp buffer for steady 60fps
      if (stampsRef.current.length > 260) {
        stampsRef.current.splice(0, stampsRef.current.length - 260);
      }

      lastPointRef.current = { x, y };
      needsDrawRef.current = true;
    },
    [reducedMotion]
  );

  const resetPointerChain = useCallback(() => {
    lastPointRef.current = null;
  }, []);

  // Sync backing canvas resolution cleanly on resize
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

    let idleTimer = 0;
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

      // Mobile subtle automatic idle reveal across the visor when visitor hasn't dragged recently
      if (
        isTouchDevice &&
        !reducedMotion &&
        now - lastInteractionRef.current > 3400 &&
        stampsRef.current.length === 0
      ) {
        idleTimer += 1;
        if (idleTimer % 4 === 0) {
          const phase = (now * 0.0022) % (Math.PI * 2);
          const sweepX = 0.5 + Math.sin(phase) * 0.13;
          const sweepY = 0.36 + Math.sin(phase * 2) * 0.035;
          addBrushSegment(sweepX, sweepY, 0.085);
          // Only burst a short sweep then rest
          if (phase > Math.PI * 1.45) {
            lastInteractionRef.current = now;
            resetPointerChain();
          }
        }
      }

      // Prune expired brush nodes (> trailDurationMs)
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

      // 1. Paint organic irregular brush trail onto offscreen maskCanvas
      maskCtx.clearRect(0, 0, w, h);

      if (alive.length > 0) {
        maskCtx.save();
        // Clip strictly above the suit collar so red racing suit stays unchanged
        maskCtx.beginPath();
        maskCtx.rect(0, 0, w, h * 0.61);
        maskCtx.clip();

        for (let i = 0; i < alive.length; i++) {
          const stamp = alive[i];
          const progress = (now - stamp.createdAt) / trailDurationMs;
          // Hold near full size briefly, then shrink organically to 0 at 1100ms
          const shrinkCurve =
            progress < 0.24
              ? 1
              : Math.max(0, 1 - Math.pow((progress - 0.24) / 0.76, 1.55));
          const alphaCurve =
            progress < 0.35
              ? 1
              : Math.max(0, 1 - Math.pow((progress - 0.35) / 0.65, 1.35));

          if (shrinkCurve <= 0.02 || alphaCurve <= 0.02) continue;

          // Core irregular ellipse + overlapping torn lobes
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

            const grad = maskCtx.createRadialGradient(0, 0, rx * 0.22, 0, 0, rx);
            grad.addColorStop(0, `rgba(0,0,0,${(0.95 * alphaCurve).toFixed(3)})`);
            grad.addColorStop(0.68, `rgba(0,0,0,${(0.75 * alphaCurve).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(0,0,0,0)');

            maskCtx.fillStyle = grad;
            maskCtx.beginPath();
            maskCtx.arc(0, 0, rx, 0, Math.PI * 2);
            maskCtx.fill();
            maskCtx.restore();

            // Torn edge satellite flecks along irregular perimeter
            if (j % 2 === 0 && shrinkCurve > 0.25) {
              const jx = stamp.x + Math.cos(lobe.jaggedAngle) * lobe.jaggedDist * shrinkCurve;
              const jy = stamp.y + Math.sin(lobe.jaggedAngle) * lobe.jaggedDist * shrinkCurve;
              const jr = Math.max(2, stamp.baseRadius * 0.24 * shrinkCurve);

              const jGrad = maskCtx.createRadialGradient(jx, jy, 0, jx, jy, jr);
              jGrad.addColorStop(0, `rgba(0,0,0,${(0.8 * alphaCurve).toFixed(3)})`);
              jGrad.addColorStop(1, 'rgba(0,0,0,0)');
              maskCtx.fillStyle = jGrad;
              maskCtx.beginPath();
              maskCtx.arc(jx, jy, jr, 0, Math.PI * 2);
              maskCtx.fill();
            }
          }
        }

        maskCtx.restore();
      }

      // 2. Composite helmet overlay minus the organic brush trail on offscreen helmetWorkCanvas
      workCtx.clearRect(0, 0, w, h);
      workCtx.globalCompositeOperation = 'source-over';
      workCtx.drawImage(helmetImg, 0, 0, w, h);

      if (alive.length > 0) {
        workCtx.globalCompositeOperation = 'destination-out';
        workCtx.drawImage(maskCanvas, 0, 0, w, h);
        workCtx.globalCompositeOperation = 'source-over';
      }

      // 3. Draw Base Face Portrait + Masked Helmet Overlay onto visible canvas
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
