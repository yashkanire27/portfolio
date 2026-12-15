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
│       ├── Hero/         # Dark motorsport poster + full-body organic canvas reveal
│       ├── About/        # Paddock Identity Card + 4 engineering pillars
│       ├── Expertise/    # Interactive 3-department Pit-Wall Telemetry Console
│       ├── Experience/   # Interactive top-view SVG F1 racing circuit with 4 pit stops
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
| `public/images/driver-face.png` | Hero base layer (Yash Kanire in unbranded crimson racing suit) | Transparent PNG, 1080×1440 waist-up, pixel-aligned with helmet overlay |
| `public/images/driver-helmet.png` | Hero overlay layer (Yellow `#FFD43B` helmet + crimson suit) | Transparent PNG, 1080×1440 waist-up, exact same crop & suit alignment |
| `public/images/yash-portrait.jpg` | About section Paddock Identity Card portrait | Cropped studio portrait |
| `public/images/f1-wireframe.jpg` | Decorative telemetry wireframe motif | Top-down F1 chassis wireframe |

---

## Resume PDF Storage

Five role-specific PDF resumes live inside `public/resumes/` and are served at `/resumes/<filename>` for inline modal preview, new-tab viewing, and direct PDF downloads:

1. `public/resumes/Yash-SDE.pdf` — Software Engineer (`Software Developer | Full-Stack Developer`)
2. `public/resumes/Yash-Data-Analytics.pdf` — Data Analyst (`Data Analyst | Python | SQL | Power BI`)
3. `public/resumes/Yash-AI.pdf` — AI / ML Engineer (`AI/ML Engineer | Data Science | Generative AI`)
4. `public/resumes/Yash-Cloud.pdf` — Cloud / DevOps Engineer (`Cloud / DevOps Engineer`)
5. `public/resumes/Yash-Master-Resume.pdf` — Master Resume (`Software Developer | AI/ML | Data Analytics | Cloud Fundamentals`)

Each profile verifies PDF availability at runtime before marking its status `AVAILABLE`.

---

## Deployment

Build the static output (`dist/`):

```bash
npm run build
```

Platform configurations are included out of the box:

- **Vercel** ([vercel.json](vercel.json)): Connect `yashkanire27/portfolio`, Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist`. Configured with `X-Frame-Options: SAMEORIGIN` so inline `/resumes/*.pdf` previews render inside the modal.
- **Netlify** ([netlify.toml](netlify.toml)): Build command `npm run build`, Publish directory `dist`, SPA redirect + `SAMEORIGIN` frame header.
- **GitHub Pages** ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)): Automatically lints, builds, and deploys `dist/` on pushes to `main` (enable **Settings → Pages → Source: GitHub Actions**). Portable relative `./` asset resolution via `assetUrl()` works cleanly under `/portfolio/`.

### Direct Message Form Setup

The contact form in `src/components/sections/Contact/ContactSection.tsx` submits directly via `POST` to FormSubmit (`https://formsubmit.co/ajax/yashkanire27@gmail.com`) with reply-to, subject formatting, honeypot spam protection, and a `mailto:` fallback if offline. On the very first submission from a live domain, FormSubmit sends a one-time activation confirmation email to `yashkanire27@gmail.com` — click the activation link once to enable live inbox delivery. You can optionally override the endpoint via `VITE_WEB3FORMS_KEY` or `VITE_CONTACT_ENDPOINT`.

---

## Contact

- **Name:** Yash Kanire
- **Location:** Kolhapur, Maharashtra, India
- **Email:** [yashkanire27@gmail.com](mailto:yashkanire27@gmail.com)
- **GitHub:** [github.com/yashkanire27](https://github.com/yashkanire27)
- **LinkedIn:** [linkedin.com/in/yash-kanire-55b290311](https://linkedin.com/in/yash-kanire-55b290311)
