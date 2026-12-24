'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, CalendarDays, Users, MonitorPlay, ArrowRight } from 'lucide-react';
import { PROCESS_STAGES, ProcessStage } from '@/lib/event-config';
import { MOTION_EASE, MOTION_SPRING, VIEWPORT_ONCE } from '@/lib/motion';

function StageVisual({ stage }: { stage: ProcessStage['key'] }) {
  if (stage === 'identify') {
    return (
      <div className="stage-vis" aria-hidden="true">
        <div className="vis-grid-bg" />
        <svg viewBox="0 0 360 230" className="vis-svg">
          <polygon points="180,32 250,68 180,104 110,68" fill="rgba(199,44,67,0.3)" stroke="#F5EDEE" strokeOpacity="0.55" />
          <polygon points="110,68 180,104 180,152 110,116" fill="rgba(53,11,22,0.85)" stroke="#C72C43" strokeOpacity="0.5" />
          <polygon points="250,68 180,104 180,152 250,116" fill="rgba(114,28,44,0.65)" stroke="#C72C43" strokeOpacity="0.55" />

          <polygon points="82,118 124,140 82,162 40,140" fill="rgba(199,44,67,0.22)" stroke="#C72C43" strokeOpacity="0.6" />
          <polygon points="40,140 82,162 82,190 40,168" fill="rgba(22,9,13,0.9)" stroke="#721C2C" strokeOpacity="0.5" />
          <polygon points="124,140 82,162 82,190 124,168" fill="rgba(53,11,22,0.85)" stroke="#721C2C" strokeOpacity="0.5" />

          <polygon points="278,122 320,144 278,166 236,144" fill="rgba(37,217,232,0.16)" stroke="#25D9E8" strokeOpacity="0.55" />
          <polygon points="236,144 278,166 278,194 236,172" fill="rgba(22,9,13,0.9)" stroke="#25D9E8" strokeOpacity="0.35" />
          <polygon points="320,144 278,166 278,194 320,172" fill="rgba(53,11,22,0.8)" stroke="#25D9E8" strokeOpacity="0.35" />

          <path d="M180 68 Q130 90 82 140" fill="none" stroke="#25D9E8" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M180 68 Q230 92 278 144" fill="none" stroke="#C72C43" strokeWidth="1.4" strokeDasharray="4 4" />

          <circle cx="180" cy="68" r="6" fill="#25D9E8" />
          <circle cx="180" cy="68" r="14" fill="none" stroke="#25D9E8" strokeOpacity="0.55" />
          <circle cx="82" cy="140" r="4.5" fill="#F5EDEE" />
          <circle cx="278" cy="144" r="4.5" fill="#25D9E8" />
        </svg>
        <div className="vis-tag vis-tag--tl">HOSTELS · MOBILITY</div>
        <div className="vis-tag vis-tag--br">ACADEMICS · OPERATIONS</div>
      </div>
    );
  }

  if (stage === 'research') {
    return (
      <div className="stage-vis" aria-hidden="true">
        <div className="vis-grid-bg" />
        <div className="validate-cards">
          <div className="val-mini-card">
            <span className="val-mini-card__label">SURVEY INSIGHTS</span>
            <div className="val-mini-bars">
              <i style={{ width: '82%' }} />
              <i style={{ width: '64%' }} />
              <i style={{ width: '91%' }} />
            </div>
          </div>
          <div className="val-mini-card is-offset">
            <span className="val-mini-card__label">STAKEHOLDER INTERVIEWS</span>
            <div className="val-dots">
              <span />
              <span />
              <span />
              <span />
              <span className="is-accent" />
            </div>
          </div>
          <div className="val-mini-card">
            <span className="val-mini-card__label">VERIFIED ROOT CAUSE</span>
            <strong>Observation → Evidence</strong>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'develop') {
    return (
      <div className="stage-vis" aria-hidden="true">
        <div className="vis-grid-bg" />
        <div className="develop-stack">
          <div className="dev-item">
            <span>01 · REQUIRED</span>
            <strong>Pitch Deck · 8–10 Slides</strong>
          </div>
          <div className="dev-item">
            <span>02 · REQUIRED</span>
            <strong>Supporting Doc · Less than 10 MB</strong>
          </div>
          <div className="dev-item is-optional">
            <span>03 · OPTIONAL</span>
            <strong>Prototype or Demo</strong>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-vis" aria-hidden="true">
      <div className="vis-grid-bg" />
      <div className="present-deck">
        <div className="p-layer p-layer--3" />
        <div className="p-layer p-layer--2" />
        <div className="p-layer p-layer--1">
          <div className="p-layer__top">
            <span>EVALUATION PIPELINE</span>
            <span>ONLINE</span>
          </div>
          <div className="p-stat-row">
            <div>
              <CalendarDays size={13} />
              <strong>10 JAN</strong>
              <small>Submit</small>
            </div>
            <div>
              <Users size={13} />
              <strong>16 JAN</strong>
              <small>Semi-Final</small>
            </div>
            <div>
              <MonitorPlay size={13} />
              <strong>17 JAN</strong>
              <small>Final (Top 10)</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProcessSection() {
  const [active, setActive] = useState(0);
  const current = PROCESS_STAGES[active];
  const progressPct = ((active + 1) / PROCESS_STAGES.length) * 100;

  return (
    <section className="process-journey" id="process">
      <div className="wrap">
        <div className="process-journey__head">
          <motion.div
            className="section-index is-dark"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
          >
            <span className="section-index__num">02</span>
            <span className="section-index__line" />
            <span className="section-index__label">HOW IT WORKS</span>
          </motion.div>

          <div className="process-journey__head-grid">
            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.78, ease: MOTION_EASE.expo, delay: 0.06 }}
            >
              From submission on 10 Jan
              <br />
              <span>to the final on 17 Jan.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: MOTION_EASE.apple, delay: 0.14 }}
            >
              Submissions close on 10 January 2027, followed by shortlisting on 12 January, live
              Semi-Finals on 16 January, and the Final Online Pitch for the Top 10 teams on 17
              January.
            </motion.p>
          </div>
        </div>

        <div className="journey-path-wrap">
          <div className="journey-path-track" aria-hidden="true">
            <motion.div
              className="journey-path-fill"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
            />
          </div>

          <div className="journey-nodes" role="tablist" aria-label="Competition stages">
            {PROCESS_STAGES.map((stage, idx) => {
              const isSelected = active === idx;
              const isPassed = idx <= active;
              return (
                <button
                  key={stage.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`journey-node ${isSelected ? 'is-active' : ''} ${isPassed ? 'is-passed' : ''}`}
                  onClick={() => setActive(idx)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="journey-node-halo"
                      className="journey-node__halo"
                      transition={MOTION_SPRING.glassPill}
                      aria-hidden="true"
                    />
                  )}
                  <span className="journey-node__dot">{stage.number}</span>
                  <div className="journey-node__text">
                    <strong>{stage.title}</strong>
                    <span>{stage.headline}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="journey-stage-shell">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              className="journey-stage-panel"
              initial={{ opacity: 0, y: 26, rotateX: 6, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, rotateX: -5, filter: 'blur(6px)' }}
              transition={{ duration: 0.5, ease: MOTION_EASE.expo }}
            >
              <div className="journey-stage-info">
                <div className="journey-stage-badge">
                  <span>STAGE {current.number} / 04</span>
                  <span className="dot" />
                  <b>{current.title}</b>
                </div>

                <h3>{current.headline}</h3>
                <p className="journey-stage-desc">{current.description}</p>

                <div className="journey-list-block">
                  <span className="journey-list-label">{current.listLabel}</span>
                  <ul className="journey-chips">
                    {current.listItems.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={13} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {current.secondaryItems && current.secondaryLabel && (
                  <div className="journey-list-block">
                    <span className="journey-list-label">{current.secondaryLabel}</span>
                    <div className="journey-format-pills">
                      {current.secondaryItems.map((fmt) => (
                        <span key={fmt}>{fmt}</span>
                      ))}
                    </div>
                  </div>
                )}

                {current.note && <p className="journey-note">{current.note}</p>}

                <div className="journey-outcome">
                  <span>EXPECTED OUTCOME</span>
                  <strong>{current.expectedOutcome}</strong>
                </div>

                {active < PROCESS_STAGES.length - 1 && (
                  <button
                    type="button"
                    className="journey-next-btn"
                    onClick={() => setActive((i) => Math.min(i + 1, PROCESS_STAGES.length - 1))}
                  >
                    Next stage: {PROCESS_STAGES[active + 1].title} <ArrowRight size={15} />
                  </button>
                )}
              </div>

              <div className="journey-stage-visual">
                <StageVisual stage={current.key} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
