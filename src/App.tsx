import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutDoctor } from './components/AboutDoctor';
import { TreatmentsShowcase } from './components/TreatmentsShowcase';
import { ProcessSteps } from './components/ProcessSteps';
import { PreDiagnosticoForm } from './components/PreDiagnosticoForm';
import { FaqSection } from './components/FaqSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { StoryProgressRail } from './components/StoryProgressRail';
import { TREATMENTS } from './data/clinicData';

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>(
    TREATMENTS[0].title
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-ink relative">
        <Navbar />
        <StoryProgressRail />
        <main>
          <Hero />
          <AboutDoctor />
          <TreatmentsShowcase onRequestPreDiagnostico={setSelectedTreatment} />
          <ProcessSteps />
          <PreDiagnosticoForm
            selectedTreatment={selectedTreatment}
            onSelectTreatment={setSelectedTreatment}
          />
          <FaqSection />
          <LocationSection />
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}
