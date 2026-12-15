import React, { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../../../data/profile';
import { useHelmetReveal } from '../../../hooks/useHelmetReveal';
import { useParallax } from '../../../hooks/useParallax';
import { useMotionTelemetry } from '../../../context/MotionContext';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { MagneticButton } from '../../common/MagneticButton';
import { assetUrl } from '../../../utils/assetUrl';

export const HeroSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const { subscribe } = useMotionTelemetry();
  const redGlowRef = useRef<HTMLDivElement | null>(null);

  const {
    canvasRef,
    imagesReady,
    isRevealing,
    addBrushSegment,
    resetPointerChain,
  } = useHelmetReveal({
    faceSrc: assetUrl('images/driver-face.png'),
    helmetSrc: assetUrl('images/driver-helmet.png'),
    trailDurationMs: 1100,
    reducedMotion,
  });

  const marqueeParallaxRef = useParallax<HTMLDivElement>({
    depthX: -28,
    depthY: -14,
    velocityScale: 0.08,
  });
  const circuitParallaxRef = useParallax<SVGSVGElement>({
    depthX: 20,
    depthY: 16,
  });
  const annotationsParallaxRef = useParallax<HTMLDivElement>({
    depthX: -14,
    depthY: 10,
  });
  const portraitParallaxRef = useParallax<HTMLDivElement>({
    depthX: 12,
    depthY: 7,
  });

  // Shift subtle racing-red illumination smoothly with pointer telemetry
  useEffect(() => {
    if (reducedMotion) return;
    return subscribe((t) => {
      const glow = redGlowRef.current;
      if (!glow || t.isTouch) return;
      const gx = t.nx * 46;
      const gy = t.ny * 32;
      glow.style.transform = `translate3d(calc(-50% + ${gx.toFixed(1)}px), calc(-50% + ${gy.toFixed(1)}px), 0)`;
    });
  }, [subscribe, reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    addBrushSegment(nx, ny);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    addBrushSegment(nx, ny, 0.125);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = (touch.clientX - rect.left) / rect.width;
    const ny = (touch.clientY - rect.top) / rect.height;
    addBrushSegment(nx, ny, 0.13);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#151515] pt-16 text-[#F0E9DF]"
    >
      {/* Layered Dark Charcoal & Deep Burgundy Motorsport Environment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 75% 70% at 52% 48%, rgba(118, 16, 32, 0.42) 0%, rgba(64, 13, 24, 0.48) 38%, rgba(21, 21, 21, 0.96) 82%)',
        }}
      />

      {/* Very Subtle Carbon-Fibre Texture + Thin Technical Grid */}
      <div
        aria-hidden="true"
        className="bg-carbon-weave pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="bg-telemetry-grid-dark pointer-events-none absolute inset-0 opacity-75"
      />

      {/* Pointer-Reactive Racing-Red Illumination Behind Character */}
      <div
        ref={redGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-[110px] will-change-transform md:h-[680px] md:w-[680px]"
        style={{
          background:
            'radial-gradient(circle, rgba(200,16,46,0.52) 0%, rgba(118,16,32,0.28) 45%, transparent 75%)',
        }}
      />

      {/* Cursor-Reactive Abstract Circuit Outlines & Speed-Line Graphics */}
      <svg
        ref={circuitParallaxRef}
        aria-hidden="true"
        viewBox="0 0 1440 820"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55 will-change-transform"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-40 620 C 210 600, 340 420, 560 440 C 780 460, 860 190, 1140 180 C 1320 174, 1420 260, 1510 220"
          stroke="#F0E9DF"
          strokeOpacity="0.1"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <path
          d="M-60 220 C 180 260, 290 120, 540 160 C 740 192, 920 560, 1220 530 C 1360 515, 1430 430, 1500 450"
          stroke="#C8102E"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
        {/* Subtle horizontal speed-line accents */}
        <line x1="60" y1="138" x2="290" y2="138" stroke="#FFD43B" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="1140" y1="685" x2="1390" y2="685" stroke="#C8102E" strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="560" cy="440" r="4.5" fill="#C8102E" fillOpacity="0.7" />
        <circle cx="1140" cy="180" r="4.5" fill="#FFD43B" fillOpacity="0.8" />
      </svg>

      {/* Dual Counter-Scrolling Oversized Editorial Marquee Behind Driver */}
      <div
        ref={marqueeParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[20%] z-[2] flex select-none flex-col gap-2 overflow-hidden will-change-transform md:top-[15%]"
      >
        {/* Row 1 */}
        <div className="flex w-max animate-marquee-left whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              <span className="font-display text-[17vw] leading-[0.84] tracking-tight text-[#F0E9DF]/[0.055] md:text-[13vw]">
                BUILDING <span className="text-[#C8102E]/35">•</span> CREATING{' '}
                <span className="text-[#C8102E]/35">•</span> ENGINEERING{' '}
                <span className="text-[#C8102E]/35">•</span> INNOVATING{' '}
                <span className="text-[#C8102E]/35">•</span>&nbsp;
              </span>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex w-max animate-marquee-right whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              <span className="font-display text-[15vw] leading-[0.84] tracking-tight text-[#89827D]/[0.09] md:text-[11vw]">
                CODE THE FUTURE <span className="text-[#FFD43B]/25">•</span> THINK BEYOND
                LIMITS <span className="text-[#FFD43B]/25">•</span> DATA MEETS
                INTELLIGENCE <span className="text-[#FFD43B]/25">•</span>&nbsp;
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Editorial Telemetry Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#C8102E] animate-telemetry-pulse" />
          <span className="font-mono-telemetry text-[11px] font-medium uppercase tracking-[0.18em] text-[#89827D]">
            GRID SLOT // {PROFILE.racingNumber} — {PROFILE.location.toUpperCase()}
          </span>
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <span className="font-mono-telemetry border border-white/15 bg-[#151515]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F0E9DF]">
            {PROFILE.positioning}
          </span>
        </div>
      </div>

      {/* Main Poster Grid: Left Typography + Dominant Central Driver + Right Compact Spec Panel */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-end gap-4 px-4 pt-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-2 lg:px-8 lg:pt-0">
        {/* Left Column: Oversized Introductory Typography */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, x: -24 }}
          animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 z-20 flex flex-col justify-center pb-6 lg:order-1 lg:col-span-4 lg:pb-10"
        >
          <div className="mb-3 inline-flex w-fit items-center gap-2 border-l-4 border-[#C8102E] pl-3">
            <span className="font-mono-telemetry text-xs font-semibold uppercase tracking-[0.22em] text-[#FFD43B]">
              {PROFILE.name.toUpperCase()}
            </span>
          </div>

          <h1 className="font-display text-5xl uppercase leading-[0.88] tracking-tight text-[#F0E9DF] sm:text-6xl xl:text-7xl">
            {PROFILE.headlineLine1}
            <span className="block text-[#C8102E]">{PROFILE.headlineLine2}</span>
          </h1>

          <p className="font-mono-telemetry mt-4 text-xs font-medium uppercase tracking-[0.14em] text-[#89827D]">
            {PROFILE.supportingDomains}
          </p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F0E9DF]/85 sm:text-base">
            {PROFILE.heroIntro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <MagneticButton
              variant="primary"
              onClick={() => scrollToSection('projects')}
              cursorLabel="GARAGE"
            >
              EXPLORE MY WORK
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              variant="yellow"
              onClick={() => scrollToSection('contact')}
              cursorLabel="CONNECT"
            >
              LET&apos;S CONNECT
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>
          </div>
        </motion.div>

        {/* Center Column: Dominant Waist-Up Driver Portrait (+25% Scale, Extends to Bottom Edge) */}
        <div className="order-1 relative flex items-end justify-center self-end lg:order-2 lg:col-span-5">
          <div
            ref={portraitParallaxRef}
            className="relative -mb-6 w-full max-w-[440px] sm:-mb-8 sm:max-w-[530px] lg:-mb-12 lg:max-w-[610px] xl:max-w-[650px] will-change-transform"
          >
            {/* Cursor-reactive controlled yellow annotations layer */}
            <div ref={annotationsParallaxRef} className="pointer-events-none absolute inset-0 z-20 will-change-transform">
              {/* Hand-drawn Yellow Directional Arrows */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 90"
                fill="none"
                className="absolute left-2 top-[24%] hidden w-20 sm:block"
              >
                <path
                  d="M12 16 C 34 14, 58 26, 84 44"
                  stroke="#FFD43B"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M72 47 L88 46 L82 31"
                  stroke="#FFD43B"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 18 C 36 16, 60 28, 86 46"
                  stroke="#F0E9DF"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
              </svg>

              <svg
                aria-hidden="true"
                viewBox="0 0 110 80"
                fill="none"
                className="absolute right-2 top-[21%] hidden w-16 sm:block"
              >
                <path
                  d="M95 14 C 72 18, 48 30, 24 46"
                  stroke="#FFD43B"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M36 48 L20 48 L26 33"
                  stroke="#FFD43B"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Technical Callout Badge */}
              <div className="absolute right-2 top-[11%] hidden border border-white/15 bg-[#151515]/88 px-2.5 py-1.5 backdrop-blur-sm sm:block">
                <div className="font-mono-telemetry text-[9px] font-semibold uppercase tracking-[0.16em] text-[#89827D]">
                  SUIT &amp; VISOR SCAN
                </div>
                <div className="font-mono-telemetry flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F0E9DF]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isRevealing ? 'bg-[#C8102E]' : 'bg-[#FFD43B]'
                    }`}
                  />
                  {isRevealing ? 'IDENTITY REVEALED' : 'HELMET SEALED'}
                </div>
              </div>
            </div>

            {/* Fine Racing Number 27 Backdrop Watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 bottom-[28%] z-0 select-none font-display text-8xl leading-none text-[#F0E9DF]/[0.06] sm:text-[9rem]"
            >
              27
            </div>

            {/* Full-Body Interactive Canvas Container (Strict 3:4 Aspect, Object-Contain) */}
            <div
              data-cursor="helmet"
              className="relative z-10 aspect-[3/4] w-full select-none"
            >
              {(!imagesReady || reducedMotion) && (
                <img
                  src={assetUrl('images/driver-helmet.png')}
                  alt="Yash Kanire in yellow racing helmet and crimson racing suit"
                  className="h-full w-full object-contain"
                />
              )}

              <canvas
                ref={canvasRef}
                aria-label="Interactive portrait of Yash Kanire in yellow F1 helmet and crimson racing suit. Move pointer or drag finger anywhere across the character to reveal the unhelmeted portrait underneath."
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerLeave={resetPointerChain}
                onTouchMove={handleTouchMove}
                onTouchEnd={resetPointerChain}
                className={`h-full w-full touch-pan-y transition-opacity duration-300 ${
                  imagesReady && !reducedMotion
                    ? 'opacity-100'
                    : 'pointer-events-none opacity-0'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Compact Driver Information Panel */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, x: 24 }}
          animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="order-3 z-20 hidden flex-col items-end justify-center gap-5 pb-10 text-right lg:col-span-3 lg:flex"
        >
          <div className="w-full max-w-[250px] border border-white/15 bg-[#151515]/85 p-4 backdrop-blur-sm">
            <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
                SPEC // PADDOCK-ID
              </span>
              <span className="font-mono-telemetry text-[10px] font-bold text-[#FFD43B]">
                #{PROFILE.racingNumber}
              </span>
            </div>
            <dl className="space-y-2.5 text-left">
              <div>
                <dt className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#89827D]">
                  DISCIPLINE
                </dt>
                <dd className="font-grotesk text-xs font-semibold text-[#F0E9DF]">
                  B.Tech CSE Undergraduate
                </dd>
              </div>
              <div>
                <dt className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#89827D]">
                  CORE SYSTEMS
                </dt>
                <dd className="font-grotesk text-xs font-semibold text-[#F0E9DF]">
                  Full-Stack • Python • ML • BI
                </dd>
              </div>
              <div>
                <dt className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#89827D]">
                  BASE CIRCUIT
                </dt>
                <dd className="font-grotesk text-xs font-semibold text-[#F0E9DF]">
                  Kolhapur, Maharashtra, IN
                </dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('about')}
            data-cursor="nav"
            className="group inline-flex items-center gap-2 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F0E9DF] transition-colors hover:text-[#FFD43B]"
          >
            ENTER THE GRID
            <span className="inline-block h-[1px] w-8 bg-current transition-all group-hover:w-12" />
          </button>
        </motion.div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div className="relative z-20 border-t border-white/12 bg-[#151515]/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2.5 w-2.5 border border-[#151515] bg-[#FFD43B]" />
            <span className="font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F0E9DF]">
              MOVE ACROSS THE DRIVER TO REVEAL
            </span>
          </div>
          <div className="font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.16em] text-[#89827D]">
            YASH KANIRE / PORTFOLIO 2026
          </div>
        </div>
      </div>
    </section>
  );
};
