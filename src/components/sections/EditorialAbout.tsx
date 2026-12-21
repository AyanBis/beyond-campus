'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EVENT_META, NARRATIVE_PHASES } from '@/lib/event-config';
import { MOTION_EASE, VIEWPORT_ONCE } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

export function EditorialAbout() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !statementRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        statementRef.current,
        { scale: 0.94, opacity: 0.85 },
        {
          scale: 1.03,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Continuous kinetic ticker connecting hero to editorial section */}
      <div className="kinetic-ribbon" aria-hidden="true">
        <div className="kinetic-ribbon__track">
          {Array.from({ length: 4 }).map((_, i) => (
            <div className="kinetic-ribbon__set" key={i}>
              {NARRATIVE_PHASES.map((phase) => (
                <span key={`${i}-${phase}`} className="kinetic-ribbon__item">
                  <b>{phase}</b>
                  <i />
                </span>
              ))}
              <span className="kinetic-ribbon__item is-accent">
                <b>{EVENT_META.name}</b>
                <i />
              </span>
            </div>
          ))}
        </div>
      </div>

      <section ref={sectionRef} className="about-editorial" id="about">
        <div className="wrap">
          <motion.div
            className="section-index"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
          >
            <span className="section-index__num">01</span>
            <span className="section-index__line" />
            <span className="section-index__label">ABOUT BEYOND CAMPUS</span>
          </motion.div>

          <div ref={statementRef} className="about-editorial__statement">
            <motion.h2
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.82, ease: MOTION_EASE.expo }}
            >
              Big change starts with{' '}
              <span className="about-editorial__highlight">a problem you live every day.</span>
            </motion.h2>
          </div>

          <div className="about-editorial__split">
            <motion.div
              className="about-editorial__left"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.72, ease: MOTION_EASE.apple, delay: 0.08 }}
            >
              <p className="about-editorial__lead">
                An online campus innovation challenge by {EVENT_META.organiser} for students ready
                to turn everyday friction into researched, practical solutions.
              </p>
              <a href="#challenge" className="editorial-link">
                See how problems become potential <ArrowUpRight size={16} />
              </a>
            </motion.div>

            <motion.div
              className="about-editorial__right"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.72, ease: MOTION_EASE.apple, delay: 0.16 }}
            >
              <p>
                Beyond Campus invites college students across India to identify genuine problems
                within their own campuses, investigate them with real evidence, design thoughtful
                solutions and present them as pitch decks.
              </p>
              <p>
                The strongest {EVENT_META.shortlistCount} submissions are shortlisted for a live
                online pitching and evaluation round.
              </p>
            </motion.div>
          </div>

          {/* Architectural hairline metrics row — no generic boxes */}
          <div className="about-metrics">
            {[
              { value: '15', label: 'Teams shortlisted for the live online final' },
              { value: '1–4', label: 'Participants permitted per team' },
              { value: '100%', label: 'Online across colleges in India' },
              { value: '08 JAN', label: 'Pitch deck submission deadline (2027)' },
            ].map((m, idx) => (
              <motion.div
                key={m.label}
                className="about-metric"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.65,
                  ease: MOTION_EASE.expo,
                  delay: 0.06 + idx * 0.08,
                }}
              >
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
