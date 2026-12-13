import React from 'react';
import type { ProjectItem } from '../../../types/portfolio';

interface ProjectSchematicProps {
  project: ProjectItem;
  compact?: boolean;
}

/**
 * Custom domain-specific engineering telemetry schematic visual.
 * Clearly labeled as a conceptual domain schematic when live app screenshots are unavailable.
 */
export const ProjectSchematic: React.FC<ProjectSchematicProps> = ({
  project,
  compact = false,
}) => {
  const accent = project.accentColor;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0D0D0D] select-none">
      {/* Subtle Blueprint Grid */}
      <div
        aria-hidden="true"
        className="bg-telemetry-grid-dark absolute inset-0 opacity-70"
      />

      {/* Domain-Specific Vector Schematic */}
      <svg
        viewBox="0 0 400 220"
        fill="none"
        aria-hidden="true"
        className="relative z-10 h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
      >
        {/* Outer Corner Crosshairs */}
        <path d="M16 28 V16 H28" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
        <path d="M372 16 H384 V28" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
        <path d="M16 192 V204 H28" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
        <path d="M372 204 H384 V192" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />

        {project.visualTheme === 'pos' && (
          <>
            <rect x="44" y="42" width="190" height="132" stroke="rgba(255,255,255,0.2)" />
            <rect x="56" y="56" width="76" height="44" fill={accent} fillOpacity="0.22" stroke={accent} />
            <rect x="144" y="56" width="76" height="44" stroke="rgba(255,255,255,0.25)" />
            <rect x="56" y="112" width="164" height="48" stroke="rgba(255,255,255,0.16)" />
            <rect x="252" y="42" width="104" height="132" stroke="#FFD43B" strokeOpacity="0.55" />
            <line x1="266" y1="68" x2="342" y2="68" stroke="white" strokeOpacity="0.5" strokeWidth="2" />
            <line x1="266" y1="88" x2="324" y2="88" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
            <line x1="266" y1="108" x2="338" y2="108" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
            <rect x="266" y="136" width="76" height="22" fill="#C8102E" />
          </>
        )}

        {project.visualTheme === 'billing' && (
          <>
            <rect x="54" y="34" width="150" height="152" stroke="rgba(255,255,255,0.22)" />
            <line x1="72" y1="58" x2="186" y2="58" stroke="#FFD43B" strokeWidth="2.5" />
            <line x1="72" y1="82" x2="164" y2="82" stroke="rgba(255,255,255,0.25)" />
            <line x1="72" y1="102" x2="178" y2="102" stroke="rgba(255,255,255,0.25)" />
            <line x1="72" y1="122" x2="152" y2="122" stroke="rgba(255,255,255,0.25)" />
            <rect x="72" y="144" width="114" height="24" stroke={accent} fill={accent} fillOpacity="0.16" />
            <path d="M224 110 H268" stroke="#C8102E" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="308" cy="110" r="42" stroke="rgba(255,255,255,0.2)" />
            <path d="M286 112 L302 128 L334 94" stroke="#FFD43B" strokeWidth="3" strokeLinecap="round" />
          </>
        )}

        {project.visualTheme === 'community' && (
          <>
            <circle cx="200" cy="110" r="24" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="2" />
            <circle cx="96" cy="68" r="16" stroke="#FFD43B" strokeWidth="1.8" />
            <circle cx="304" cy="68" r="16" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" />
            <circle cx="96" cy="154" r="16" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" />
            <circle cx="304" cy="154" r="16" stroke="#FFD43B" strokeWidth="1.8" />
            <line x1="112" y1="74" x2="177" y2="100" stroke="rgba(255,255,255,0.35)" strokeDasharray="4 3" />
            <line x1="288" y1="74" x2="223" y2="100" stroke="rgba(255,255,255,0.35)" strokeDasharray="4 3" />
            <line x1="112" y1="148" x2="177" y2="120" stroke="rgba(255,255,255,0.35)" strokeDasharray="4 3" />
            <line x1="288" y1="148" x2="223" y2="120" stroke="rgba(255,255,255,0.35)" strokeDasharray="4 3" />
          </>
        )}

        {project.visualTheme === 'mobile' && (
          <>
            <rect x="78" y="34" width="84" height="152" rx="10" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <rect x="92" y="54" width="56" height="24" fill={accent} fillOpacity="0.25" stroke={accent} />
            <circle cx="120" cy="120" r="22" stroke="#FFD43B" strokeWidth="2" />
            <path d="M111 120 L118 127 L131 113" stroke="#FFD43B" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="196" y="48" width="136" height="34" stroke="rgba(255,255,255,0.22)" />
            <rect x="196" y="94" width="136" height="34" stroke="rgba(255,255,255,0.22)" />
            <rect x="196" y="140" width="136" height="34" stroke="#C8102E" strokeOpacity="0.8" />
          </>
        )}

        {project.visualTheme === 'nlp' && (
          <>
            <rect x="44" y="48" width="110" height="124" stroke="rgba(255,255,255,0.25)" />
            <line x1="58" y1="72" x2="138" y2="72" stroke="white" strokeOpacity="0.45" strokeWidth="2" />
            <line x1="58" y1="92" x2="124" y2="92" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
            <line x1="58" y1="112" x2="132" y2="112" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
            <line x1="58" y1="132" x2="110" y2="132" stroke="#FFD43B" strokeWidth="2" />
            <path d="M164 110 H232" stroke={accent} strokeWidth="2" />
            <polygon points="228,104 240,110 228,116" fill={accent} />
            <circle cx="302" cy="110" r="46" stroke="rgba(255,255,255,0.2)" />
            <circle cx="302" cy="110" r="30" stroke={accent} strokeWidth="2" strokeDasharray="110 45" />
            <text x="285" y="114" fill="#FFD43B" fontSize="11" fontFamily="monospace">TF-IDF</text>
          </>
        )}

        {project.visualTheme === 'medical' && (
          <>
            <path
              d="M42 114 H104 L120 72 L138 152 L156 92 L172 114 H238"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="256" y="48" width="102" height="124" stroke="rgba(255,255,255,0.22)" />
            <circle cx="307" cy="96" r="22" stroke="#FFD43B" strokeWidth="1.8" />
            <path d="M307 84 V108 M295 96 H319" stroke="#FFD43B" strokeWidth="2" />
            <line x1="274" y1="142" x2="340" y2="142" stroke="rgba(255,255,255,0.3)" />
          </>
        )}

        {project.visualTheme === 'algo' && (
          <>
            {/* Timetable Matrix + Optimization Curve */}
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={48 + col * 34}
                  y={48 + row * 28}
                  width="26"
                  height="20"
                  fill={(row + col) % 3 === 0 ? accent : 'transparent'}
                  fillOpacity={(row + col) % 3 === 0 ? 0.35 : 0}
                  stroke={
                    (row + col) % 4 === 0 ? '#FFD43B' : 'rgba(255,255,255,0.18)'
                  }
                />
              ))
            )}
            <path
              d="M242 162 C 266 160, 278 96, 304 82 C 324 72, 340 62, 360 56"
              stroke="#FFD43B"
              strokeWidth="2.5"
            />
            <circle cx="360" cy="56" r="4" fill="#C8102E" />
          </>
        )}

        {project.visualTheme === 'bi' && (
          <>
            <rect x="46" y="42" width="308" height="136" stroke="rgba(255,255,255,0.18)" />
            <rect x="66" y="114" width="26" height="46" fill="rgba(255,255,255,0.18)" />
            <rect x="104" y="92" width="26" height="68" fill="#C8102E" />
            <rect x="142" y="102" width="26" height="58" fill="rgba(255,255,255,0.22)" />
            <rect x="180" y="70" width="26" height="90" fill="#FFD43B" />
            <path
              d="M228 140 L262 114 L294 122 L334 74"
              stroke="#FFD43B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="334" cy="74" r="4" fill="#C8102E" />
          </>
        )}

        {project.visualTheme === 'insurance' && (
          <>
            <path
              d="M66 138 L94 96 H178 L208 138 H66 Z"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="2"
            />
            <circle cx="100" cy="144" r="14" stroke="#FFD43B" strokeWidth="2" />
            <circle cx="176" cy="144" r="14" stroke="#FFD43B" strokeWidth="2" />
            <rect x="242" y="54" width="114" height="110" stroke="rgba(255,255,255,0.2)" />
            <path d="M262 126 Q 299 72, 336 126" stroke={accent} strokeWidth="3" />
            <line x1="299" y1="126" x2="322" y2="94" stroke="#FFD43B" strokeWidth="2.5" />
          </>
        )}

        {project.visualTheme === 'safety' && (
          <>
            <path
              d="M120 46 L176 68 V116 C176 148 150 170 120 182 C90 170 64 148 64 116 V68 L120 46 Z"
              fill={accent}
              fillOpacity="0.16"
              stroke="#FFD43B"
              strokeWidth="2"
            />
            <path d="M102 114 L116 128 L142 98" stroke="#FFD43B" strokeWidth="3" strokeLinecap="round" />
            <rect x="212" y="54" width="144" height="112" stroke="rgba(255,255,255,0.25)" />
            <rect x="228" y="72" width="48" height="34" stroke="rgba(255,255,255,0.22)" />
            <rect x="288" y="72" width="52" height="34" stroke="#C8102E" />
            <rect x="228" y="120" width="112" height="28" fill="#C8102E" fillOpacity="0.25" stroke="#C8102E" />
          </>
        )}
      </svg>

      {/* Top/Bottom Telemetry Overlay Labels */}
      {!compact && (
        <div className="pointer-events-none absolute inset-x-3 bottom-2.5 z-20 flex items-center justify-between">
          <span className="font-mono-telemetry bg-[#111111]/85 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-[#A8A29E]">
            SCHEMATIC VISUAL // {project.visualTheme.toUpperCase()}
          </span>
          <span className="font-mono-telemetry text-[9px] uppercase tracking-[0.16em] text-[#FFD43B]">
            {project.engagementType.toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
};
