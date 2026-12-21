'use client';

import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CurtainIntro } from '@/components/transitions/CurtainIntro';
import { SmoothScroll } from '@/components/transitions/SmoothScroll';
import { GlassNavigation } from '@/components/navigation/GlassNavigation';
import { HeroSection } from '@/components/sections/HeroSection';
import { EditorialAbout } from '@/components/sections/EditorialAbout';
import { ChallengeSection } from '@/components/sections/ChallengeSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { SubmissionDeckSection } from '@/components/sections/SubmissionDeckSection';
import { EvaluationSection } from '@/components/sections/EvaluationSection';
import { RewardsAndTimeline } from '@/components/sections/RewardsAndTimeline';
import { FaqCtaFooter } from '@/components/sections/FaqCtaFooter';
import { GlassModal } from '@/components/glass/LiquidGlass';
import { AmbientSpotlight } from '@/components/effects/AmbientSpotlight';

export function BeyondCampusApp() {
  const [introReady, setIntroReady] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroReady(true);
  }, []);

  const openRegisterModal = useCallback(() => {
    setModalOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <AmbientSpotlight />
      <CurtainIntro onComplete={handleIntroComplete} />
      <GlassNavigation ready={introReady} onRegisterClick={openRegisterModal} />

      <main className="bc-main">
        <HeroSection ready={introReady} onRegisterClick={openRegisterModal} />
        <EditorialAbout />
        <ChallengeSection />
        <ProcessSection />
        <SubmissionDeckSection />
        <EvaluationSection />
        <RewardsAndTimeline />
        <FaqCtaFooter onRegisterClick={openRegisterModal} />
      </main>

      <GlassModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </MotionConfig>
  );
}
