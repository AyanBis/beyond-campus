'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Users, Award, Info } from 'lucide-react';
import { EVALUATION_STAGES, EVENT_META } from '@/lib/event-config';
import { MOTION_EASE, VIEWPORT_ONCE, waterfallDelay } from '@/lib/motion';
import { GlassCard } from '@/components/glass/LiquidGlass';

export function EvaluationSection() {
  return (
    <section className="eval-section" id="evaluation">
      <div className="eval-section__glow" aria-hidden="true" />
      <div className="wrap">
        <div className="eval-head-split">
          <div>
            <motion.div
              className="section-index is-dark"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
            >
              <span className="section-index__num">04</span>
              <span className="section-index__line" />
              <span className="section-index__label">EVALUATION PROCESS</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.78, ease: MOTION_EASE.expo, delay: 0.06 }}
            >
              Three stages.
              <br />
              <span>Top {EVENT_META.finalistCount} reach the final.</span>
            </motion.h2>
          </div>

          <motion.div
            className="eval-top10-stamp"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, ease: MOTION_EASE.expo, delay: 0.12 }}
          >
            <strong>10</strong>
            <span>
              TEAMS QUALIFY
              <br />
              FOR FINAL ON
              <br />
              <b>17 JAN 2027</b>
            </span>
          </motion.div>
        </div>

        <div className="eval-rounds-grid">
          {EVALUATION_STAGES.map((stage, idx) => (
            <motion.div
              key={stage.round}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.7,
                ease: MOTION_EASE.expo,
                delay: waterfallDelay(idx, 0.06, 0.1),
              }}
            >
              <GlassCard
                variant={stage.highlight ? 'aqua' : 'dark'}
                tilt
                className="eval-round-card"
              >
                <div className="eval-round-card__top">
                  <span className="eval-round-badge">{stage.round}</span>
                  <span className="eval-round-date">{stage.date}</span>
                </div>

                <h3>{stage.title}</h3>

                <div className="eval-panel-chip">
                  {stage.highlight ? <Award size={14} /> : idx === 1 ? <Users size={14} /> : <ShieldCheck size={14} />}
                  <span>{stage.panel}</span>
                </div>

                <p>{stage.summary}</p>

                <div className="eval-round-outcome">
                  <span>OUTCOME</span>
                  <strong>{stage.outcome}</strong>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <div className="eval-disclaimer">
          <Info size={16} />
          <p>
            <strong>Judging criteria placeholder:</strong> Specific numerical scoring weights and
            detailed evaluation rubrics will be published upon organiser confirmation. The{' '}
            <em>organising evaluation panel</em> reviews Round 01 &amp; the Semi-Final (16 Jan),
            while <em>external judges</em> evaluate the Top 10 Final Round (17 Jan).
          </p>
        </div>
      </div>
    </section>
  );
}
