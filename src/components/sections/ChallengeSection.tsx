'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, ArrowLeft, CheckCircle2 } from 'lucide-react';
import {
  CHALLENGE_EXPECTATIONS,
  CHALLENGE_FLIPS,
  ChallengeFlip,
  EVENT_META,
  NARRATIVE_PHASES,
} from '@/lib/event-config';
import { MOTION_EASE, VIEWPORT_ONCE, waterfallDelay } from '@/lib/motion';

function CardIllustration({ kind }: { kind: ChallengeFlip['illustrationKey'] }) {
  if (kind === 'identify') {
    return (
      <svg viewBox="0 0 220 92" className="flip-illu" aria-hidden="true">
        <rect x="14" y="42" width="38" height="36" rx="4" fill="rgba(199,44,67,0.14)" stroke="#C72C43" strokeOpacity="0.55" />
        <rect x="64" y="24" width="46" height="54" rx="4" fill="rgba(199,44,67,0.22)" stroke="#F5EDEE" strokeOpacity="0.45" />
        <rect x="122" y="34" width="40" height="44" rx="4" fill="rgba(199,44,67,0.14)" stroke="#C72C43" strokeOpacity="0.5" />
        <rect x="172" y="48" width="34" height="30" rx="4" fill="rgba(199,44,67,0.1)" stroke="#C72C43" strokeOpacity="0.35" />
        <line x1="6" y1="78" x2="214" y2="78" stroke="#25D9E8" strokeWidth="1.5" strokeOpacity="0.7" />
        <circle cx="87" cy="24" r="5" fill="#25D9E8" />
        <circle cx="87" cy="24" r="11" fill="none" stroke="#25D9E8" strokeOpacity="0.55" strokeDasharray="3 3" />
        <circle cx="142" cy="34" r="3.5" fill="#C72C43" />
      </svg>
    );
  }
  if (kind === 'research') {
    return (
      <svg viewBox="0 0 220 92" className="flip-illu" aria-hidden="true">
        <line x1="28" y1="68" x2="196" y2="68" stroke="rgba(245,237,238,0.22)" strokeWidth="1" />
        <rect x="34" y="44" width="18" height="24" rx="3" fill="rgba(199,44,67,0.32)" />
        <rect x="64" y="28" width="18" height="40" rx="3" fill="rgba(199,44,67,0.68)" />
        <rect x="94" y="38" width="18" height="30" rx="3" fill="rgba(199,44,67,0.38)" />
        <rect x="124" y="18" width="18" height="50" rx="3" fill="#25D9E8" />
        <rect x="154" y="32" width="18" height="36" rx="3" fill="rgba(199,44,67,0.52)" />
        <path
          d="M43 44 L73 28 L103 38 L133 18 L163 32 L192 22"
          fill="none"
          stroke="#F5EDEE"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="133" cy="18" r="4" fill="#F5EDEE" />
        <circle cx="192" cy="22" r="3.5" fill="#25D9E8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 92" className="flip-illu" aria-hidden="true">
      <circle cx="44" cy="46" r="14" fill="rgba(199,44,67,0.16)" stroke="#C72C43" strokeOpacity="0.6" />
      <circle cx="44" cy="46" r="4" fill="#C72C43" />
      <path d="M58 46 C 90 46, 95 26, 122 26" fill="none" stroke="#25D9E8" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M58 46 C 90 46, 95 66, 122 66" fill="none" stroke="#25D9E8" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M122 26 L168 46 L122 66" fill="none" stroke="#F5EDEE" strokeWidth="1.4" />
      <rect x="116" y="20" width="12" height="12" rx="3" fill="#721C2C" stroke="#25D9E8" />
      <rect x="116" y="60" width="12" height="12" rx="3" fill="#721C2C" stroke="#25D9E8" />
      <polygon points="174,30 192,46 174,62 156,46" fill="rgba(37,217,232,0.2)" stroke="#25D9E8" strokeWidth="1.8" />
      <circle cx="174" cy="46" r="4" fill="#F5EDEE" />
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
    <>
      <div className="kinetic-ribbon" aria-hidden="true">
        <div className="kinetic-ribbon__track">
          {Array.from({ length: 4 }).map((_, i) => (
            <div className="kinetic-ribbon__set" key={i}>
              {NARRATIVE_PHASES.map((phase) => (
                <span key={`${i}-${phase}`} className="kinetic-ribbon__item">
                  <b>{phase}</b>
                  <i />
                </span>
              ))}
              <span className="kinetic-ribbon__item is-accent">
                <b>{EVENT_META.name}</b>
                <i />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Merged single section eliminating duplicate About/Challenge overlap */}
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
              <span className="section-index__num">01</span>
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
                Real campus problems.
                <br />
                <span>Practical solutions.</span>
              </motion.h2>

              <motion.div
                className="challenge-copy-block"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.7, ease: MOTION_EASE.apple, delay: 0.14 }}
              >
                <p>
                  {EVENT_META.name} is an online campus innovation challenge by{' '}
                  {EVENT_META.organiserLabel}. This is <strong>not</strong> a generic startup idea
                  competition—you must identify a genuine problem inside your own college
                  environment, validate it with evidence, and pitch a practical solution.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Key facts strip merged cleanly from old About */}
          <div className="hyc-metrics">
            {[
              { value: '10 JAN', label: 'Submission closes (2027)' },
              { value: '16–17 JAN', label: 'Semi-Final & Final live rounds' },
              { value: 'TOP 10', label: 'Teams qualify for the Final' },
              { value: '1–4', label: 'Participants per team · Online' },
            ].map((m, idx) => (
              <motion.div
                key={m.label}
                className="hyc-metric"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.6, ease: MOTION_EASE.expo, delay: idx * 0.06 }}
              >
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </motion.div>
            ))}
          </div>

          {/* 3 Interactive 3D Flip Cards */}
          <div className="flip-grid">
            {CHALLENGE_FLIPS.map((item, idx) => (
              <FlipPanel key={item.id} item={item} index={idx} />
            ))}
          </div>

          {/* Exact 8-point participant checklist */}
          <motion.div
            className="challenge-checklist-band"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.72, ease: MOTION_EASE.expo }}
          >
            <div className="challenge-checklist-band__head">
              <span>WHAT PARTICIPANTS MUST DO</span>
              <small>08 STEPS</small>
            </div>
            <ol className="challenge-checklist-grid">
              {CHALLENGE_EXPECTATIONS.map((step, i) => (
                <li key={step}>
                  <span className="num">0{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </section>
    </>
  );
}
