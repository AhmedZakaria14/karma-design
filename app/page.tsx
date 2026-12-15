import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { EditorialRibbon } from '@/components/ui/EditorialRibbon';
import { SelectedProjectsSection } from '@/components/home/SelectedProjectsSection';
import { PhilosophySection } from '@/components/home/PhilosophySection';
import { DesignerProfileSection } from '@/components/home/DesignerProfileSection';
import { ExpertiseSection } from '@/components/home/ExpertiseSection';
import { MaterialitySection } from '@/components/home/MaterialitySection';
import { FeaturedFilmsSection } from '@/components/home/FeaturedFilmsSection';
import { TransformationsSection } from '@/components/home/TransformationsSection';
import { ProcessAndCtaSection } from '@/components/home/ProcessAndCtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EditorialRibbon />
      <SelectedProjectsSection />
      <PhilosophySection />
      <DesignerProfileSection />
      <ExpertiseSection />
      <MaterialitySection />
      <FeaturedFilmsSection />
      <TransformationsSection />
      <ProcessAndCtaSection />
    </>
  );
}
