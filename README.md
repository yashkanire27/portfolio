# Yash Kanire — F1-Inspired Interactive Portfolio (2026)

A cinematic, motorsport-inspired interactive personal portfolio for **Yash Kanire** — Computer Science & Engineering undergraduate specializing in **Software Development, AI/ML, Data Analytics, and Cloud Fundamentals**.

Designed around a Ferrari-inspired editorial colour rhythm (Warm Ivory `#F4F1EB`, Carbon Black `#111111`, Racing Red `#C8102E`, Helmet Yellow `#FFD43B`), pointer-reactive motion, an interactive dual-canvas organic helmet-to-face reveal, scroll-driven timeline progression, and an engineering garage showcase.

---

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + Custom Design Tokens (`src/styles/tokens.css`)
- **Motion & Scroll:** Motion (`motion/react`) + GSAP (`ScrollTrigger`) + `requestAnimationFrame` Pointer Telemetry
- **Icons:** Lucide React
- **Typography:** Anton, Bebas Neue, Space Grotesk, Inter, IBM Plex Mono

---

## Project Architecture

```text
src/
├── assets/
│   └── resumes/          # Drop role-specific PDF resumes here (auto-detected by Vite)
├── components/
│   ├── common/           # ErrorBoundary, MagneticButton, SectionHeader
│   ├── cursor/           # Context-aware desktop CustomCursor with velocity trail
│   ├── motion/           # PitLaneReveal, RedFlagDivider, TrackTrace circuit progress
│   ├── navigation/       # Sticky telemetry Navbar + mobile Pit-Lane drawer
│   └── sections/
│       ├── Hero/         # Editorial poster + dual-canvas organic helmet-to-face reveal
│       ├── About/        # Paddock Identity Card + 4 engineering pillars
│       ├── Expertise/    # Interactive 3-department Pit-Wall Telemetry Console
│       ├── Experience/   # GSAP ScrollTrigger racing season timeline
│       ├── Projects/     # The Engineering Garage (3D tilt cards + modal dossiers)
│       ├── Education/    # Academic milestones
│       ├── Certifications/ # Filterable credentials & simulations
│       ├── BeyondCode/   # Leadership, mentoring, and human capabilities
│       ├── Resume/       # Five role-specific resume dossiers
│       └── Contact/      # Direct links, copy-email, mailto composer, and footer
├── context/              # Global RAF PointerTelemetry & MotionProvider
├── data/                 # Data-driven TypeScript modules (profile, skills, projects, etc.)
├── hooks/                # useCustomCursor, useHelmetReveal, useParallax, useScrollProgress, useReducedMotion
├── styles/               # tokens.css, global.css, animations.css
└── types/                # TypeScript domain interfaces
```

---

## Installation & Local Development

### Prerequisites

- **Node.js** v18+ (verified on Node v26.14.0)
- **npm** v9+

### Setup

```bash
git clone https://github.com/yashkanire27/portfolio.git
cd portfolio
npm install
```

### Development Commands

```bash
# Start local Vite dev server
npm run dev

# Run TypeScript type check
npm run lint

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## Asset Requirements

Static hero and editorial visuals live in `public/images/`:

| File | Purpose | Notes |
| --- | --- | --- |
| `public/images/driver-face.png` | Hero base layer (Yash Kanire in unbranded crimson racing suit) | Transparent PNG, 960×1280, pixel-aligned with helmet overlay |
| `public/images/driver-helmet.png` | Hero overlay layer (Yellow `#FFD43B` helmet + crimson suit) | Transparent PNG, 960×1280, exact same crop & suit alignment |
| `public/images/yash-portrait.jpg` | About section Paddock Identity Card portrait | Cropped studio portrait |
| `public/images/f1-wireframe.jpg` | Decorative telemetry wireframe motif | Top-down F1 chassis wireframe |

---

## Resume PDF Placement

The Resume Dossier section (`src/components/sections/Resume/ResumeSection.tsx`) automatically scans `src/assets/resumes/` via Vite's `import.meta.glob` at build time.

To activate live PDF downloads, place the five separate PDF files inside `src/assets/resumes/` with these exact filenames:

1. `src/assets/resumes/Yash_Kanire_Master_Resume.pdf`
2. `src/assets/resumes/Yash_Kanire_Software_Development_Resume.pdf`
3. `src/assets/resumes/Yash_Kanire_Data_Analytics_Resume.pdf`
4. `src/assets/resumes/Yash_Kanire_AI_ML_Resume.pdf`
5. `src/assets/resumes/Yash_Kanire_Cloud_DevOps_Resume.pdf`

If a PDF is not present yet, the dossier card safely renders a calibrated placeholder displaying the exact file path needed instead of a broken link.

---

## Deployment

Build the static output (`dist/`):

```bash
npm run build
```

You can deploy the generated `dist/` folder directly to:

- **Vercel:** Connect the `yashkanire27/portfolio` repository (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`).
- **Netlify:** Build command `npm run build`, Publish directory `dist`.
- **GitHub Pages:** Serve `dist/` via GitHub Actions (`base: './'` is already configured in `vite.config.ts`).

---

## Contact

- **Name:** Yash Kanire
- **Location:** Kolhapur, Maharashtra, India
- **Email:** [yashkanire27@gmail.com](mailto:yashkanire27@gmail.com)
- **GitHub:** [github.com/yashkanire27](https://github.com/yashkanire27)
- **LinkedIn:** [linkedin.com/in/yash-kanire-55b290311](https://linkedin.com/in/yash-kanire-55b290311)
