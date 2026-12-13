import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../../../data/profile';
import { useHelmetReveal } from '../../../hooks/useHelmetReveal';
import { useParallax } from '../../../hooks/useParallax';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { MagneticButton } from '../../common/MagneticButton';

export const HeroSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const {
    canvasRef,
    imagesReady,
    isRevealing,
    addBrushSegment,
    resetPointerChain,
  } = useHelmetReveal({
    faceSrc: '/images/driver-face.png',
    helmetSrc: '/images/driver-helmet.png',
    trailDurationMs: 1100,
    reducedMotion,
  });

  const marqueeParallaxRef = useParallax<HTMLDivElement>({
    depthX: -24,
    depthY: -12,
    velocityScale: 0.08,
  });
  const circuitParallaxRef = useParallax<SVGSVGElement>({
    depthX: 16,
    depthY: 14,
  });
  const portraitParallaxRef = useParallax<HTMLDivElement>({
    depthX: 12,
    depthY: 8,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    addBrushSegment(nx, ny);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = (touch.clientX - rect.left) / rect.width;
    const ny = (touch.clientY - rect.top) / rect.height;
    addBrushSegment(nx, ny, 0.12);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="bg-editorial-grid relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F4F1EB] pt-16 text-[#171717]"
    >
      {/* Subtle Architectural Circuit Line Backdrop */}
      <svg
        ref={circuitParallaxRef}
        aria-hidden="true"
        viewBox="0 0 1440 820"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40 will-change-transform"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-40 620 C 210 600, 340 420, 560 440 C 780 460, 860 190, 1140 180 C 1320 174, 1420 260, 1510 220"
          stroke="#171717"
          strokeOpacity="0.12"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <path
          d="M-60 220 C 180 260, 290 120, 540 160 C 740 192, 920 560, 1220 530 C 1360 515, 1430 430, 1500 450"
          stroke="#C8102E"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
        <circle cx="560" cy="440" r="5" fill="#C8102E" fillOpacity="0.35" />
        <circle cx="1140" cy="180" r="5" fill="#FFD43B" />
      </svg>

      {/* Dual Counter-Scrolling Oversized Editorial Marquee Behind Driver */}
      <div
        ref={marqueeParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[20%] z-[2] flex select-none flex-col gap-2 overflow-hidden will-change-transform md:top-[16%]"
      >
        {/* Row 1 */}
        <div className="flex w-max animate-marquee-left whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              <span className="font-display text-[17vw] leading-[0.84] tracking-tight text-[#171717]/[0.075] md:text-[13vw]">
                BUILDING <span className="text-[#C8102E]/20">•</span> CREATING{' '}
                <span className="text-[#C8102E]/20">•</span> ENGINEERING{' '}
                <span className="text-[#C8102E]/20">•</span> INNOVATING{' '}
                <span className="text-[#C8102E]/20">•</span>&nbsp;
              </span>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex w-max animate-marquee-right whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              <span className="font-display text-[15vw] leading-[0.84] tracking-tight text-[#77716B]/[0.11] md:text-[11vw]">
                CODE THE FUTURE <span className="text-[#C8102E]/25">•</span> THINK BEYOND
                LIMITS <span className="text-[#C8102E]/25">•</span> DATA MEETS
                INTELLIGENCE <span className="text-[#C8102E]/25">•</span>&nbsp;
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Editorial Telemetry Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#C8102E] animate-telemetry-pulse" />
          <span className="font-mono-telemetry text-[11px] font-medium uppercase tracking-[0.18em] text-[#77716B]">
            GRID SLOT // {PROFILE.racingNumber} — {PROFILE.location.toUpperCase()}
          </span>
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <span className="font-mono-telemetry border border-[#171717]/15 bg-[#EAE5DC]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717]">
            {PROFILE.positioning}
          </span>
        </div>
      </div>

      {/* Main Poster Grid: Headline + Central Helmet Reveal + Editorial Intro */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-6 px-4 py-4 sm:px-6 lg:grid-cols-12 lg:gap-4 lg:px-8 lg:py-0">
        {/* Left Column: Primary Display Headline */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, x: -24 }}
          animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-4"
        >
          <div className="mb-3 inline-flex w-fit items-center gap-2 border-l-4 border-[#C8102E] pl-3">
            <span className="font-mono-telemetry text-xs font-semibold uppercase tracking-[0.22em] text-[#C8102E]">
              {PROFILE.name.toUpperCase()}
            </span>
          </div>

          <h1 className="font-display text-5xl uppercase leading-[0.88] tracking-tight text-[#171717] sm:text-6xl xl:text-7xl">
            {PROFILE.headlineLine1}
            <span className="block text-[#C8102E]">{PROFILE.headlineLine2}</span>
          </h1>

          <p className="font-mono-telemetry mt-4 text-xs font-medium uppercase tracking-[0.14em] text-[#77716B]">
            {PROFILE.supportingDomains}
          </p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#171717]/85 sm:text-base">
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
              variant="outline"
              onClick={() => scrollToSection('contact')}
              cursorLabel="CONNECT"
            >
              LET&apos;S CONNECT
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>
          </div>
        </motion.div>

        {/* Center Column: Signature Isolated Driver + Helmet-to-Face Organic Canvas */}
        <div className="order-1 relative flex items-end justify-center lg:order-2 lg:col-span-5 lg:self-end">
          <div
            ref={portraitParallaxRef}
            className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[490px] will-change-transform"
          >
            {/* Hand-drawn Crown Above Helmet */}
            <svg
              aria-hidden="true"
              viewBox="0 0 110 64"
              fill="none"
              className="pointer-events-none absolute left-1/2 top-[1%] z-20 w-16 -translate-x-1/2 -rotate-6 sm:w-20"
            >
              <path
                d="M16 50 L12 20 L34 35 L54 10 L74 35 L96 20 L92 50 Z"
                fill="#FFD43B"
                stroke="#171717"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M18 56 H90"
                stroke="#C8102E"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Hand-drawn Yellow Arrows & Technical Annotations */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 90"
              fill="none"
              className="pointer-events-none absolute -left-2 top-[28%] z-20 hidden w-20 sm:block"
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
                stroke="#171717"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 110 80"
              fill="none"
              className="pointer-events-none absolute -right-1 top-[24%] z-20 hidden w-16 sm:block"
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

            {/* Technical Corner Callout Badge */}
            <div className="pointer-events-none absolute right-2 top-[13%] z-20 hidden border border-[#171717]/20 bg-[#F4F1EB]/90 px-2.5 py-1 backdrop-blur-xs sm:block">
              <div className="font-mono-telemetry text-[9px] font-semibold uppercase tracking-[0.16em] text-[#77716B]">
                VISOR TELEMETRY
              </div>
              <div className="font-mono-telemetry flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#171717]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isRevealing ? 'bg-[#C8102E]' : 'bg-[#FFD43B]'
                  }`}
                />
                {isRevealing ? 'IDENTITY REVEALED' : 'HELMET SEALED'}
              </div>
            </div>

            {/* Fine Racing Number 27 Watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-4 bottom-[22%] z-0 select-none font-display text-8xl leading-none text-[#171717]/[0.07] sm:text-9xl"
            >
              27
            </div>

            {/* Interactive Helmet-to-Face Canvas Container (Exact 3:4 Aspect) */}
            <div
              data-cursor="helmet"
              className="relative z-10 aspect-[3/4] w-full select-none"
            >
              {/* Fallback static image before canvas paints or when reduced motion is preferred */}
              {(!imagesReady || reducedMotion) && (
                <img
                  src="/images/driver-helmet.png"
                  alt="Yash Kanire in yellow racing helmet and crimson racing suit"
                  className="h-full w-full object-contain"
                />
              )}

              <canvas
                ref={canvasRef}
                aria-label="Interactive portrait of Yash Kanire wearing a yellow racing helmet. Move pointer or drag finger over the helmet to reveal Yash's face underneath."
                onPointerMove={handlePointerMove}
                onPointerLeave={resetPointerChain}
                onTouchMove={handleTouchMove}
                onTouchEnd={resetPointerChain}
                className={`h-full w-full touch-pan-y transition-opacity duration-300 ${
                  imagesReady && !reducedMotion ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Paddock Spec Readout */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, x: 24 }}
          animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="order-3 hidden flex-col items-end justify-center gap-5 text-right lg:col-span-3 lg:flex"
        >
          <div className="w-full max-w-[240px] border border-[#171717]/15 bg-[#EAE5DC]/75 p-4 backdrop-blur-xs">
            <div className="mb-2 flex items-center justify-between border-b border-[#171717]/10 pb-2">
              <span className="font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
                SPEC // PADDOCK-ID
              </span>
              <span className="font-mono-telemetry text-[10px] font-bold text-[#171717]">
                #27
              </span>
            </div>
            <dl className="space-y-2.5 text-left">
              <div>
                <dt className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#77716B]">
                  DISCIPLINE
                </dt>
                <dd className="font-grotesk text-xs font-semibold text-[#171717]">
                  B.Tech CSE Undergraduate
                </dd>
              </div>
              <div>
                <dt className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#77716B]">
                  CORE SYSTEMS
                </dt>
                <dd className="font-grotesk text-xs font-semibold text-[#171717]">
                  Full-Stack • Python • ML • BI
                </dd>
              </div>
              <div>
                <dt className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#77716B]">
                  BASE CIRCUIT
                </dt>
                <dd className="font-grotesk text-xs font-semibold text-[#171717]">
                  Kolhapur, Maharashtra, IN
                </dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('about')}
            data-cursor="nav"
            className="group inline-flex items-center gap-2 font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#C8102E]"
          >
            ENTER THE GRID
            <span className="inline-block h-[1px] w-8 bg-current transition-all group-hover:w-12" />
          </button>
        </motion.div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div className="relative z-20 border-t border-[#171717]/15 bg-[#EAE5DC]/85 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2.5 w-2.5 bg-[#FFD43B] border border-[#171717]" />
            <span className="font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]">
              MOVE ACROSS THE HELMET TO REVEAL
            </span>
          </div>
          <div className="font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.16em] text-[#77716B]">
            YASH KANIRE / PORTFOLIO 2026
          </div>
        </div>
      </div>
    </section>
  );
};
