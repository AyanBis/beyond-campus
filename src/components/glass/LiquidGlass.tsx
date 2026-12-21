'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { X, ArrowUpRight, Clock, ShieldCheck } from 'lucide-react';
import { MOTION_EASE, MOTION_SPRING } from '@/lib/motion';
import { EVENT_META, EXTERNAL_LINKS } from '@/lib/event-config';

/* ──────────────────────────────────────────────────────────
   GlassCard — Specular mouse-refraction Liquid Glass surface
   ────────────────────────────────────────────────────────── */
interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'dark' | 'light' | 'aqua';
  tilt?: boolean;
  specular?: boolean;
  className?: string;
}

export function GlassCard({
  children,
  variant = 'dark',
  tilt = false,
  specular = true,
  className = '',
  ...rest
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], tilt ? [5, -5] : [0, 0]), MOTION_SPRING.tilt);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], tilt ? [-6, 6] : [0, 0]), MOTION_SPRING.tilt);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
    if (specular) {
      ref.current.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      ref.current.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    }
  };

  const handleLeave = () => {
    setHovering(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={handleLeave}
      style={
        tilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`lg-card lg-card--${variant} ${hovering ? 'is-hovered' : ''} ${className}`}
      {...(rest as Record<string, unknown>)}
    >
      {specular && <span className="lg-card__specular" aria-hidden="true" />}
      <span className="lg-card__rim" aria-hidden="true" />
      <div className="lg-card__inner">{children}</div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────
   GlassButton — Magnetic primary cyan & secondary glass CTA
   ────────────────────────────────────────────────────────── */
interface GlassButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'glass' | 'glass-light';
  href?: string;
  onClick?: () => void;
  className?: string;
  magnetic?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
}

export function GlassButton({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  magnetic = true,
  type = 'button',
  disabled = false,
  ariaLabel,
}: GlassButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, MOTION_SPRING.magnetic);
  const sy = useSpring(y, MOTION_SPRING.magnetic);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!magnetic || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.22);
    y.set(dy * 0.26);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const classes = `lg-btn lg-btn--${variant} ${className}`;

  const inner = (
    <>
      <span className="lg-btn__sheen" aria-hidden="true" />
      <span className="lg-btn__label">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy, display: 'inline-flex' }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="lg-btn-wrap"
    >
      {href ? (
        <a href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
          {inner}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          className={classes}
          aria-label={ariaLabel}
          onClick={onClick}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────
   GlassBadge — Luminous translucent status indicator
   ────────────────────────────────────────────────────────── */
interface GlassBadgeProps {
  children: React.ReactNode;
  variant?: 'dark' | 'light' | 'cyan';
  pulse?: boolean;
  className?: string;
}

export function GlassBadge({
  children,
  variant = 'dark',
  pulse = false,
  className = '',
}: GlassBadgeProps) {
  return (
    <span className={`lg-badge lg-badge--${variant} ${className}`}>
      {pulse && <span className="lg-badge__pulse" aria-hidden="true" />}
      {children}
    </span>
  );
}

/* ──────────────────────────────────────────────────────────
   GlassFloatingPanel — HUD / editorial overlay pill
   ────────────────────────────────────────────────────────── */
export function GlassFloatingPanel({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`lg-float-panel ${className}`}>{children}</div>;
}

/* ──────────────────────────────────────────────────────────
   GlassModal — Registration / Placeholder Status Modal
   ────────────────────────────────────────────────────────── */
interface GlassModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  context?: string;
}

export function GlassModal({
  open,
  onClose,
  title = 'Registration Opening Soon',
  context = 'Official registration portals (Unstop & Devfolio) and the pitch submission link will appear here once confirmed by Startup Grind KIIT.',
}: GlassModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const channels = [
    { label: 'Unstop Registration', value: EXTERNAL_LINKS.UNSTOP_REGISTRATION_URL },
    { label: 'Devfolio Registration', value: EXTERNAL_LINKS.DEVFOLIO_REGISTRATION_URL },
    { label: 'Pitch Deck Submission', value: EXTERNAL_LINKS.PITCH_SUBMISSION_URL },
    { label: 'Startup Grind Event Page', value: EXTERNAL_LINKS.GLOBAL_STARTUP_GRIND_EVENT_URL },
    { label: 'Discord Community', value: EXTERNAL_LINKS.DISCORD_INVITE_URL },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lg-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: MOTION_EASE.apple }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lg-modal-title"
        >
          <motion.div
            className="lg-modal"
            initial={{ opacity: 0, scale: 0.92, y: 24, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, y: 16, filter: 'blur(6px)' }}
            transition={{ duration: 0.42, ease: MOTION_EASE.expo }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lg-modal__close"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <GlassBadge variant="cyan" pulse>
              {EVENT_META.organiser.toUpperCase()}
            </GlassBadge>

            <h3 id="lg-modal-title" className="lg-modal__title">
              {title}
            </h3>
            <p className="lg-modal__copy">{context}</p>

            <div className="lg-modal__channels">
              {channels.map((ch) => (
                <div className="lg-modal__row" key={ch.label}>
                  <span>{ch.label}</span>
                  <span className="lg-modal__status">
                    <Clock size={12} />
                    {ch.value ? 'LIVE' : 'COMING SOON'}
                  </span>
                </div>
              ))}
            </div>

            <div className="lg-modal__foot">
              <div className="lg-modal__meta">
                <ShieldCheck size={15} />
                <span>Deadline: {EVENT_META.deadlineFull} · 100% Online</span>
              </div>
              <GlassButton variant="primary" onClick={onClose} magnetic={false}>
                Got it <ArrowUpRight size={15} />
              </GlassButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
