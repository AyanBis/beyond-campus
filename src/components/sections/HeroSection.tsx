'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CalendarDays, Globe2, Users, Trophy } from 'lucide-react';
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
      <div className="hero-cine__glow hero-cine__glow--a" aria-hidden="true" />
      <div className="hero-cine__glow hero-cine__glow--b" aria-hidden="true" />
      <div className="hero-cine__grid" aria-hidden="true" />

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
              {EVENT_META.organiser} · OFFICIAL ONLINE CHALLENGE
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
              <span>LIVE ROUNDS</span>
              <strong>{EVENT_META.eventDatesShort}</strong>
            </GlassFloatingPanel>
          </motion.div>
        </div>

        <div className="hero-cine__headline-block">
          <motion.div
            className="hero-statement"
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, ease: MOTION_EASE.expo, delay: 0.2 }}
          >
            {EVENT_META.statement}
          </motion.div>

          <h1 className="hero-cine__title glitch-title" data-text="HACK YOUR CAMPUS" aria-label="HACK YOUR CAMPUS">
            <span className="hero-mask">
              <motion.span
                className="hero-word"
                initial={{ y: '108%' }}
                animate={ready ? { y: '0%' } : { y: '108%' }}
                transition={{ duration: 0.85, ease: MOTION_EASE.expo, delay: 0.24 }}
              >
                HACK YOUR
              </motion.span>
            </span>
            <span className="hero-mask">
              <motion.span
                className="hero-word hero-word--accent"
                data-glitch="CAMPUS"
                initial={{ y: '108%' }}
                animate={ready ? { y: '0%' } : { y: '108%' }}
                transition={{ duration: 0.85, ease: MOTION_EASE.expo, delay: 0.36 }}
              >
                CAMPUS<span className="hero-word__dot">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-cine__tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.72, ease: MOTION_EASE.apple, delay: 0.46 }}
          >
            {EVENT_META.heroDescription}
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

        <motion.div
          className="hero-cine__hud"
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.72, ease: MOTION_EASE.apple, delay: 0.68 }}
        >
          <div className="hero-cine__meta">
            <span>
              <Globe2 size={14} /> Open across India · 100% Online
            </span>
            <span>
              <Users size={14} /> Teams of 1–4
            </span>
            <span>
              <Trophy size={14} /> Top {EVENT_META.finalistCount} teams reach Final (17 Jan)
            </span>
          </div>

          <div className="hero-cine__narrative" aria-label="Competition stages">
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
