'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { EVENT_META } from '@/lib/event-config';

const SESSION_KEY = 'bc_curtain_intro_played_v1';
const PANEL_COUNT = 7;

interface CurtainIntroProps {
  onComplete: () => void;
}

export function CurtainIntro({ onComplete }: CurtainIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [visible, setVisible] = useState(true);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setVisible(false);
    onComplete();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (tlRef.current) {
      tlRef.current.kill();
    }
    finish();
  }, [finish]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      alreadyPlayed = false;
    }

    if (prefersReduced || alreadyPlayed) {
      setVisible(false);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];
      const chars = titleRef.current?.querySelectorAll('.curtain-char') ?? [];

      gsap.set(panels, { yPercent: 0, rotateX: 0, scale: 1, transformOrigin: '50% 0%' });
      gsap.set(brandRef.current, { opacity: 0, y: 18, filter: 'blur(8px)' });
      gsap.set(chars, { yPercent: 115, opacity: 0 });
      gsap.set(taglineRef.current, { opacity: 0, y: 14 });
      gsap.set(sweepRef.current, { xPercent: -120, opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        onComplete: () => {
          finish();
        },
      });
      tlRef.current = tl;

      tl.to(brandRef.current, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.55,
      })
        .to(
          chars,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: { each: 0.032, from: 'center' },
            ease: 'expo.out',
          },
          '-=0.22'
        )
        .to(
          taglineRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
          },
          '-=0.32'
        )
        .to(
          sweepRef.current,
          {
            xPercent: 130,
            opacity: 0.9,
            duration: 0.72,
            ease: 'power2.inOut',
          },
          '-=0.2'
        )
        .to(
          [brandRef.current, titleRef.current, taglineRef.current],
          {
            opacity: 0,
            y: -26,
            filter: 'blur(6px)',
            duration: 0.42,
            ease: 'power3.in',
          },
          '+=0.08'
        )
        // Independent perspective curtain panel drop with varied timing & rotation
        .to(
          panels,
          {
            yPercent: (i: number) => (i % 2 === 0 ? 112 : -112),
            rotateX: (i: number) => (i % 2 === 0 ? -18 : 18),
            rotateY: (i: number) => (i - 3) * 2.8,
            scale: 0.96,
            duration: (i: number) => 0.78 + (i % 3) * 0.14,
            stagger: {
              each: 0.055,
              from: 'center',
            },
            ease: 'power4.inOut',
          },
          '-=0.14'
        )
        .to(
          rootRef.current,
          {
            opacity: 0,
            duration: 0.18,
          },
          '-=0.16'
        );
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [finish, onComplete]);

  if (!visible) return null;

  const letters = EVENT_META.name.split('');

  return (
    <div
      ref={rootRef}
      className="curtain-root"
      role="region"
      aria-label="Beyond Campus opening sequence"
    >
      <div className="curtain-panels" aria-hidden="true">
        {Array.from({ length: PANEL_COUNT }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            className="curtain-panel"
            style={{
              left: `${(i / PANEL_COUNT) * 100}%`,
              width: `${100 / PANEL_COUNT + 0.25}%`,
            }}
          >
            <div className="curtain-panel__sheen" />
            <div className="curtain-panel__edge" />
          </div>
        ))}
      </div>

      <div ref={sweepRef} className="curtain-sweep" aria-hidden="true" />

      <div className="curtain-center">
        <div ref={brandRef} className="curtain-brand">
          <Image
            src="/startup-grind-kiit-logo.webp"
            alt="Startup Grind KIIT"
            width={415}
            height={143}
            priority
          />
        </div>

        <div ref={titleRef} className="curtain-title" aria-label={EVENT_META.name}>
          {letters.map((ch, idx) => (
            <span key={`${ch}-${idx}`} className="curtain-char-mask">
              <span className="curtain-char">{ch === ' ' ? '\u00A0' : ch}</span>
            </span>
          ))}
        </div>

        <div ref={taglineRef} className="curtain-tagline">
          {EVENT_META.tagline}
        </div>
      </div>

      <button type="button" className="curtain-skip" onClick={handleSkip}>
        Skip intro <ArrowRight size={13} />
      </button>
    </div>
  );
}
