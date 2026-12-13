import React from 'react';
import { MotionProvider } from './context/MotionContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { CustomCursor } from './components/cursor/CustomCursor';
import { Navbar } from './components/navigation/Navbar';
import { TrackTrace } from './components/motion/TrackTrace';
import { RedFlagDivider } from './components/motion/PitLaneReveal';
import { HeroSection } from './components/sections/Hero/HeroSection';
import { AboutSection } from './components/sections/About/AboutSection';
import { ExpertiseSection } from './components/sections/Expertise/ExpertiseSection';
import { ExperienceSection } from './components/sections/Experience/ExperienceSection';
import { ProjectsSection } from './components/sections/Projects/ProjectsSection';
import { EducationSection } from './components/sections/Education/EducationSection';
import { CertificationsSection } from './components/sections/Certifications/CertificationsSection';
import { BeyondCodeSection } from './components/sections/BeyondCode/BeyondCodeSection';
import { ResumeSection } from './components/sections/Resume/ResumeSection';
import { ContactSection } from './components/sections/Contact/ContactSection';

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <MotionProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[#C8102E] focus:px-4 focus:py-2 focus:font-mono-telemetry focus:text-xs focus:font-semibold focus:uppercase focus:text-white"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Navbar />
        <TrackTrace />

        <main id="main-content">
          <HeroSection />

          <RedFlagDivider
            label="01 / DRIVER PROFILE — MEET THE ENGINEER"
            code="LAP 01"
            variant="dark-to-light"
          />
          <AboutSection />

          <RedFlagDivider
            label="02 / ENGINEERING TELEMETRY — THE STACK"
            code="LAP 02"
            variant="red-wipe"
          />
          <ExpertiseSection />

          <RedFlagDivider
            label="03 / RACE EXPERIENCE — CAREER CIRCUIT"
            code="LAP 03"
            variant="light-to-dark"
          />
          <ExperienceSection />

          <RedFlagDivider
            label="04 / ENGINEERING GARAGE — THE BUILDS"
            code="LAP 04"
            variant="red-wipe"
          />
          <ProjectsSection />

          <EducationSection />

          <CertificationsSection />

          <BeyondCodeSection />

          <ResumeSection />
        </main>

        <ContactSection />
      </MotionProvider>
    </ErrorBoundary>
  );
};

export default App;
