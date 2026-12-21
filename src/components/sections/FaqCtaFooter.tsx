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
      {/* SECTION 08: FAQ — Minimal refined editorial accordion */}
      <section className="faq-editorial" id="faq">
        <div className="wrap">
          <div className="faq-layout">
            <div className="faq-left">
              <motion.div
                className="section-index"
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
              >
                <span className="section-index__num">08</span>
                <span className="section-index__line" />
                <span className="section-index__label">FAQ</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.72, ease: MOTION_EASE.expo, delay: 0.06 }}
              >
                Clear answers
                <br />
                <span>before you begin.</span>
              </motion.h2>
              <p className="faq-hint">
                Everything you need to know about eligibility, team size, format and deadlines.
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

      {/* SECTION 09: FINAL CTA — Full-width cinematic morphing aurora finale */}
      <section className="final-cta" id="register">
        <div className="final-cta__aurora" aria-hidden="true" />
        <div className="final-cta__grid" aria-hidden="true" />
        <div className="final-cta__watermark" aria-hidden="true">
          BC.
        </div>

        <div className="wrap final-cta__inner">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: MOTION_EASE.expo }}
          >
            <GlassBadge variant="cyan" pulse>
              DEADLINE · {EVENT_META.deadlineShort}
            </GlassBadge>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.85, ease: MOTION_EASE.expo, delay: 0.08 }}
          >
            Your campus has
            <br />
            problems. <span>Make them</span>
            <br />
            <span>your starting point.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.72, ease: MOTION_EASE.apple, delay: 0.16 }}
          >
            Participate solo or with a team of up to four. Research deeply, build a thoughtful pitch
            deck and compete online with students across India.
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

      {/* SECTION 10: FOOTER */}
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
              {EVENT_META.tagline}
              <br />
              An initiative by {EVENT_META.organiser}.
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
                Unstop <span>SOON</span>
              </button>
              <button type="button" onClick={onRegisterClick}>
                Devfolio <span>SOON</span>
              </button>
              <button type="button" onClick={onRegisterClick}>
                Pitch Submission <span>SOON</span>
              </button>
              <button type="button" onClick={onRegisterClick}>
                Discord Community <span>SOON</span>
              </button>
            </div>
          </div>
        </div>

        <div className="wrap site-footer__bottom">
          <span>© 2026 {EVENT_META.name} · {EVENT_META.organiser.toUpperCase()}</span>
          <span>ONLINE ACROSS INDIA · DEADLINE {EVENT_META.deadlineShort}</span>
        </div>
      </footer>
    </>
  );
}
