'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { CHALLENGE_FLIPS, ChallengeFlip } from '@/lib/event-config';
import { MOTION_EASE, VIEWPORT_ONCE, waterfallDelay } from '@/lib/motion';

function CardIllustration({ kind }: { kind: ChallengeFlip['illustrationKey'] }) {
  if (kind === 'identify') {
    return (
      <svg viewBox="0 0 220 92" className="flip-illu" aria-hidden="true">
        <defs>
          <linearGradient id="illu-grad-1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#27C9D8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#087DA2" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect x="14" y="42" width="38" height="36" rx="4" fill="rgba(139,220,228,0.12)" stroke="#27C9D8" strokeOpacity="0.45" />
        <rect x="64" y="24" width="46" height="54" rx="4" fill="rgba(39,201,216,0.18)" stroke="#8BDCE4" strokeOpacity="0.6" />
        <rect x="122" y="34" width="40" height="44" rx="4" fill="rgba(139,220,228,0.12)" stroke="#27C9D8" strokeOpacity="0.45" />
        <rect x="172" y="48" width="34" height="30" rx="4" fill="rgba(139,220,228,0.1)" stroke="#27C9D8" strokeOpacity="0.35" />
        <line x1="6" y1="78" x2="214" y2="78" stroke="url(#illu-grad-1)" strokeWidth="1.5" />
        <circle cx="87" cy="24" r="5" fill="#27C9D8" />
        <circle cx="87" cy="24" r="11" fill="none" stroke="#27C9D8" strokeOpacity="0.55" strokeDasharray="3 3" />
        <circle cx="142" cy="34" r="3.5" fill="#C9F3F4" />
      </svg>
    );
  }
  if (kind === 'research') {
    return (
      <svg viewBox="0 0 220 92" className="flip-illu" aria-hidden="true">
        <line x1="28" y1="68" x2="196" y2="68" stroke="rgba(139,220,228,0.28)" strokeWidth="1" />
        <rect x="34" y="44" width="18" height="24" rx="3" fill="rgba(139,220,228,0.25)" />
        <rect x="64" y="28" width="18" height="40" rx="3" fill="rgba(39,201,216,0.55)" />
        <rect x="94" y="38" width="18" height="30" rx="3" fill="rgba(139,220,228,0.3)" />
        <rect x="124" y="18" width="18" height="50" rx="3" fill="#27C9D8" />
        <rect x="154" y="32" width="18" height="36" rx="3" fill="rgba(139,220,228,0.42)" />
        <path
          d="M43 44 L73 28 L103 38 L133 18 L163 32 L192 22"
          fill="none"
          stroke="#C9F3F4"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="133" cy="18" r="4" fill="#C9F3F4" />
        <circle cx="192" cy="22" r="3.5" fill="#27C9D8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 92" className="flip-illu" aria-hidden="true">
      <circle cx="44" cy="46" r="14" fill="rgba(139,220,228,0.12)" stroke="#8BDCE4" strokeOpacity="0.45" />
      <circle cx="44" cy="46" r="4" fill="#8BDCE4" />
      <path d="M58 46 C 90 46, 95 26, 122 26" fill="none" stroke="#27C9D8" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M58 46 C 90 46, 95 66, 122 66" fill="none" stroke="#27C9D8" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M122 26 L168 46 L122 66" fill="none" stroke="#C9F3F4" strokeWidth="1.5" />
      <rect x="116" y="20" width="12" height="12" rx="3" fill="#087DA2" stroke="#8BDCE4" />
      <rect x="116" y="60" width="12" height="12" rx="3" fill="#087DA2" stroke="#8BDCE4" />
      <polygon points="174,30 192,46 174,62 156,46" fill="rgba(39,201,216,0.3)" stroke="#27C9D8" strokeWidth="1.8" />
      <circle cx="174" cy="46" r="4" fill="#C9F3F4" />
    </svg>
  );
}

function FlipPanel({ item, index }: { item: ChallengeFlip; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      className="flip-stage flip-stage--detailed"
      initial={{ opacity: 0, y: 42, rotateX: -12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.78,
        ease: MOTION_EASE.expo,
        delay: waterfallDelay(index, 0.08, 0.12),
      }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${item.title}: ${flipped ? 'Detailed instructions and expected output' : item.headline}. Activate to flip card.`}
        className={`flip-card ${flipped ? 'is-flipped' : ''}`}
        onClick={() => setFlipped((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((v) => !v);
          }
        }}
      >
        {/* Front Face: Step + Title + Headline + Explanation + Illustration */}
        <div className="flip-face flip-face--front">
          <div className="flip-face__top">
            <span className="flip-idx">STEP {item.index}</span>
            <span className="flip-pill-indicator">INTERACTIVE</span>
          </div>

          <span className="flip-eyebrow">{item.title}</span>
          <h3>{item.headline}</h3>
          <p>{item.shortDesc}</p>

          <div className="flip-illu-box">
            <CardIllustration kind={item.illustrationKey} />
          </div>

          <div className="flip-face__foot">
            <span>View examples &amp; output</span>
            <span className="flip-hint">
              Flip card <RotateCw size={13} />
            </span>
          </div>
        </div>

        {/* Back Face: Concrete list + Expected Deliverable */}
        <div className="flip-face flip-face--back flip-face--back-dark">
          <div className="flip-face__top">
            <span className="flip-idx">
              {item.index} · {item.title}
            </span>
            <span className="flip-hint-top">
              <ArrowLeft size={12} /> Back
            </span>
          </div>

          <p className="flip-back-desc">{item.detailDesc}</p>

          <div className="flip-back-label">{item.listHeading}</div>
          <ul className="flip-back-list">
            {item.items.map((entry) => (
              <li key={entry}>
                <CheckCircle2 size={13} />
                <span>{entry}</span>
              </li>
            ))}
          </ul>

          <div className="flip-output-box">
            <span>EXPECTED OUTPUT</span>
            <strong>{item.expectedOutput}</strong>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ChallengeSection() {
  return (
    <section className="challenge-section" id="challenge">
      <div className="challenge-section__bg-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="challenge-head challenge-head--stacked">
          <motion.div
            className="section-index is-dark"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: MOTION_EASE.expo }}
          >
            <span className="section-index__num">02</span>
            <span className="section-index__line" />
            <span className="section-index__label">THE CHALLENGE</span>
          </motion.div>

          <div className="challenge-head__grid">
            <motion.h2
              className="challenge-title"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.78, ease: MOTION_EASE.expo, delay: 0.06 }}
            >
              Your campus has problems.
              <br />
              <span>We want you to solve them.</span>
            </motion.h2>

            <motion.div
              className="challenge-copy-block"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: MOTION_EASE.apple, delay: 0.14 }}
            >
              <p>
                Every college has challenges that affect students, faculty and everyday campus
                operations. Some are obvious. Others remain unnoticed because everyone has become
                accustomed to them. Your challenge is to identify one such problem, investigate why
                it exists, and develop a practical solution that can make a difference.
              </p>
              <p className="challenge-copy-note">
                This isn&apos;t about inventing an imaginary problem or pitching an idea without
                evidence. We want you to observe your campus, understand the people affected,
                validate the problem and demonstrate how your proposed solution could work.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="flip-grid">
          {CHALLENGE_FLIPS.map((item, idx) => (
            <FlipPanel key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
