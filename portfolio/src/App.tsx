import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ValuePropSection } from './components/ValuePropSection';
import { SkillsSection } from './components/SkillsSection';
import { InteractiveSimulators } from './components/InteractiveSimulators';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

function MainLayout() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const { theme } = useApp();

  return (
    <div className={`min-h-screen font-sans antialiased selection:bg-cyan-500 selection:text-slate-950 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0a0a0c] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Navigation Bar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Sections */}
      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <ValuePropSection />
        <SkillsSection />
        <InteractiveSimulators />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Clean PDF Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
