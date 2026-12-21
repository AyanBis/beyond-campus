'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CalendarDays, Globe2, Users, Sparkles } from 'lucide-react';
import { EVENT_META, NARRATIVE_PHASES } from '@/lib/event-config';
import { MOTION_EASE } from '@/lib/motion';
import { GlassBadge, GlassButton, GlassFloatingPanel } from '@/components/glass/LiquidGlass';

const HeroScene3D = dynamic(
  () => import('@/components/hero/HeroScene3D').then((m) => m.HeroScene3D),
  { ssr: false }
);

interface HeroSectionProps {
  ready: boolean;
  onRegisterClick: () => void;
}

export function HeroSection({ ready, onRegisterClick }: HeroSectionProps) {
  return (
    <section className="hero-cine" id="top">
      {/* Ambient radial lighting backdrop */}
      <div className="hero-cine__glow hero-cine__glow--a" aria-hidden="true" />
      <div className="hero-cine__glow hero-cine__glow--b" aria-hidden="true" />
      <div className="hero-cine__grid" aria-hidden="true" />

      {/* Full-bleed WebGL 3D Innovation Scene positioned asymmetrically */}
      <motion.div
        className="hero-cine__stage"
        initial={{ scale: 1.12, opacity: 0 }}
        animate={ready ? { scale: 1, opacity: 1 } : { scale: 1.12, opacity: 0 }}
        transition={{ duration: 1.25, ease: MOTION_EASE.expo, delay: 0.08 }}
      >
        <HeroScene3D />
      </motion.div>

      <div className="wrap hero-cine__content">
        <div className="hero-cine__top-row">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.65, ease: MOTION_EASE.expo, delay: 0.16 }}
          >
            <GlassBadge variant="cyan" pulse>
              {EVENT_META.organiser.toUpperCase()} · ONLINE CHALLENGE
            </GlassBadge>
          </motion.div>

          <motion.div
            className="hero-cine__deadline-pill"
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.65, ease: MOTION_EASE.expo, delay: 0.24 }}
          >
            <GlassFloatingPanel className="hero-deadline-glass">
              <CalendarDays size={14} className="cyan-icon" />
              <span>SUBMISSION DEADLINE</span>
              <strong>{EVENT_META.deadlineShort}</strong>
            </GlassFloatingPanel>
          </motion.div>
        </div>

        <div className="hero-cine__headline-block">
          <h1 className="hero-cine__title" aria-label="Beyond Campus">
            <span className="hero-mask">
              <motion.span
                className="hero-word"
                initial={{ y: '108%' }}
                animate={ready ? { y: '0%' } : { y: '108%' }}
                transition={{ duration: 0.88, ease: MOTION_EASE.expo, delay: 0.22 }}
              >
                BEYOND
              </motion.span>
            </span>
            <span className="hero-mask">
              <motion.span
                className="hero-word hero-word--accent"
                initial={{ y: '108%' }}
                animate={ready ? { y: '0%' } : { y: '108%' }}
                transition={{ duration: 0.88, ease: MOTION_EASE.expo, delay: 0.34 }}
              >
                CAMPUS
                <span className="hero-word__dot">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-cine__tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.72, ease: MOTION_EASE.apple, delay: 0.46 }}
          >
            {EVENT_META.tagline}
          </motion.p>

          <motion.div
            className="hero-cine__actions"
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.72, ease: MOTION_EASE.apple, delay: 0.56 }}
          >
            <GlassButton variant="primary" onClick={onRegisterClick}>
              Registration opening soon <ArrowUpRight size={16} />
            </GlassButton>
            <GlassButton variant="glass" href="#challenge">
              Explore the challenge <ArrowDown size={15} />
            </GlassButton>
          </motion.div>
        </div>

        {/* Bottom HUD narrative strip */}
        <motion.div
          className="hero-cine__hud"
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.72, ease: MOTION_EASE.apple, delay: 0.68 }}
        >
          <div className="hero-cine__meta">
            <span>
              <Globe2 size={14} /> Open across India
            </span>
            <span>
              <Users size={14} /> Solo or teams up to 4
            </span>
            <span>
              <Sparkles size={14} /> Top 15 pitch live online
            </span>
          </div>

          <div className="hero-cine__narrative" aria-label="Innovation journey">
            {NARRATIVE_PHASES.map((phase, idx) => (
              <span key={phase} className="narrative-step">
                <b>{phase}</b>
                {idx < NARRATIVE_PHASES.length - 1 && <span className="sep">→</span>}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
