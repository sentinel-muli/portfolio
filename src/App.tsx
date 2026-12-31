/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { GlobalBackground } from './components/GlobalBackground';
import { Toast } from './components/Toast';
import { PortfolioRooms, RoomDefinition } from './components/tour/PortfolioRooms';
import { useSectionTransitions } from './hooks/useSectionTransitions';
import { ProjectItem } from './types';

export default function App() {
  const [currentRoomId, setCurrentRoomId] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedSkillTag, setSelectedSkillTag] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize transition engine
  useSectionTransitions();

  const handleOpenCaseStudy = (project: ProjectItem) => {
    setSelectedProject(project);
  };

  const handleCloseCaseStudy = () => {
    setSelectedProject(null);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // 5 Distinct Cinematic Tour Rooms
  const rooms: RoomDefinition[] = [
    {
      id: 'home',
      index: 0,
      label: 'Home',
      tagline: 'Technology. Finance. Music.',
      component: <Hero onNavigateRoom={(roomId) => setCurrentRoomId(roomId)} />,
    },
    {
      id: 'about',
      index: 1,
      label: 'About Me',
      tagline: 'Technology, finance, business and music',
      component: <AboutSection />,
    },
    {
      id: 'apps',
      index: 2,
      label: 'Projects',
      tagline: 'Completed and upcoming projects',
      component: (
        <ProjectsSection
          onOpenCaseStudy={handleOpenCaseStudy}
          selectedSkillTag={selectedSkillTag}
          onClearSkillTag={() => setSelectedSkillTag(null)}
        />
      ),
    },
    {
      id: 'capabilities',
      index: 3,
      label: 'Capabilities',
      tagline: 'Programming languages, frameworks, tools and subject areas',
      component: (
        <SkillsSection
          selectedSkillTag={selectedSkillTag}
          onSelectSkillTag={(tag) => {
            setSelectedSkillTag(tag);
            if (tag) {
              setCurrentRoomId('apps');
            }
          }}
        />
      ),
    },
    {
      id: 'contact',
      index: 4,
      label: "Let's Connect",
      tagline: 'Have a project, an opportunity or an idea about tech, finance or music?',
      component: <ContactSection onShowToast={showToast} />,
    },
  ];

  return (
    <div className="min-h-screen text-slate-100 relative antialiased selection:bg-sky-500/20 selection:text-sky-300">
      {/* 1. Global Ambient Background Layer */}
      <GlobalBackground />

      {/* 2. Top Header Navigation (Integrated with Room State) */}
      <Navbar currentRoomId={currentRoomId} onSelectRoom={(roomId) => setCurrentRoomId(roomId)} />

      {/* 3. Cinematic Room Tour with Fabric Curtain Transitions */}
      <main className="relative z-10 pt-16 pb-24 sm:pb-28">
        <PortfolioRooms
          rooms={rooms}
          currentRoomId={currentRoomId}
          onRoomChange={(roomId) => setCurrentRoomId(roomId)}
        />
      </main>

      {/* 4. Footer */}
      <Footer />

      {/* Case Study Architecture Inspection Modal */}
      <ProjectModal project={selectedProject} onClose={handleCloseCaseStudy} />

      {/* Global Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}
