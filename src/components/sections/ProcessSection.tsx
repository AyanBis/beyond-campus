'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, CalendarDays, Users, MonitorPlay, ArrowRight, Sparkles } from 'lucide-react';
import { PROCESS_STAGES, ProcessStage } from '@/lib/event-config';
import { MOTION_EASE, MOTION_SPRING, VIEWPORT_ONCE } from '@/lib/motion';

/* Bespoke interactive visual composition for each stage */
function StageVisual({ stage }: { stage: ProcessStage['key'] }) {
  if (stage === 'discover') {
    return (
      <div className="stage-vis stage-vis--discover" aria-hidden="true">
        <div className="vis-grid-bg" />
        <svg viewBox="0 0 360 230" className="vis-svg">
          <defs>
            <linearGradient id="campus-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#27C9D8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#087DA2" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          {/* Isometric abstract campus blocks */}
          <polygon points="180,32 250,68 180,104 110,68" fill="url(#campus-glow)" stroke="#8BDCE4" strokeOpacity="0.6" />
          <polygon points="110,68 180,104 180,152 110,116" fill="rgba(6,54,76,0.75)" stroke="#27C9D8" strokeOpacity="0.4" />
          <polygon points="250,68 180,104 180,152 250,116" fill="rgba(8,125,162,0.45)" stroke="#27C9D8" strokeOpacity="0.45" />

          <polygon points="82,118 124,140 82,162 40,140" fill="rgba(39,201,216,0.22)" stroke="#27C9D8" strokeOpacity="0.55" />
          <polygon points="40,140 82,162 82,190 40,168" fill="rgba(6,43,59,0.75)" stroke="#27C9D8" strokeOpacity="0.3" />
          <polygon points="124,140 82,162 82,190 124,168" fill="rgba(28,89,96,0.6)" stroke="#27C9D8" strokeOpacity="0.3" />

          <polygon points="278,122 320,144 278,166 236,144" fill="rgba(39,201,216,0.2)" stroke="#8BDCE4" strokeOpacity="0.5" />
          <polygon points="236,144 278,166 278,194 236,172" fill="rgba(6,43,59,0.75)" stroke="#27C9D8" strokeOpacity="0.3" />
          <polygon points="320,144 278,166 278,194 320,172" fill="rgba(28,89,96,0.6)" stroke="#27C9D8" strokeOpacity="0.3" />

          {/* Connecting observation arcs */}
          <path d="M180 68 Q130 90 82 140" fill="none" stroke="#27C9D8" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M180 68 Q230 92 278 144" fill="none" stroke="#8BDCE4" strokeWidth="1.4" strokeDasharray="4 4" />

          {/* Problem marker pins */}
          <circle cx="180" cy="68" r="6" fill="#27C9D8" />
          <circle cx="180" cy="68" r="14" fill="none" stroke="#27C9D8" strokeOpacity="0.6" />
          <circle cx="82" cy="140" r="4.5" fill="#C9F3F4" />
          <circle cx="278" cy="144" r="4.5" fill="#C9F3F4" />
        </svg>
        <div className="vis-tag vis-tag--tl">HOSTELS · MOBILITY</div>
        <div className="vis-tag vis-tag--br">ACADEMICS · OPERATIONS</div>
      </div>
    );
  }

  if (stage === 'validate') {
    return (
      <div className="stage-vis stage-vis--validate" aria-hidden="true">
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
          <div className="val-mini-card is-bottom">
            <span className="val-mini-card__label">VERIFIED ROOT CAUSE</span>
            <strong>Observation → Evidence</strong>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'develop') {
    return (
      <div className="stage-vis stage-vis--develop" aria-hidden="true">
        <div className="vis-grid-bg" />
        <div className="develop-morph">
          <div className="dev-node dev-node--problem">
            <span>PROBLEM</span>
            <b>Validated Gap</b>
          </div>
          <div className="dev-bridge">
            <span className="dev-bridge__line" />
            <span className="dev-bridge__spark">
              <Sparkles size={14} />
            </span>
          </div>
          <div className="dev-node dev-node--solution">
            <span>SOLUTION</span>
            <b>Actionable Model</b>
          </div>
        </div>
        <div className="dev-format-strip">
          <span>Product</span>
          <span>Service</span>
          <span>Model</span>
          <span>Physical</span>
          <span>Process</span>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-vis stage-vis--present" aria-hidden="true">
      <div className="vis-grid-bg" />
      <div className="present-deck">
        <div className="p-layer p-layer--3" />
        <div className="p-layer p-layer--2" />
        <div className="p-layer p-layer--1">
          <div className="p-layer__top">
            <span>PITCH DECK</span>
            <span>ONLINE FINAL</span>
          </div>
          <div className="p-stat-row">
            <div>
              <CalendarDays size={13} />
              <strong>8 JAN 2027</strong>
              <small>Deadline</small>
            </div>
            <div>
              <Users size={13} />
              <strong>TOP 15</strong>
              <small>Shortlisted</small>
            </div>
            <div>
              <MonitorPlay size={13} />
              <strong>LIVE</strong>
              <small>Evaluation</small>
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
            className="section-index"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
          >
            <span className="section-index__num">03</span>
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
              From campus problem
              <br />
              <span>to real-world solution.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: MOTION_EASE.apple, delay: 0.14 }}
            >
              Four stages. One challenge. Identify a problem within your college, understand its
              underlying causes, develop a meaningful solution and present your idea to the Startup
              Grind evaluation panel.
            </motion.p>
          </div>
        </div>

        {/* Interconnected 4-stage node progression path */}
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

        {/* Coordinated 3D Stage Experience Panel */}
        <div className="journey-stage-shell">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              className="journey-stage-panel"
              initial={{ opacity: 0, y: 28, rotateX: 6, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -22, rotateX: -5, filter: 'blur(6px)' }}
              transition={{ duration: 0.52, ease: MOTION_EASE.expo }}
            >
              {/* Left Info Column */}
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

              {/* Right Bespoke Stage Visual */}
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
