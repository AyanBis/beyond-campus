'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  FileArchive,
  Box,
} from 'lucide-react';
import { DECK_SLIDES, EVENT_META, SUBMISSION_DELIVERABLES } from '@/lib/event-config';
import { MOTION_EASE, VIEWPORT_ONCE } from '@/lib/motion';

function DeliverableIcon({ iconKey }: { iconKey: 'deck' | 'doc' | 'proto' }) {
  if (iconKey === 'deck') return <FileText size={22} />;
  if (iconKey === 'doc') return <FileArchive size={22} />;
  return <Box size={22} />;
}

export function SubmissionDeckSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = DECK_SLIDES[slideIdx];

  const prev = () => setSlideIdx((i) => (i === 0 ? DECK_SLIDES.length - 1 : i - 1));
  const next = () => setSlideIdx((i) => (i === DECK_SLIDES.length - 1 ? 0 : i + 1));

  return (
    <section className="deck-section" id="submission">
      <div className="wrap">
        <div className="deck-header-row">
          <motion.div
            className="section-index is-dark"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
          >
            <span className="section-index__num">03</span>
            <span className="section-index__line" />
            <span className="section-index__label">SUBMISSION REQUIREMENTS</span>
          </motion.div>

          <div className="deck-head-split">
            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.78, ease: MOTION_EASE.expo, delay: 0.06 }}
            >
              Three submission slots.
              <br />
              <span>Deadline: 10 January 2027.</span>
            </motion.h2>
            <p className="deck-head-sub">
              Clearly prepare your required pitch deck and supporting document before the deadline.
              A prototype or demo can also be submitted in the dedicated optional slot.
            </p>
          </div>
        </div>

        {/* Prominent 3 Deliverable Requirement Cards */}
        <div className="deliverable-grid">
          {SUBMISSION_DELIVERABLES.map((item, idx) => (
            <motion.article
              key={item.index}
              className={`deliverable-card ${item.tag === 'OPTIONAL' ? 'is-optional' : ''}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, ease: MOTION_EASE.expo, delay: idx * 0.08 }}
            >
              <div className="deliverable-card__top">
                <span className="deliverable-icon">
                  <DeliverableIcon iconKey={item.iconKey} />
                </span>
                <span className={`deliverable-tag ${item.tag === 'OPTIONAL' ? 'is-opt' : 'is-req'}`}>
                  {item.tag}
                </span>
              </div>
              <div className="deliverable-spec">{item.spec}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <small>{item.note}</small>
            </motion.article>
          ))}
        </div>

        {/* Interactive 8-Slide Recommended Pitch Deck Explorer */}
        <div className="deck-grid">
          <div className="deck-left">
            <span className="deck-kicker">RECOMMENDED PITCH DECK GUIDE</span>
            <h3>
              Build an 8–10 slide
              <br />
              <span>pitch deck that lands.</span>
            </h3>
            <p className="deck-intro">
              Use this recommended 8-slide backbone to prove you understand the campus problem,
              validated it with evidence and built a realistic solution.
            </p>

            <div className="deadline-monolith">
              <div className="deadline-monolith__eyebrow">
                <span className="pulse-dot" /> SUBMISSION DEADLINE
              </div>
              <div className="deadline-monolith__date">
                <span className="day">{EVENT_META.deadlineDay}</span>
                <div className="my">
                  <b>{EVENT_META.deadlineMonth}</b>
                  <small>{EVENT_META.deadlineYear}</small>
                </div>
              </div>
              <p>Portal link placeholder — will open once announced by {EVENT_META.organiserLabel}.</p>
            </div>
          </div>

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
                    <span className="deck-active-slide__brand">PITCH DECK: 8–10 SLIDES</span>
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
