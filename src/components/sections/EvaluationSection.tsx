'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { EVENT_META, JUDGING_CRITERIA } from '@/lib/event-config';
import { MOTION_EASE, VIEWPORT_ONCE, waterfallDelay } from '@/lib/motion';
import { GlassCard } from '@/components/glass/LiquidGlass';

const RADIUS = 88;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function EvaluationSection() {
  const [hoveredId, setHoveredId] = useState<string>(JUDGING_CRITERIA[0].id);
  const active = JUDGING_CRITERIA.find((c) => c.id === hoveredId) ?? JUDGING_CRITERIA[0];

  // Build radial ring arc offsets for the exact 100% rubric
  let cumulative = 0;
  const segments = JUDGING_CRITERIA.map((c, idx) => {
    const startPct = cumulative;
    cumulative += c.pct;
    const dashLen = (c.pct / 100) * CIRCUMFERENCE - 6;
    const offset = -(startPct / 100) * CIRCUMFERENCE;
    const shades = ['#27C9D8', '#4CD4E0', '#8BDCE4', '#087DA2', '#1BA8B8', '#C9F3F4'];
    return {
      ...c,
      dashLen: Math.max(dashLen, 4),
      offset,
      color: shades[idx % shades.length],
    };
  });

  return (
    <section className="eval-section" id="evaluation">
      <div className="eval-section__glow" aria-hidden="true" />
      <div className="wrap">
        <div className="eval-head">
          <motion.div
            className="section-index is-dark"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
          >
            <span className="section-index__num">05</span>
            <span className="section-index__line" />
            <span className="section-index__label">EVALUATION RUBRIC</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.78, ease: MOTION_EASE.expo, delay: 0.06 }}
          >
            Measured clarity.
            <br />
            <span>100 points total.</span>
          </motion.h2>
        </div>

        <div className="eval-layout">
          {/* Interactive radial chart card */}
          <GlassCard variant="dark" className="eval-radar-card">
            <div className="eval-ring-wrap">
              <svg viewBox="0 0 220 220" className="eval-ring-svg" aria-label="Judging criteria breakdown ring">
                <circle
                  cx="110"
                  cy="110"
                  r={RADIUS}
                  fill="none"
                  stroke="rgba(201, 243, 244, 0.08)"
                  strokeWidth="14"
                />
                {segments.map((seg) => {
                  const isActive = seg.id === active.id;
                  return (
                    <motion.circle
                      key={seg.id}
                      cx="110"
                      cy="110"
                      r={RADIUS}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={isActive ? 18 : 11}
                      strokeLinecap="round"
                      strokeDasharray={`${seg.dashLen} ${CIRCUMFERENCE}`}
                      strokeDashoffset={seg.offset}
                      transform="rotate(-90 110 110)"
                      style={{
                        cursor: 'pointer',
                        opacity: isActive ? 1 : 0.42,
                        transition: 'stroke-width 0.3s ease, opacity 0.3s ease',
                      }}
                      onMouseEnter={() => setHoveredId(seg.id)}
                      onClick={() => setHoveredId(seg.id)}
                    />
                  );
                })}
              </svg>

              <div className="eval-ring-center">
                <strong>{active.pct}%</strong>
                <span>{active.name}</span>
              </div>
            </div>

            <p className="eval-active-note">{active.note}</p>

            <div className="eval-shortlist-band">
              <span className="num">{EVENT_META.shortlistCount}</span>
              <div>
                <strong>Finalist Teams Shortlisted</strong>
                <small>Invited to the live online pitching and evaluation round</small>
              </div>
            </div>
          </GlassCard>

          {/* Interactive criteria progress bars */}
          <div className="eval-bars">
            {JUDGING_CRITERIA.map((c, idx) => {
              const isActive = c.id === active.id;
              return (
                <motion.button
                  key={c.id}
                  type="button"
                  className={`eval-bar-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setHoveredId(c.id)}
                  onFocus={() => setHoveredId(c.id)}
                  onClick={() => setHoveredId(c.id)}
                  initial={{ opacity: 0, x: 26 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.62,
                    ease: MOTION_EASE.expo,
                    delay: waterfallDelay(idx, 0.06, 0.065),
                  }}
                >
                  <div className="eval-bar-row__meta">
                    <span className="eval-bar-row__idx">0{idx + 1}</span>
                    <span className="eval-bar-row__name">{c.name}</span>
                    <strong className="eval-bar-row__pct">{c.pct}%</strong>
                  </div>
                  <div className="eval-bar-track">
                    <motion.div
                      className="eval-bar-fill"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: c.pct / 20 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.9,
                        ease: MOTION_EASE.expo,
                        delay: waterfallDelay(idx, 0.14, 0.07),
                      }}
                      style={{ transformOrigin: '0% 50%' }}
                    />
                  </div>
                </motion.button>
              );
            })}
            <p className="eval-footnote">
              Final pitching format and schedule will be shared directly with the 15 shortlisted teams.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
