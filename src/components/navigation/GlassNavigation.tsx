'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { EVENT_META, NAV_LINKS } from '@/lib/event-config';
import { MOTION_EASE, MOTION_SPRING } from '@/lib/motion';

interface GlassNavigationProps {
  ready: boolean;
  onRegisterClick: () => void;
}

export function GlassNavigation({ ready, onRegisterClick }: GlassNavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#challenge');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveHref(`#${id}`);
            }
          });
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        aria-hidden="true"
      />

      <motion.header
        className={`glass-nav-wrap ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -36, opacity: 0, filter: 'blur(8px)' }}
        animate={
          ready
            ? { y: 0, opacity: 1, filter: 'blur(0px)' }
            : { y: -36, opacity: 0, filter: 'blur(8px)' }
        }
        transition={{ duration: 0.72, ease: MOTION_EASE.expo }}
      >
        <div className="glass-nav">
          <a href="#top" className="glass-nav__brand" aria-label="HACK YOUR CAMPUS Home">
            <Image
              src="/startup-grind-kiit-logo.webp"
              alt="Startup Grind KIIT"
              width={415}
              height={143}
              priority
              className="glass-nav__logo"
            />
            <span className="glass-nav__sep" aria-hidden="true" />
            <span className="glass-nav__event">
              HACK YOUR
              <br />
              CAMPUS
            </span>
          </a>

          <nav className="glass-nav__links" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`glass-nav__link ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveHref(link.href)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="glass-nav__active-pill"
                      transition={MOTION_SPRING.glassPill}
                      aria-hidden="true"
                    />
                  )}
                  <span className="glass-nav__link-text">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="glass-nav__actions">
            <button type="button" className="glass-nav__cta" onClick={onRegisterClick}>
              <span>Register Soon</span>
              <ArrowUpRight size={14} />
            </button>

            <button
              type="button"
              className="glass-nav__menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-glass-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.28, ease: MOTION_EASE.apple }}
          >
            <div className="mobile-glass-drawer__inner">
              <div className="mobile-glass-drawer__eyebrow">
                <span className="dot" /> {EVENT_META.eventDatesShort} · ONLINE ACROSS INDIA
              </div>
              <nav aria-label="Mobile navigation">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="mobile-glass-drawer__link"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 + i * 0.045,
                      duration: 0.42,
                      ease: MOTION_EASE.expo,
                    }}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="idx">0{i + 1}</span>
                    <span>{link.label}</span>
                    <ArrowUpRight size={18} />
                  </motion.a>
                ))}
              </nav>

              <button
                type="button"
                className="mobile-glass-drawer__cta"
                onClick={() => {
                  setMobileOpen(false);
                  onRegisterClick();
                }}
              >
                Registration Opening Soon <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
