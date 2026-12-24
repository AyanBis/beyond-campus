'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus, Minus, ArrowUp } from 'lucide-react';
import { EVENT_META, FAQS, NAV_LINKS } from '@/lib/event-config';
import { MOTION_EASE, VIEWPORT_ONCE } from '@/lib/motion';
import { GlassBadge, GlassButton } from '@/components/glass/LiquidGlass';

interface FaqCtaFooterProps {
  onRegisterClick: () => void;
}

export function FaqCtaFooter({ onRegisterClick }: FaqCtaFooterProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* 07 · COMPLETE 17-ITEM FAQ */}
      <section className="faq-editorial" id="faq">
        <div className="wrap">
          <div className="faq-layout">
            <div className="faq-left">
              <motion.div
                className="section-index is-dark"
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
              >
                <span className="section-index__num">07</span>
                <span className="section-index__line" />
                <span className="section-index__label">FAQ</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.72, ease: MOTION_EASE.expo, delay: 0.06 }}
              >
                Everything you
                <br />
                <span>need to know.</span>
              </motion.h2>
              <p className="faq-hint">
                Answers covering eligibility, team size, submission requirements, shortlisting,
                16–17 January rounds and confirmed rewards.
              </p>
            </div>

            <div className="faq-accordion">
              {FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div className={`faq-row ${isOpen ? 'is-open' : ''}`} key={item.q}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                    >
                      <span className="faq-q">{item.q}</span>
                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.34, ease: MOTION_EASE.expo }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="faq-a">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 08 · FINAL CTA */}
      <section className="final-cta" id="register">
        <div className="final-cta__aurora" aria-hidden="true" />
        <div className="final-cta__grid" aria-hidden="true" />
        <div className="final-cta__watermark" aria-hidden="true">
          HYC
        </div>

        <div className="wrap final-cta__inner">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: MOTION_EASE.expo }}
          >
            <GlassBadge variant="cyan" pulse>
              SUBMIT BY {EVENT_META.deadlineShort} · LIVE {EVENT_META.eventDatesShort}
            </GlassBadge>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.85, ease: MOTION_EASE.expo, delay: 0.08 }}
          >
            {EVENT_META.name}
            <br />
            <span>Fix what you walk past.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.72, ease: MOTION_EASE.apple, delay: 0.16 }}
          >
            Form a team of 1–4. Submit your 8–10 slide pitch deck and supporting document (less than
            10 MB) by 10 January 2027. After the semi-final on 16 January, the final 10 teams pitch
            live to external judges on 17 January.
          </motion.p>

          <motion.div
            className="final-cta__actions"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.72, ease: MOTION_EASE.apple, delay: 0.24 }}
          >
            <GlassButton variant="primary" onClick={onRegisterClick}>
              Registration opening soon <ArrowUpRight size={16} />
            </GlassButton>
            <GlassButton variant="glass" href="#top">
              Back to top <ArrowUp size={15} />
            </GlassButton>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="wrap site-footer__top">
          <div className="site-footer__brand">
            <Image
              src="/startup-grind-kiit-logo.webp"
              alt="Startup Grind KIIT"
              width={415}
              height={143}
            />
            <p>
              <strong>{EVENT_META.name}</strong> — {EVENT_META.statement}
              <br />
              An official {EVENT_META.organiserLabel} initiative.
            </p>
          </div>

          <div className="site-footer__cols">
            <div>
              <b>EXPLORE</b>
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>

            <div>
              <b>PORTALS</b>
              <button type="button" onClick={onRegisterClick}>
                Unstop Registration <span>SOON</span>
              </button>
              <button type="button" onClick={onRegisterClick}>
                Startup Grind Event Page <span>SOON</span>
              </button>
              <button type="button" onClick={onRegisterClick}>
                Pitch Submission <span>SOON</span>
              </button>
              <button type="button" onClick={onRegisterClick}>
                Prototype Upload <span>OPTIONAL</span>
              </button>
            </div>
          </div>
        </div>

        <div className="wrap site-footer__bottom">
          <span>
            © 2026 {EVENT_META.name} · {EVENT_META.organiser}
          </span>
          <span>
            DEADLINE {EVENT_META.deadlineShort} · FINALS {EVENT_META.eventDatesShort}
          </span>
        </div>
      </footer>
    </>
  );
}
