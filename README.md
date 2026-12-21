# Beyond Campus

**Every Campus Has Problems. Every Problem Has Potential.**

BEYOND CAMPUS is an online campus innovation challenge organised by **Startup Grind KIIT**. The website communicates the competition, participation process, pitch-deck submission requirements, evaluation criteria, timeline, confirmed rewards, and FAQs.

---

## Event Overview

- **Event:** BEYOND CAMPUS
- **Organiser:** Startup Grind KIIT
- **Format:** Completely online
- **Eligibility:** College students across India
- **Team size:** 1–4 participants (individual or team participation)
- **Submission:** Researched pitch deck
- **Submission deadline:** 8 January 2027
- **Shortlisting:** Top 15 teams advance to live online pitching and evaluation
- **Confirmed rewards:** Certificates, Startup Grind community access, and networking opportunities
- **Additional cash prizes & partner benefits:** To be announced following partnership and funding confirmations
- **Evaluation & final-round dates:** To be announced

---

## Features

- **Cinematic Curtain Intro:** Multi-panel 3D perspective opening with cyan light sweep, session-scoped playback, skip control, and `prefers-reduced-motion` support.
- **Interactive 3D WebGL Hero:** Dynamically loaded Three.js scene with architectural monoliths, crystalline core, orbiting narrative nodes with dynamic connection filaments, custom GLSL horizon shader, pointer parallax, and WebGL context-loss fallback.
- **Apple Liquid Glass UI System:** Reusable glass surfaces (`GlassCard`, `GlassButton`, `GlassBadge`, `GlassFloatingPanel`, `GlassModal`) with mouse-tracking specular reflections, floating scroll-responsive navigation, and cross-browser `backdrop-filter` fallbacks.
- **Actionable Competition Content:**
  - **Challenge:** Interactive 3D flip cards for *Identify the Problem*, *Research & Validate*, and *Develop Your Solution*.
  - **How It Works:** Interconnected 4-stage journey (*Discover → Validate → Develop → Present*) with bespoke stage visuals and animated progression track.
  - **Pitch Deck Requirements:** Interactive 8-slide recommended pitch-deck viewer covering Problem Statement through Expected Impact & Scalability.
  - **Evaluation Rubric:** Interactive 100-point SVG radial breakdown synced with criteria progress bars (`20 / 15 / 20 / 20 / 15 / 10`).
  - **Rewards, Timeline & FAQ:** Confirmed rewards bento, scroll-linked progression timeline, and keyboard-accessible accordion.
- **Universal Cross-Platform Engineering:** Fluid layouts (`320px` to `2560px+`), safe-area insets for notched devices, touch-first target sizing, keyboard focus indicators, and reduced-motion / reduced-transparency accessibility.

---

## Technology Stack

- **Framework:** Next.js 15 (App Router)
- **UI:** React 19 & TypeScript 5
- **Motion & Smooth Scrolling:** GSAP 3 + ScrollTrigger, Framer Motion, Lenis
- **3D / WebGL:** Three.js with custom GLSL shaders
- **Icons:** Lucide React
- **Fonts:** Space Grotesk, Manrope, and DM Mono via `next/font/google`
- **Styling:** Custom CSS design system with CSS variables and Liquid Glass materials

---

## Project Structure

```text
beyond-campus/
├── public/
│   ├── brand-palette.webp
│   └── startup-grind-kiit-logo.webp
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── BeyondCampusApp.tsx
│   │   ├── effects/
│   │   │   └── AmbientSpotlight.tsx
│   │   ├── glass/
│   │   │   └── LiquidGlass.tsx
│   │   ├── hero/
│   │   │   └── HeroScene3D.tsx
│   │   ├── navigation/
│   │   │   └── GlassNavigation.tsx
│   │   ├── sections/
│   │   │   ├── ChallengeSection.tsx
│   │   │   ├── EditorialAbout.tsx
│   │   │   ├── EvaluationSection.tsx
│   │   │   ├── FaqCtaFooter.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ProcessSection.tsx
│   │   │   ├── RewardsAndTimeline.tsx
│   │   │   └── SubmissionDeckSection.tsx
│   │   └── transitions/
│   │       ├── CurtainIntro.tsx
│   │       └── SmoothScroll.tsx
│   └── lib/
│       ├── event-config.ts
│       └── motion.ts
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Installation & Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run Next.js ESLint checks |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

---

## Environment Configuration

Copy `.env.example` to `.env.local` if you need to configure external integration URLs once confirmed. All external URLs in `src/lib/event-config.ts` intentionally remain `null` placeholders until official links are approved:

- `UNSTOP_REGISTRATION_URL`
- `DEVFOLIO_REGISTRATION_URL`
- `GLOBAL_STARTUP_GRIND_EVENT_URL`
- `STARTUP_GRIND_GLOBAL_URL`
- `DISCORD_INVITE_URL`
- `PITCH_SUBMISSION_URL`
- `OFFICIAL_EVENT_EMAIL`
- `INSTAGRAM_URL`
- `LINKEDIN_URL`

---

## Deployment

The project is a standard Next.js 15 App Router application and can be deployed directly to Vercel or any Node.js hosting provider:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## Contribution Guidelines

1. Branch off `main` for feature or content updates.
2. Keep verified event facts accurate — do not invent sponsors, judges, cash prizes, dates, slide limits, or external URLs.
3. Ensure `npm run typecheck`, `npm run lint`, and `npm run build` pass before opening a pull request.
4. Keep `.env.local`, credentials, and build artifacts out of version control.

---

## Contact & Organiser

Organised by **Startup Grind KIIT** (KIIT Bhubaneswar, IN).
Official event email and social links will be updated once confirmed.
