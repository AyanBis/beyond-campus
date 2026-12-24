/**
 * Central motion architecture presets for HACK YOUR CAMPUS.
 * Responsibility split:
 * - GSAP + ScrollTrigger: Cinematic curtain intro timeline & scroll-linked parallax/zoom choreography.
 * - Framer Motion: React component reveals, 3D flips, layout/tab indicators, magnetic buttons, modals & accordions.
 * - Three.js: Dedicated WebGL hero innovation composition.
 * - Lenis: Smooth inertia scrolling synced with GSAP ticker.
 */

export const MOTION_EASE = {
  /** Authoritative Apple-inspired deceleration */
  apple: [0.22, 1, 0.36, 1] as const,
  /** Crisp architectural expo out */
  expo: [0.16, 1, 0.3, 1] as const,
  /** Soft glass settling */
  glass: [0.25, 0.9, 0.3, 1] as const,
  /** Symmetrical cinematic wipe */
  cinematic: [0.76, 0, 0.24, 1] as const,
};

export const MOTION_SPRING = {
  magnetic: { type: 'spring' as const, stiffness: 260, damping: 20, mass: 0.55 },
  glassPill: { type: 'spring' as const, stiffness: 360, damping: 32, mass: 0.8 },
  tilt: { type: 'spring' as const, stiffness: 220, damping: 24, mass: 0.6 },
  card: { type: 'spring' as const, stiffness: 300, damping: 26 },
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
  margin: '0px 0px -60px 0px',
};

export function waterfallDelay(index: number, base = 0.06, step = 0.075): number {
  return base + index * step;
}
