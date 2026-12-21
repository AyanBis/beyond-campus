'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { DECK_SLIDES, EVENT_META } from '@/lib/event-config';
import { MOTION_EASE, VIEWPORT_ONCE } from '@/lib/motion';

export function SubmissionDeckSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = DECK_SLIDES[slideIdx];

  const prev = () => setSlideIdx((i) => (i === 0 ? DECK_SLIDES.length - 1 : i - 1));
  const next = () => setSlideIdx((i) => (i === DECK_SLIDES.length - 1 ? 0 : i + 1));

  return (
    <section className="deck-section" id="submission">
      <div className="wrap">
        <div className="deck-grid">
          {/* Left editorial + Ink deadline monolith */}
          <div className="deck-left">
            <motion.div
              className="section-index"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
            >
              <span className="section-index__num">04</span>
              <span className="section-index__line" />
              <span className="section-index__label">PITCH DECK REQUIREMENTS</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.78, ease: MOTION_EASE.expo, delay: 0.06 }}
            >
              Your idea.
              <br />
              Your research.
              <br />
              <span>Your pitch.</span>
            </motion.h2>

            <motion.p
              className="deck-intro"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: MOTION_EASE.apple, delay: 0.12 }}
            >
              Your pitch deck should demonstrate that you understand the problem, have researched it
              and developed a solution worth considering. Below is the recommended 8-slide
              structure—no mandatory slide count or file format is prescribed here.
            </motion.p>

            <motion.div
              className="deadline-monolith"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.72, ease: MOTION_EASE.expo, delay: 0.18 }}
            >
              <div className="deadline-monolith__eyebrow">
                <span className="pulse-dot" /> CONFIRMED DEADLINE
              </div>
              <div className="deadline-monolith__date">
                <span className="day">{EVENT_META.deadlineDay}</span>
                <div className="my">
                  <b>{EVENT_META.deadlineMonth}</b>
                  <small>{EVENT_META.deadlineYear}</small>
                </div>
              </div>
              <p>Final date to submit your pitch deck online. Top {EVENT_META.shortlistCount} teams advance.</p>
            </motion.div>
          </div>

          {/* Right interactive dimensional 8-slide pitch deck viewer */}
          <div className="deck-right">
            <div className="deck-stack" aria-live="polite">
              <div className="deck-layer deck-layer--back-2" aria-hidden="true" />
              <div className="deck-layer deck-layer--back-1" aria-hidden="true" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.number}
                  className="deck-active-slide"
                  initial={{ opacity: 0, x: 36, rotateY: -8 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -36, rotateY: 8 }}
                  transition={{ duration: 0.42, ease: MOTION_EASE.expo }}
                >
                  <div className="deck-active-slide__chrome">
                    <span className="deck-active-slide__pill">
                      <FileText size={12} /> {slide.label} / 08
                    </span>
                    <span className="deck-active-slide__brand">RECOMMENDED STRUCTURE</span>
                  </div>

                  <div className="deck-active-slide__body">
                    <span className="deck-active-slide__num">{slide.number}</span>
                    <h3>{slide.title}</h3>
                    <p>{slide.purpose}</p>

                    <div className="deck-include-label">WHAT TO INCLUDE</div>
                    <ul className="deck-checklist">
                      {slide.include.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="deck-controls">
              <div className="deck-dots" role="tablist" aria-label="Recommended pitch deck slides">
                {DECK_SLIDES.map((s, idx) => (
                  <button
                    key={s.number}
                    type="button"
                    role="tab"
                    aria-selected={slideIdx === idx}
                    aria-label={`Slide ${s.number}: ${s.title}`}
                    className={`deck-dot-btn ${slideIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setSlideIdx(idx)}
                  >
                    {s.number}
                  </button>
                ))}
              </div>
              <div className="deck-nav-btns">
                <button type="button" onClick={prev} aria-label="Previous slide">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" onClick={next} aria-label="Next slide">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
