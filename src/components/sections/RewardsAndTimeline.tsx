'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Network, Users, Sparkles, Check, Clock } from 'lucide-react';
import { REWARDS, RewardItem, TIMELINE_MILESTONES } from '@/lib/event-config';
import { MOTION_EASE, VIEWPORT_ONCE, waterfallDelay } from '@/lib/motion';
import { GlassCard } from '@/components/glass/LiquidGlass';

function RewardIcon({ iconKey }: { iconKey: RewardItem['iconKey'] }) {
  switch (iconKey) {
    case 'award':
      return <Award size={22} strokeWidth={1.6} />;
    case 'network':
      return <Network size={22} strokeWidth={1.6} />;
    case 'users':
      return <Users size={22} strokeWidth={1.6} />;
    case 'sparkles':
      return <Sparkles size={22} strokeWidth={1.6} />;
  }
}

export function RewardsAndTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <>
      {/* 05 · TIMELINE (Exact Schedule: 10, 12, 16, 17 Jan 2027) */}
      <section className="timeline-editorial" id="timeline">
        <div className="wrap">
          <div className="timeline-editorial__head">
            <motion.div
              className="section-index is-dark"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
            >
              <span className="section-index__num">05</span>
              <span className="section-index__line" />
              <span className="section-index__label">EVENT TIMELINE</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.78, ease: MOTION_EASE.expo, delay: 0.06 }}
            >
              Mark every date.
              <br />
              <span>The event runs through 17 January.</span>
            </motion.h2>
          </div>

          <div ref={timelineRef} className="timeline-rail">
            <div className="timeline-rail__track" aria-hidden="true">
              <motion.div
                className="timeline-rail__fill"
                style={{ scaleX: lineScale, transformOrigin: '0% 50%' }}
              />
            </div>

            <div className="timeline-milestones">
              {TIMELINE_MILESTONES.map((m, idx) => (
                <motion.article
                  key={m.id}
                  className={`milestone-item ${m.status === 'active' ? 'is-active' : ''} ${m.status === 'finale' ? 'is-finale' : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.68,
                    ease: MOTION_EASE.expo,
                    delay: waterfallDelay(idx, 0.08, 0.09),
                  }}
                >
                  <div className="milestone-node">
                    <span className="milestone-dot" />
                  </div>
                  <small className="milestone-phase">{m.stage}</small>
                  <span className="milestone-date">{m.date}</span>
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 · REWARDS & FUTURE SPONSORS */}
      <section className="rewards-section" id="rewards">
        <div className="rewards-section__orb" aria-hidden="true" />
        <div className="wrap">
          <div className="rewards-head">
            <div>
              <motion.div
                className="section-index is-dark"
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
              >
                <span className="section-index__num">06</span>
                <span className="section-index__line" />
                <span className="section-index__label">REWARDS &amp; RECOGNITION</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.78, ease: MOTION_EASE.expo, delay: 0.06 }}
              >
                Confirmed benefits.
                <br />
                <span>More prizes to be announced.</span>
              </motion.h2>
            </div>

            <motion.p
              className="rewards-sub"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.68, ease: MOTION_EASE.apple, delay: 0.14 }}
            >
              Additional rewards and cash prizes will be revealed after partnership and sponsorship
              confirmations.
            </motion.p>
          </div>

          <div className="rewards-bento">
            {REWARDS.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.72,
                  ease: MOTION_EASE.expo,
                  delay: waterfallDelay(idx, 0.08, 0.09),
                }}
                className={`rewards-bento__cell ${!item.confirmed ? 'is-tba' : ''}`}
              >
                <GlassCard
                  variant={item.confirmed ? 'dark' : 'aqua'}
                  tilt
                  className="reward-glass-card"
                >
                  <div className="reward-glass-card__top">
                    <span className="reward-icon">
                      <RewardIcon iconKey={item.iconKey} />
                    </span>
                    <span className={`reward-tag ${item.confirmed ? 'is-confirmed' : 'is-tba'}`}>
                      {item.confirmed ? <Check size={11} /> : <Clock size={11} />}
                      {item.tag}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="reward-index" aria-hidden="true">
                    {item.index}
                  </span>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Dedicated Sponsor & Partner Placeholder Rail */}
          <div className="sponsor-slots">
            <div className="sponsor-slots__head">
              <span>SPONSORS &amp; PARTNERS</span>
              <small>TO BE ANNOUNCED</small>
            </div>
            <div className="sponsor-slots__grid">
              {['PARTNER SLOT 01', 'PARTNER SLOT 02', 'PARTNER SLOT 03', 'PARTNER SLOT 04'].map(
                (label) => (
                  <div key={label} className="sponsor-slot">
                    {label}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
