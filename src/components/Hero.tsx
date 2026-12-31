import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  ArrowRight,
  Shield,
  GitBranch,
  Globe,
  BarChart3,
  TrendingUp,
  Terminal,
  ExternalLink,
  BookOpen,
  Sparkles,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { MagneticButton } from './motion/MagneticButton';
import { AnimatedContent } from './AnimatedContent';
import GradientText from './GradientText';
import ScrollFloat from './ScrollFloat';
import { EASINGS, DURATIONS } from '../motion/motionTokens';
import { OPERATOR_PROFILE, HOME_CAPABILITIES } from '../data/portfolioData';

import heroCyberBg from '../assets/images/hero_cyber_bg_1790175399231.jpg';
import serverGridBg from '../assets/images/server_grid_bg_1790175426206.jpg';
import securitySocBg from '../assets/images/security_soc_bg_1790175414378.jpg';
import systemsCommandDeckBg from '../assets/images/systems_command_deck_1790282928557.jpg';

const BACKGROUND_SLIDES = [
  {
    url: heroCyberBg,
    title: 'Technology',
    meta: 'DATA SCIENCE · DEVOPS · CYBERSECURITY · SOFTWARE',
  },
  {
    url: serverGridBg,
    title: 'Software & Systems',
    meta: 'RUST · TAURI · REACT · LINUX',
  },
  {
    url: securitySocBg,
    title: 'Finance',
    meta: 'MARKETS · INVESTING · ACCOUNTING · REAL ESTATE',
  },
  {
    url: systemsCommandDeckBg,
    title: 'Music',
    meta: 'PIANO · TECHNOLOGY · FINANCE',
  },
];

const headlineMaskVariants: Variants = {
  hidden: {
    y: '100%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: DURATIONS.deliberate,
      ease: EASINGS.confident,
    },
  },
};

const subheadVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.deliberate,
      delay: 0.15,
      ease: EASINGS.confident,
    },
  },
};

const ctaGroupVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.normal,
      delay: 0.3,
      ease: EASINGS.confident,
    },
  },
};

const HOME_FEATURED_WORK = [
  {
    id: 'sentinel-001',
    title: 'Sentinel 001',
    badge: 'Rust · Tauri · React · Linux',
    status: 'Completed',
    description:
      'A desktop launcher built with Rust, Tauri and React, packaged as a Debian package and an AppImage.',
    tags: ['Rust', 'Tauri', 'React', 'Linux'],
    targetRoom: 'apps',
  },
  {
    id: 'citadel',
    title: 'Citadel',
    badge: 'Rust · Tauri · React',
    status: 'Completed',
    description:
      'A portable workspace environment for cybersecurity, DevOps, data science and software development.',
    tags: ['Rust', 'Tauri', 'React'],
    targetRoom: 'apps',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    badge: 'React',
    status: 'Completed',
    description: 'This site: a home for my work, skills and interests, built with React.',
    tags: ['React'],
    targetRoom: 'apps',
  },
  {
    id: 'investment-agent',
    title: 'Investment Agent',
    badge: 'Machine Learning · Finance',
    status: 'Upcoming',
    description:
      'A planned model or agent to support portfolio management and investing. Note: This is a personal project and not financial advice.',
    tags: ['Machine Learning', 'Finance'],
    targetRoom: 'apps',
  },
];

interface HeroProps {
  onNavigateRoom?: (roomId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigateRoom }) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  useEffect(() => {
    const intervalTime = prefersReducedMotion ? 6000 : 5000;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
    }, intervalTime);

    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const scrollTo = (id: string) => {
    if (onNavigateRoom) {
      if (id === 'projects') {
        onNavigateRoom('apps');
        return;
      }
      if (id === 'skills') {
        onNavigateRoom('capabilities');
        return;
      }
      if (id === 'about') {
        onNavigateRoom('about');
        return;
      }
      if (id === 'contact') {
        onNavigateRoom('contact');
        return;
      }
      onNavigateRoom(id);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getCapabilityIcon = (id: string) => {
    switch (id) {
      case 'cybersecurity':
        return Shield;
      case 'devops':
        return GitBranch;
      case 'fullstack':
        return Globe;
      case 'datascience':
        return BarChart3;
      case 'finance':
        return TrendingUp;
      case 'desktop':
        return Terminal;
      default:
        return Layers;
    }
  };

  const current = BACKGROUND_SLIDES[currentSlide];

  return (
    <div className="relative w-full">
      {/* ======================================================================= */}
      {/* 1. HERO VIEWPORT FOLD */}
      {/* ======================================================================= */}
      <section
        id="hero"
        className="relative min-h-[92vh] flex flex-col justify-between pt-24 pb-12 sm:pt-32 sm:pb-16 overflow-hidden select-none"
      >
        {/* Layer 1: Ambient Background Carousel */}
        <div className="absolute inset-0 -z-20 pointer-events-none overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.65,
                ease: EASINGS.confident,
              }}
              className="absolute inset-0"
              style={{ willChange: 'opacity, transform' }}
            >
              <img
                src={current.url}
                alt={current.title}
                className="w-full h-full object-cover object-center filter brightness-[0.85] contrast-[1.12]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Layer 2: Spatial Radial Dark Scrim */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-[#070a12]/85 via-transparent to-[#070a12]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.76) 0%, rgba(0, 0, 0, 0.42) 55%, rgba(0, 0, 0, 0.22) 100%)',
            }}
          />
        </div>

        {/* Layer 3: Hero Content Area */}
        <div
          className="hero-content-layer max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto text-center"
          style={{
            isolation: 'isolate',
            mixBlendMode: 'normal',
            willChange: 'transform, filter, opacity',
          }}
        >
          {/* Scope Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.6,
              ease: EASINGS.confident,
            }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/90 text-xs font-mono text-slate-200 backdrop-blur-md shadow-xl mb-6 cursor-default"
            style={{
              filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.9))',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)] animate-pulse" />
            <span className="tracking-wide font-medium">
              Joshua Muli · Software Developer & Data Enthusiast
            </span>
          </motion.div>

          {/* Primary Headline with Masked Clip Reveal */}
          <div className="overflow-hidden py-1">
            <motion.h1
              variants={headlineMaskVariants}
              initial="hidden"
              animate="visible"
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] font-sans"
              style={{
                filter: 'drop-shadow(0 4px 16px rgba(0, 0, 0, 0.95))',
              }}
            >
              <GradientText
                colors={['#5227FF', '#FF9FFC', '#B497CF']}
                animationSpeed={8}
                variant="linear"
                glow={0}
              >
                Technology. Finance. Music.
              </GradientText>
            </motion.h1>
          </div>

          {/* Staggered Subheadline with Gradient Shine */}
          <motion.div
            variants={subheadVariants}
            initial="hidden"
            animate="visible"
            className="mt-4 overflow-hidden"
          >
            <p
              className="text-base sm:text-xl lg:text-2xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400 max-w-4xl mx-auto leading-relaxed"
              style={{
                filter: 'drop-shadow(0 2px 10px rgba(0, 0, 0, 0.9))',
              }}
            >
              I build secure software, work with data, follow the markets and play the piano.
            </p>
          </motion.div>

          {/* Short Introduction Body Copy */}
          <motion.div
            variants={subheadVariants}
            initial="hidden"
            animate="visible"
            className="mt-6 text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl mx-auto font-sans font-normal space-y-3"
            style={{
              filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.95))',
              textShadow: '0 1px 8px rgba(0, 0, 0, 0.9)',
            }}
          >
            <p>
              I'm a tech professional and enthusiast working across data science, DevOps,
              cybersecurity and software development, with skills in machine learning and
              blockchain. I'm also passionate about finance, business and music.
            </p>
          </motion.div>

          {/* Action Buttons: Primary CTA + Secondary CTA */}
          <motion.div
            variants={ctaGroupVariants}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            {/* Primary CTA: View My Projects */}
            <MagneticButton
              strength={12}
              onClick={() => scrollTo('projects')}
              className="group px-6 py-3.5 rounded-lg text-sm sm:text-base font-semibold text-white bg-sky-700 hover:bg-sky-600 shadow-xl shadow-sky-700/30 cursor-pointer"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>

            {/* Secondary CTA: Get in Touch */}
            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm sm:text-base font-semibold text-slate-100 bg-slate-900/85 border border-slate-700 hover:bg-slate-800 hover:text-white hover:border-sky-400 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 backdrop-blur-md cursor-pointer shadow-lg"
            >
              <span>Get in Touch</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </motion.div>
        </div>

        {/* Slide Indicator Dots & Telemetry */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative z-10 flex flex-col items-center gap-2.5 pt-6"
        >
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-950/85 border border-slate-800/90 backdrop-blur-md shadow-xl">
            {BACKGROUND_SLIDES.map((slide, idx) => {
              const isActive = idx === currentSlide;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`transition-all duration-300 rounded-full cursor-pointer relative ${
                    isActive
                      ? 'w-7 h-2 bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]'
                      : 'w-2 h-2 bg-slate-600 hover:bg-slate-400'
                  }`}
                  title={`Switch visual to ${slide.title}`}
                  aria-label={`Slide ${idx + 1}: ${slide.title}`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-slate-400/90 uppercase">
            <span className="text-sky-400 font-semibold">{current.title}</span>
            <span className="text-slate-600">|</span>
            <span className="hidden sm:inline text-slate-500">{current.meta}</span>
          </div>
        </motion.div>
      </section>

      {/* ======================================================================= */}
      {/* 2. HOME CAPABILITY MATRIX: SIX CORE ENGINEERING & DATA AREAS */}
      {/* ======================================================================= */}
      <section className="relative z-10 py-16 sm:py-20 border-t border-slate-800/80 bg-slate-950/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            stagger={0.08}
            threshold={0.1}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>CAPABILITIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
              <ScrollFloat
                effect="float"
                splitBy="chars"
                direction="up"
                order="start"
                fromColor="currentColor"
                animationDuration={1}
                ease="back.inOut(2)"
                scrollStart="center bottom+=50%"
                scrollEnd="bottom bottom-=40%"
                stagger={0.03}
                distance={120}
                stretch={2.3}
                smoothing={0}
              >
                Capabilities
              </ScrollFloat>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-400 font-sans">
              Data science, DevOps, cybersecurity, software development, blockchain, finance,
              business and music.
            </p>
          </AnimatedContent>

          {/* 6 Capability Cards Grid with AnimatedContent scrolling effects */}
          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            stagger={0.08}
            threshold={0.1}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {HOME_CAPABILITIES.map((cap, idx) => {
              const Icon = getCapabilityIcon(cap.id);
              return (
                <div
                  key={cap.id}
                  className="rounded-xl bg-slate-900/80 border border-slate-800/90 hover:border-sky-500/50 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-500/10 group backdrop-blur-md"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-sky-400">
                        0{idx + 1} // {cap.badge}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {cap.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="text-[11px] text-slate-400">{cap.badge.toUpperCase()}</span>
                    <button
                      onClick={() => scrollTo('skills')}
                      className="text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Explore</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </AnimatedContent>
        </div>
      </section>

      {/* ======================================================================= */}
      {/* 3. HOME FEATURED WORK PREVIEW */}
      {/* ======================================================================= */}
      <section className="relative z-10 py-16 sm:py-20 border-t border-slate-800/80 bg-[#070a12]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            stagger={0.08}
            threshold={0.1}
            className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono mb-2">
                <span>PORTFOLIO SELECTIONS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
                <ScrollFloat
                  effect="float"
                  splitBy="chars"
                  direction="up"
                  order="start"
                  fromColor="currentColor"
                  animationDuration={1}
                  ease="back.inOut(2)"
                  scrollStart="center bottom+=50%"
                  scrollEnd="bottom bottom-=40%"
                  stagger={0.03}
                  distance={120}
                  stretch={2.3}
                  smoothing={0}
                >
                  Projects
                </ScrollFloat>
              </h2>
            </div>
            <button
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400 hover:text-sky-300 font-semibold cursor-pointer"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </AnimatedContent>

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            stagger={0.08}
            threshold={0.1}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {HOME_FEATURED_WORK.map((work) => (
              <div
                key={work.id}
                className="rounded-2xl bg-slate-900/85 backdrop-blur-xl border border-slate-800/90 hover:border-sky-500/60 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/15 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono text-sky-400 font-medium">
                      {work.badge}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-300">
                      {work.status}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors tracking-tight">
                    {work.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {work.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {work.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-950/90 border border-slate-800/80 text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <button
                    onClick={() => scrollTo(work.targetRoom)}
                    className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 font-semibold cursor-pointer group/link"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open in Projects</span>
                    <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                  </button>
                  <span className="text-[11px] text-slate-400 uppercase">{work.status}</span>
                </div>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </section>
    </div>
  );
};
