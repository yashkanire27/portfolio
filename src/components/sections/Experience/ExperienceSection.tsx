import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Navigation, X, Calendar, Building2 } from 'lucide-react';
import { PIT_STOP_EXPERIENCES, type PitStopExperience } from '../../../data/experience';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SectionHeader } from '../../common/SectionHeader';

interface TrackSample {
  s: number;
  x: number;
  y: number;
  angle: number;
}

/**
 * Open-ended Formula 1 career circuit (flows left-to-right without a finish line).
 * Begins at GRID ENTRY // 2025 (95, 455), passes all four milestones, and ends at (935, 225)
 * where a dashed continuation extends off the edge toward NEXT CHAPTER ->.
 */
const OPEN_CIRCUIT_PATH_D =
  'M 95 455 L 435 455 C 535 455, 575 390, 520 345 C 460 295, 315 345, 235 280 C 155 215, 195 110, 325 100 C 445 92, 540 165, 640 130 C 745 92, 815 70, 905 95 C 975 115, 965 215, 865 225 L 935 225';

const NEXT_CHAPTER_EXTENSION_D = 'M 935 225 L 1095 225';

function interpolateAngleDeg(a: number, b: number, t: number): number {
  const diff = ((b - a + 540) % 360) - 180;
  return a + diff * t;
}

interface PitStopMarkerProps {
  stop: PitStopExperience;
  index: number;
  coord: { x: number; y: number };
  isActive: boolean;
  isVisited: boolean;
  onActivate: (stop: PitStopExperience) => void;
}

/**
 * Reusable data-driven Pit-Stop node so future career milestones can be appended
 * directly to `PIT_STOP_EXPERIENCES` in `src/data/experience.ts`.
 */
const PitStopMarker: React.FC<PitStopMarkerProps> = ({
  stop,
  index,
  coord,
  isActive,
  isVisited,
  onActivate,
}) => (
  <g
    transform={`translate(${coord.x}, ${coord.y})`}
    onClick={(e) => {
      e.stopPropagation();
      onActivate(stop);
    }}
    className="cursor-pointer"
    role="button"
    tabIndex={0}
    aria-label={`${stop.stopCode}: ${stop.role}`}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onActivate(stop);
      }
    }}
  >
    {isActive && (
      <circle
        r="30"
        fill="none"
        stroke="#C8102E"
        strokeWidth="2.5"
        opacity="0.88"
      />
    )}

    <circle
      r="22"
      fill={isActive ? 'rgba(200,16,46,0.32)' : 'rgba(255,212,59,0.14)'}
      stroke={isActive ? '#C8102E' : isVisited ? '#FFD43B' : '#FFFFFF'}
      strokeWidth="2"
    />

    <circle
      r="11"
      fill={isActive ? '#C8102E' : '#151515'}
      stroke="#FFD43B"
      strokeWidth="1.8"
    />
    <text
      textAnchor="middle"
      dy="4"
      fill="#FFFFFF"
      fontFamily="IBM Plex Mono, monospace"
      fontSize="10"
      fontWeight="700"
    >
      0{index + 1}
    </text>

    <g transform="translate(0, -34)">
      <rect
        x="-58"
        y="-13"
        width="116"
        height="20"
        rx="2"
        fill={isActive ? '#C8102E' : '#151515'}
        stroke={isActive ? '#FFD43B' : 'rgba(255,255,255,0.28)'}
        strokeWidth="1"
      />
      <text
        textAnchor="middle"
        dy="1"
        fill="#FFFFFF"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="9"
        fontWeight="600"
        letterSpacing="1"
      >
        {stop.stopCode}
      </text>
    </g>
  </g>
);

export const ExperienceSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const carGroupRef = useRef<SVGGElement | null>(null);
  const samplesRef = useRef<TrackSample[]>([]);
  const totalLenRef = useRef<number>(1);

  const currentSRef = useRef<number>(0);
  const targetSRef = useRef<number>(0);
  const carAngleRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const lastAutoTriggeredRef = useRef<string | null>(null);

  const [stopCoords, setStopCoords] = useState<Record<string, { x: number; y: number }>>({});
  const [activeStop, setActiveStop] = useState<PitStopExperience | null>(null);
  const [visitedIds, setVisitedIds] = useState<Set<string>>(() => new Set());

  // Sample open-ended SVG path geometry on mount
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    totalLenRef.current = total;

    const count = 420;
    const samples: TrackSample[] = [];
    for (let i = 0; i < count; i++) {
      const s = (i / (count - 1)) * total;
      const pt = path.getPointAtLength(s);
      const prevPt = path.getPointAtLength(Math.max(0, s - 3));
      const nextPt = path.getPointAtLength(Math.min(total, s + 3));
      const angle = Math.atan2(nextPt.y - prevPt.y, nextPt.x - prevPt.x) * (180 / Math.PI);
      samples.push({ s, x: pt.x, y: pt.y, angle });
    }
    samplesRef.current = samples;

    const coords: Record<string, { x: number; y: number }> = {};
    PIT_STOP_EXPERIENCES.forEach((stop) => {
      const pt = path.getPointAtLength(stop.trackProgress * total);
      coords[stop.id] = { x: pt.x, y: pt.y };
    });
    setStopCoords(coords);

    const startSample = samples[0];
    if (startSample && carGroupRef.current) {
      carAngleRef.current = startSample.angle;
      carGroupRef.current.setAttribute(
        'transform',
        `translate(${startSample.x.toFixed(2)}, ${startSample.y.toFixed(2)}) rotate(${startSample.angle.toFixed(2)})`
      );
    }
  }, []);

  const activatePitStop = useCallback((stop: PitStopExperience, snapTrack = false) => {
    setActiveStop(stop);
    setVisitedIds((prev) => {
      const next = new Set(prev);
      next.add(stop.id);
      return next;
    });
    if (snapTrack && totalLenRef.current > 1) {
      targetSRef.current = stop.trackProgress * totalLenRef.current;
    }
  }, []);

  // Continuous RAF loop driving the car smoothly along the open-ended route
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const samples = samplesRef.current;
      const total = totalLenRef.current;
      const carEl = carGroupRef.current;

      if (samples.length > 0 && total > 1 && carEl) {
        const delta = targetSRef.current - currentSRef.current;
        const alpha = reducedMotion ? 1 : 1 - Math.exp(-9.5 * dt);
        currentSRef.current = Math.max(0, Math.min(total, currentSRef.current + delta * alpha));

        const normPos = currentSRef.current / total;
        const idxFloat = normPos * (samples.length - 1);
        const idx0 = Math.min(samples.length - 1, Math.floor(idxFloat));
        const idx1 = Math.min(samples.length - 1, idx0 + 1);
        const frac = idxFloat - Math.floor(idxFloat);

        const p0 = samples[idx0];
        const p1 = samples[idx1];
        const x = p0.x + (p1.x - p0.x) * frac;
        const y = p0.y + (p1.y - p0.y) * frac;
        const targetAngle = interpolateAngleDeg(p0.angle, p1.angle, frac);
        carAngleRef.current = interpolateAngleDeg(
          carAngleRef.current,
          targetAngle,
          reducedMotion ? 1 : 1 - Math.exp(-16 * dt)
        );

        carEl.setAttribute(
          'transform',
          `translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${carAngleRef.current.toFixed(2)})`
        );

        // Detect pit-stop zone entry
        let matchedStop: PitStopExperience | null = null;
        for (const stop of PIT_STOP_EXPERIENCES) {
          const stopDist = Math.abs(currentSRef.current - stop.trackProgress * total);
          if (stopDist < total * 0.038) {
            matchedStop = stop;
            break;
          }
        }

        if (matchedStop && lastAutoTriggeredRef.current !== matchedStop.id) {
          lastAutoTriggeredRef.current = matchedStop.id;
          activatePitStop(matchedStop, false);
        } else if (!matchedStop) {
          lastAutoTriggeredRef.current = null;
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activatePitStop, reducedMotion]);

  const guideCarToClientPoint = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    const samples = samplesRef.current;
    const total = totalLenRef.current;
    if (!svg || samples.length === 0 || total <= 1) return;

    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const svgX = ((clientX - rect.left) / rect.width) * 1100;
    const svgY = ((clientY - rect.top) / rect.height) * 560;

    let bestS = targetSRef.current;
    let bestScore = Infinity;

    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      const dx = s.x - svgX;
      const dy = s.y - svgY;
      const distSq = dx * dx + dy * dy;
      const arcPenalty = Math.abs(s.s - currentSRef.current) * 0.14;
      const score = distSq + arcPenalty * arcPenalty;

      if (score < bestScore) {
        bestScore = score;
        bestS = s.s;
      }
    }

    targetSRef.current = bestS;
  }, []);

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === 'touch' && !isDraggingRef.current) return;
    guideCarToClientPoint(e.clientX, e.clientY);
  };

  const handleSvgPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    isDraggingRef.current = true;
    guideCarToClientPoint(e.clientX, e.clientY);
  };

  const handleSvgPointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent<SVGSVGElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    guideCarToClientPoint(touch.clientX, touch.clientY);
  };

  // Position floating popup cleanly away from the active pit-stop node
  const popupAlignmentClass = useMemo(() => {
    if (!activeStop) return '';
    if (activeStop.trackProgress < 0.3) return 'lg:right-6 lg:bottom-6';
    if (activeStop.trackProgress < 0.55) return 'lg:right-6 lg:bottom-6';
    if (activeStop.trackProgress < 0.78) return 'lg:left-6 lg:bottom-6';
    return 'lg:left-6 lg:bottom-6';
  }, [activeStop]);

  return (
    <section
      id="experience"
      className="bg-carbon-weave relative overflow-hidden border-y border-white/10 py-20 text-white md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#400D18]/45 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="03 / RACE EXPERIENCE"
          heading="THE JOURNEY SO FAR."
          subheading="Every lap has a story. Every pit stop builds experience."
          theme="dark"
          rightMeta={`MILESTONES EXPLORED // ${visitedIds.size} OF ${String(PIT_STOP_EXPERIENCES.length).padStart(2, '0')}`}
        />

        {/* Instruction & Interactive Pit-Selector Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border border-white/12 bg-[#151515]/95 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <Navigation className="h-4 w-4 shrink-0 text-[#FFD43B]" />
            <span className="font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F0E9DF]">
              MOVE THE DRIVER AROUND THE CIRCUIT TO DISCOVER THE JOURNEY.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PIT_STOP_EXPERIENCES.map((stop) => {
              const isSelected = activeStop?.id === stop.id;
              const isVisited = visitedIds.has(stop.id);
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => activatePitStop(stop, true)}
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isSelected
                      ? 'border-[#C8102E] bg-[#C8102E] text-white'
                      : isVisited
                      ? 'border-[#FFD43B]/60 bg-[#FFD43B]/10 text-[#FFD43B]'
                      : 'border-white/15 bg-[#1C1C1C] text-[#A8A29E] hover:border-white/40 hover:text-white'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isSelected
                        ? 'bg-white'
                        : isVisited
                        ? 'bg-[#FFD43B]'
                        : 'bg-[#77716B]'
                    }`}
                  />
                  {stop.stopCode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Open-Ended Career Circuit Stage */}
        <div className="relative border border-white/15 bg-[#131313] shadow-2xl">
          {/* Circuit Telemetry Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#191919] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Compass className="h-3.5 w-3.5 text-[#C8102E]" />
              <span className="font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFD43B]">
                OPEN-ENDED CAREER ROUTE // ONGOING JOURNEY
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono-telemetry text-[10px] uppercase tracking-[0.16em] text-[#F0E9DF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E] animate-telemetry-pulse" />
              CAREER STATUS: IN MOTION
            </div>
          </div>

          <div
            data-cursor="telemetry"
            data-cursor-label="DRIVE"
            className="relative overflow-hidden p-2 sm:p-4"
          >
            <svg
              ref={svgRef}
              viewBox="0 0 1100 560"
              onPointerMove={handleSvgPointerMove}
              onPointerDown={handleSvgPointerDown}
              onPointerUp={handleSvgPointerUp}
              onPointerLeave={handleSvgPointerUp}
              onTouchMove={handleTouchMove}
              className="h-auto w-full select-none touch-pan-y"
              role="img"
              aria-label="Interactive top-view Formula 1 open-ended career route with four milestone pit stops continuing into the next chapter"
            >
              <defs>
                <pattern
                  id="circuit-grid"
                  width="44"
                  height="44"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 44 0 L 0 0 0 44"
                    fill="none"
                    stroke="rgba(255,255,255,0.04)"
                    strokeWidth="1"
                  />
                </pattern>
                <radialGradient id="track-ambient" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#400D18" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#131313" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="horizon-fade" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#FFD43B" stopOpacity="0.15" />
                </linearGradient>
              </defs>

              {/* Paddock Surface + Grid */}
              <rect width="1100" height="560" fill="#131313" />
              <rect width="1100" height="560" fill="url(#circuit-grid)" />
              <rect width="1100" height="560" fill="url(#track-ambient)" />

              {/* Subtle Sector Annotations */}
              <text
                x="62"
                y="58"
                fill="rgba(255,255,255,0.16)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="11"
                letterSpacing="3"
              >
                GRID ENTRY → EXPERIENCE → DEVELOPMENT → NEXT CHAPTER
              </text>

              {/* Outer Red & White Racing Kerbs */}
              <path
                d={OPEN_CIRCUIT_PATH_D}
                fill="none"
                stroke="#C8102E"
                strokeWidth="52"
                strokeLinejoin="round"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d={OPEN_CIRCUIT_PATH_D}
                fill="none"
                stroke="#F0E9DF"
                strokeWidth="52"
                strokeDasharray="14 14"
                strokeLinejoin="round"
              />

              {/* White Track Boundaries */}
              <path
                d={OPEN_CIRCUIT_PATH_D}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="44"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {/* Asphalt Track Surface */}
              <path
                ref={pathRef}
                d={OPEN_CIRCUIT_PATH_D}
                fill="none"
                stroke="#232326"
                strokeWidth="38"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {/* Subtle Racing Line Guide */}
              <path
                d={OPEN_CIRCUIT_PATH_D}
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1.5"
                strokeDasharray="10 14"
              />

              {/* Open-Ended Dashed Track Continuation Toward Right Edge */}
              <path
                d={NEXT_CHAPTER_EXTENSION_D}
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="38"
                strokeDasharray="16 14"
              />
              <path
                d={NEXT_CHAPTER_EXTENSION_D}
                fill="none"
                stroke="#FFD43B"
                strokeWidth="2.5"
                strokeDasharray="10 10"
              />
              {/* Directional Continuation Arrow + NEXT CHAPTER Annotation */}
              <polygon points="1072,216 1094,225 1072,234" fill="#FFD43B" />
              <g transform="translate(950, 266)">
                <rect
                  x="0"
                  y="0"
                  width="132"
                  height="24"
                  rx="2"
                  fill="#151515"
                  stroke="#FFD43B"
                  strokeOpacity="0.65"
                />
                <text
                  x="66"
                  y="15"
                  textAnchor="middle"
                  fill="#FFD43B"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="1.4"
                >
                  NEXT CHAPTER →
                </text>
              </g>

              {/* Starting Launch Slot: GRID ENTRY // 2025 (No checkered finish line) */}
              <g transform="translate(88, 434)">
                <rect
                  x="0"
                  y="0"
                  width="14"
                  height="42"
                  fill="none"
                  stroke="#FFD43B"
                  strokeWidth="2"
                />
                <line x1="0" y1="21" x2="14" y2="21" stroke="#C8102E" strokeWidth="2.5" />
                <text
                  x="-12"
                  y="62"
                  fill="#FFD43B"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="1.8"
                >
                  GRID ENTRY // 2025
                </text>
              </g>

              {/* Directional Racing Arrows Along Route */}
              <g fill="#FFD43B" opacity="0.82">
                <polygon points="340,450 356,455 340,460" />
                <polygon points="220,174 232,163 230,179" />
                <polygon points="735,96 751,92 741,105" />
                <polygon points="905,220 921,225 905,230" />
              </g>

              {/* Four Interactive Pit-Stop Zones */}
              {PIT_STOP_EXPERIENCES.map((stop, idx) => {
                const coord = stopCoords[stop.id];
                if (!coord) return null;
                return (
                  <PitStopMarker
                    key={stop.id}
                    stop={stop}
                    index={idx}
                    coord={coord}
                    isActive={activeStop?.id === stop.id}
                    isVisited={visitedIds.has(stop.id)}
                    onActivate={(s) => activatePitStop(s, true)}
                  />
                );
              })}

              {/* Top-View Formula 1 Racing Car Marker */}
              <g ref={carGroupRef} className="pointer-events-none">
                <ellipse cx="0" cy="2" rx="19" ry="9" fill="rgba(0,0,0,0.45)" />
                <rect
                  x="-18"
                  y="-8"
                  width="4"
                  height="16"
                  rx="1"
                  fill="#111111"
                  stroke="#FFFFFF"
                  strokeWidth="0.6"
                />
                <rect x="-14" y="-10" width="6" height="4" rx="1" fill="#0B0B0B" />
                <rect x="-14" y="6" width="6" height="4" rx="1" fill="#0B0B0B" />
                <path
                  d="M -14 -5 L 8 -4 L 18 -1.5 L 18 1.5 L 8 4 L -14 5 Z"
                  fill="#C8102E"
                  stroke="#FFFFFF"
                  strokeWidth="0.7"
                />
                <circle cx="-2" cy="0" r="3" fill="#FFD43B" stroke="#111111" strokeWidth="0.7" />
                <rect x="7" y="-9.5" width="5.5" height="3.5" rx="1" fill="#0B0B0B" />
                <rect x="7" y="6" width="5.5" height="3.5" rx="1" fill="#0B0B0B" />
                <rect x="16" y="-8.5" width="3.5" height="17" rx="1" fill="#FFD43B" />
              </g>
            </svg>

            {/* Floating Pit-Wall Experience Popup */}
            <AnimatePresence>
              {activeStop && (
                <motion.aside
                  key={activeStop.id}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.97 }}
                  animate={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  aria-live="polite"
                  className={`relative mt-4 w-full border border-[#C8102E] bg-[#151515]/96 p-5 shadow-2xl backdrop-blur-md lg:absolute lg:z-30 lg:mt-0 lg:w-[410px] ${popupAlignmentClass}`}
                >
                  <div className="mb-3 flex items-center justify-between border-b border-white/12 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#C8102E] animate-telemetry-pulse" />
                      <span className="font-mono-telemetry text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFD43B]">
                        {activeStop.stopCode} // {activeStop.pitTitle}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveStop(null)}
                      aria-label="Close pit stop details"
                      className="inline-flex h-7 w-7 items-center justify-center border border-white/15 text-white/80 transition-colors hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="font-headline text-2xl tracking-wider text-white sm:text-3xl">
                    {activeStop.role}
                  </h3>

                  {(activeStop.organization || activeStop.period) && (
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#D6D3CD]">
                      {activeStop.organization && (
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Building2 className="h-3.5 w-3.5 text-[#C8102E]" />
                          {activeStop.organization}
                        </span>
                      )}
                      {activeStop.period && (
                        <span className="font-mono-telemetry inline-flex items-center gap-1.5 bg-[#222222] px-2 py-0.5 text-[10px] font-semibold text-[#FFD43B]">
                          <Calendar className="h-3 w-3" />
                          {activeStop.period}
                        </span>
                      )}
                    </div>
                  )}

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-3.5">
                    {activeStop.responsibilities.map((item, idx) => (
                      <motion.li
                        key={item}
                        initial={reducedMotion ? undefined : { opacity: 0, x: -10 }}
                        animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: idx * 0.055,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E5E0D8] sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C8102E]" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.aside>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Open-Ended Status Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#171717] px-4 py-2.5">
            <span className="font-mono-telemetry text-[10px] uppercase tracking-[0.16em] text-[#A8A29E]">
              {activeStop
                ? `ACTIVE MILESTONE: ${activeStop.stopCode} — ${activeStop.pitTitle}`
                : 'GRID ENTRY → EXPERIENCE → DEVELOPMENT → NEXT CHAPTER'}
            </span>
            <span className="font-mono-telemetry text-[10px] uppercase tracking-[0.16em] text-[#FFD43B]">
              ONGOING JOURNEY // MORE MILESTONES AHEAD
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
