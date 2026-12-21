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
      {/* SECTION 06: REWARDS — Deep Navy gradient + Floating Liquid Glass */}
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
                <span className="section-index__label">REWARDS & RECOGNITION</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.78, ease: MOTION_EASE.expo, delay: 0.06 }}
              >
                Recognition that
                <br />
                <span>opens real doors.</span>
              </motion.h2>
            </div>

            <motion.p
              className="rewards-sub"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.68, ease: MOTION_EASE.apple, delay: 0.14 }}
            >
              Only confirmed rewards are listed below. Additional cash prizes and partner benefits
              will be announced following partnership and funding confirmations.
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
        </div>
      </section>

      {/* SECTION 07: TIMELINE — Light editorial connected progression */}
      <section className="timeline-editorial" id="timeline">
        <div className="wrap">
          <div className="timeline-editorial__head">
            <motion.div
              className="section-index"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
            >
              <span className="section-index__num">07</span>
              <span className="section-index__line" />
              <span className="section-index__label">TIMELINE</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.78, ease: MOTION_EASE.expo, delay: 0.06 }}
            >
              Plan your pace.
              <br />
              <span>Keep the momentum.</span>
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
                  className={`milestone-item ${m.status === 'active' ? 'is-active' : ''}`}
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
                  <span className="milestone-date">{m.date}</span>
                  <small className="milestone-phase">{m.phase}</small>
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
