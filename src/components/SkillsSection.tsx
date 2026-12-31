import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { AnimatedContent } from './AnimatedContent';
import { SkillCard, SkillsGrid } from './motion/SkillsGrid';
import { TECHNICAL_CAPABILITIES, FEATURED_PROJECTS } from '../data/portfolioData';
import {
  Terminal,
  ChevronLeft,
  ChevronRight,
  Layers,
  Filter,
  BarChart3,
  TrendingUp,
  Shield,
  Code2,
  Blocks,
  Briefcase,
  Music,
  Package,
} from 'lucide-react';

interface SkillsSectionProps {
  selectedSkillTag: string | null;
  onSelectSkillTag: (tag: string | null) => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  selectedSkillTag,
  onSelectSkillTag,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(0);

  const total = TECHNICAL_CAPABILITIES.length;

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleSelectTab = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const currentCategory = TECHNICAL_CAPABILITIES[activeIndex] || TECHNICAL_CAPABILITIES[0];

  const getCategoryIcon = (id: string) => {
    if (id === 'languages') return Code2;
    if (id === 'frameworks-libraries') return Layers;
    if (id === 'datascience-ml') return BarChart3;
    if (id === 'devops-packaging') return Package;
    if (id === 'cybersecurity') return Shield;
    if (id === 'blockchain') return Blocks;
    if (id === 'finance-accounting') return TrendingUp;
    if (id === 'business') return Briefcase;
    if (id === 'music') return Music;
    return Terminal;
  };

  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { duration: 0.35 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -50 : 50,
      opacity: 0,
      transition: {
        x: { duration: 0.25 },
        opacity: { duration: 0.2 },
      },
    }),
  };

  const IconComponent = getCategoryIcon(currentCategory.id);

  const getMatchingProjectsCount = (skillName: string) => {
    const queryWord = skillName.split(' ')[0].toLowerCase();
    return FEATURED_PROJECTS.filter(
      (p) =>
        p.tags.some(
          (t) => t.toLowerCase().includes(queryWord) || queryWord.includes(t.toLowerCase())
        ) || p.badge.toLowerCase().includes(queryWord)
    ).length;
  };

  return (
    <section
      id="skills"
      className="skills-spatial-plane py-20 md:py-28 border-t border-slate-800/80 relative overflow-hidden"
      style={{
        willChange: 'transform, opacity, clip-path',
        transform: 'translate3d(0, 0, 0)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
          className="mb-8"
        >
          <SectionHeader
            badge="Capabilities"
            title="Capabilities"
            subtitle="Programming languages, frameworks, tools and subject areas."
          />
        </AnimatedContent>

        {/* 3D Capabilities Matrix Surface */}
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
        >
          <div className="skills-matrix-surface w-full rounded-2xl bg-slate-900/85 backdrop-blur-md border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            {/* Header & Category Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-sky-400 uppercase tracking-wider font-semibold">
                      Capabilities
                    </span>
                    <span className="text-slate-600">·</span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {String(activeIndex + 1).padStart(2, '0')} of {String(total).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    {currentCategory.category}
                  </h3>
                </div>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center gap-2 self-end sm:self-auto">
                {selectedSkillTag && (
                  <button
                    onClick={() => onSelectSkillTag(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-sky-500/20 text-sky-300 border border-sky-500/40 hover:bg-sky-500/30 transition-colors cursor-pointer"
                  >
                    <Filter className="w-3 h-3" />
                    <span>Reset filter</span>
                  </button>
                )}

                <button
                  onClick={handlePrev}
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
                  title="Previous Category"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
                  title="Next Category"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 p-1.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
              {TECHNICAL_CAPABILITIES.map((cat, idx) => {
                const TabIcon = getCategoryIcon(cat.id);
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={cat.id}
                    onClick={() => handleSelectTab(idx)}
                    className={`flex items-center justify-center gap-2 py-2 px-2.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      isActive
                        ? 'bg-sky-500/15 text-sky-300 font-semibold border border-sky-500/30 shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'
                    }`}
                  >
                    <TabIcon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{cat.category}</span>
                  </button>
                );
              })}
            </div>

            {/* Category Content Slide with 3D Tilt Cards Grid */}
            <div className="relative min-h-[240px] overflow-hidden pt-2">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={currentCategory.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-4"
                >
                  <p className="text-sm text-slate-300 leading-relaxed font-sans">
                    {currentCategory.tagline}
                  </p>

                  {/* Staggered 3D Tilt Cards with Alternating Motion Entrance */}
                  <SkillsGrid>
                    {currentCategory.skills.map((skill, idx) => {
                      const isSelected = selectedSkillTag === skill.name;
                      const matchCount = getMatchingProjectsCount(skill.name);

                      return (
                        <SkillCard
                          key={skill.name}
                          skill={skill}
                          index={idx}
                          isSelected={isSelected}
                          matchCount={matchCount}
                          onSelect={() => {
                            const nextVal = isSelected ? null : skill.name;
                            onSelectSkillTag(nextVal);
                            const projSection = document.getElementById('projects');
                            if (projSection && nextVal) {
                              projSection.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                        />
                      );
                    })}
                  </SkillsGrid>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress Dots Indicator */}
            <div className="flex items-center justify-center gap-2 pt-2 border-t border-slate-800/80">
              {TECHNICAL_CAPABILITIES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectTab(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-6 bg-sky-400' : 'w-2 bg-slate-800 hover:bg-slate-700'
                  }`}
                  title={`Go to category ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};
