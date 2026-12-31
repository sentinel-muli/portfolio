import React, { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ProjectModal } from '../components/ProjectModal';
import { ContactSection } from '../components/ContactSection';
import { ProjectItem } from '../types';

vi.mock('gsap', () => {
  const mockGsap = {
    registerPlugin: vi.fn(),
    from: vi.fn(),
    fromTo: vi.fn(),
    set: vi.fn(),
    to: vi.fn(),
    killTweensOf: vi.fn(),
    context: (fn: () => void) => {
      fn();
      return { revert: vi.fn() };
    },
  };
  return {
    default: mockGsap,
    gsap: mockGsap,
  };
});

vi.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: {
    getAll: () => [],
    refresh: vi.fn(),
  },
}));

describe('Portfolio unit and component tests', () => {
  it('renders the Home hero content and triggers CTA navigation', async () => {
    const user = userEvent.setup();
    const onNavigateRoom = vi.fn();

    render(<Hero onNavigateRoom={onNavigateRoom} />);

    expect(screen.getByText(/Technology\. Finance\. Music\./i)).toBeInTheDocument();
    expect(
      screen.getByText(
        /I build secure software, work with data, follow the markets and play the piano\./i
      )
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /View My Projects/i }));
    expect(onNavigateRoom).toHaveBeenCalledWith('apps');

    await user.click(screen.getByRole('button', { name: /Get in Touch/i }));
    expect(onNavigateRoom).toHaveBeenCalledWith('contact');
  });

  it('renders Navbar links and calls onSelectRoom on click', async () => {
    const user = userEvent.setup();
    const onSelectRoom = vi.fn();

    render(<Navbar currentRoomId="home" onSelectRoom={onSelectRoom} />);

    const nav = screen.getByRole('navigation');
    for (const label of ['Home', 'About', 'Projects', 'Capabilities', 'Contact']) {
      expect(within(nav).getByRole('button', { name: label })).toBeInTheDocument();
    }

    await user.click(within(nav).getByRole('button', { name: 'Projects' }));
    expect(onSelectRoom).toHaveBeenCalledWith('apps');

    await user.click(within(nav).getByRole('button', { name: 'Capabilities' }));
    expect(onSelectRoom).toHaveBeenCalledWith('capabilities');
  });

  it('renders About section without the removed Timezone card', () => {
    render(<AboutSection />);

    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading.textContent?.replace(/\u00a0/g, ' ')).toBe('About Me');
    expect(screen.getByText('Nairobi, Kenya')).toBeInTheDocument();
    expect(screen.queryByText(/Timezone/i)).not.toBeInTheDocument();
  });

  it('renders Capabilities section with merged categories', async () => {
    const user = userEvent.setup();
    const onSelectSkillTag = vi.fn();

    render(<SkillsSection selectedSkillTag={null} onSelectSkillTag={onSelectSkillTag} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Languages' })).toBeInTheDocument();
    expect(screen.getByText('Solidity')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Blockchain' }));
    expect(await screen.findByText('Ethereum')).toBeInTheDocument();
    expect(screen.getByText('Hardhat')).toBeInTheDocument();
    expect(screen.getByText('Web3.js')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Music' }));
    expect(await screen.findByText('Piano')).toBeInTheDocument();
  });

  it('renders project cards, filters Completed vs Upcoming, and opens repository link in modal', async () => {
    const user = userEvent.setup();

    function Wrapper() {
      const [selected, setSelected] = useState<ProjectItem | null>(null);
      return (
        <>
          <ProjectsSection onOpenCaseStudy={setSelected} />
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        </>
      );
    }

    render(<Wrapper />);

    expect(screen.getByRole('heading', { name: 'Sentinel 001' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Upcoming' }));
    expect(screen.getByRole('heading', { name: 'Investment Agent' })).toBeInTheDocument();
    expect(screen.getByText(/not financial advice/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Completed' }));
    expect(screen.getByRole('heading', { name: 'Sentinel 001' })).toBeInTheDocument();

    await user.click(screen.getByRole('heading', { name: 'Sentinel 001' }));
    const repoLink = screen.getByRole('link', { name: /Source Code/i });
    expect(repoLink).toHaveAttribute('href', 'https://github.com/sentinel-muli/sentinel001.git');
  });

  it('renders contact links and submits the contact form', async () => {
    const user = userEvent.setup();
    const onShowToast = vi.fn();

    render(<ContactSection onShowToast={onShowToast} />);

    expect(screen.getByRole('link', { name: /jmuli0237@gmail\.com/i })).toHaveAttribute(
      'href',
      'mailto:jmuli0237@gmail.com'
    );
    expect(screen.getByRole('link', { name: /github\.com\/jmuli/i })).toHaveAttribute(
      'href',
      'https://github.com/jmuli'
    );
    expect(screen.getByRole('link', { name: /linkedin\.com\/in\/joshuamuli/i })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/joshuamuli'
    );

    await user.type(screen.getByLabelText(/Your Name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/Email Address/i), 'jane@example.com');
    await user.type(
      screen.getByLabelText(/Message \/ Specifications/i),
      'Interested in collaborating on a Python finance tool.'
    );
    await user.click(screen.getByRole('button', { name: /Start a Conversation/i }));

    expect(
      await screen.findByText('Transmission Logged', {}, { timeout: 3000 })
    ).toBeInTheDocument();
    expect(onShowToast).toHaveBeenCalled();
  });
});
