import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { AccordionGallery, AccordionGalleryItem } from './AccordionGallery';
import { AnimatedContent } from './AnimatedContent';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { Filter, X, Sparkles } from 'lucide-react';

interface ProjectsSectionProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
  selectedSkillTag?: string | null;
  onClearSkillTag?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenCaseStudy,
  selectedSkillTag,
  onClearSkillTag,
}) => {
  const [filter, setFilter] = useState<'all' | 'completed' | 'upcoming'>('all');

  // Filter projects based on status or active skill filter tag
  const filteredProjects = FEATURED_PROJECTS.filter((project) => {
    if (selectedSkillTag) {
      const queryWord = selectedSkillTag.split(' ')[0].toLowerCase();
      const hasSkill =
        project.tags.some(
          (t) => t.toLowerCase().includes(queryWord) || queryWord.includes(t.toLowerCase())
        ) || project.badge.toLowerCase().includes(queryWord);
      return hasSkill;
    }

    if (filter === 'completed') return project.status === 'Completed';
    if (filter === 'upcoming') return project.status === 'Upcoming';
    return true;
  });

  // Map filtered projects to AccordionGalleryItem format
  const accordionItems: AccordionGalleryItem[] = filteredProjects.map((project) => ({
    id: project.id,
    image: project.image || 'https://picsum.photos/id/1015/900/1200',
    label: project.title,
    link: project.liveUrl || project.githubUrl || '#',
    badge: project.badge,
    category: project.category,
    description: project.shortDesc,
    status: project.status,
    tags: project.tags,
    project,
  }));

  return (
    <section
      id="projects"
      className="projects-glass-monolith projects-aperture-frame py-20 md:py-28 relative border-t border-slate-800/80 backdrop-blur-[20px] bg-[#070a12]/75 shadow-2xl overflow-hidden"
      style={{
        willChange: 'transform, filter, opacity',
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
          {/* Top Header & Filter Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              badge="Projects"
              title="Projects"
              subtitle="Completed and upcoming projects."
              className="mb-0 max-w-2xl"
            />

            {/* Action Row: Category Filters */}
            <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-end">
              {selectedSkillTag ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-sky-500/15 border border-sky-400/50 text-xs font-mono text-sky-300 shadow-sm"
                >
                  <Filter className="w-3.5 h-3.5 text-sky-400" />
                  <span>
                    Filtered by: <strong>{selectedSkillTag}</strong>
                  </span>
                  <button
                    onClick={onClearSkillTag}
                    className="p-1 hover:bg-sky-500/30 rounded text-slate-300 hover:text-white transition-colors cursor-pointer ml-1"
                    title="Clear filter"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ) : (
                <div className="inline-flex items-center p-1 rounded-xl bg-slate-900/90 border border-slate-800/90 shadow-md flex-wrap">
                  <button
                    onClick={() => setFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      filter === 'all'
                        ? 'bg-sky-600 text-white font-semibold shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    All ({String(FEATURED_PROJECTS.length).padStart(2, '0')})
                  </button>
                  <button
                    onClick={() => setFilter('completed')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      filter === 'completed'
                        ? 'bg-sky-600 text-white font-semibold shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Completed
                  </button>
                  <button
                    onClick={() => setFilter('upcoming')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      filter === 'upcoming'
                        ? 'bg-sky-600 text-white font-semibold shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Upcoming
                  </button>
                </div>
              )}
            </div>
          </div>
        </AnimatedContent>

        {/* Projects Accordion Showcase */}
        {accordionItems.length > 0 && (
          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            stagger={0.08}
            threshold={0.1}
            className="w-full space-y-4"
          >
            <AccordionGallery
              items={accordionItems}
              defaultIndex={0}
              expandRatio={0.52}
              trigger="hover"
              accentColor="#38bdf8"
              overlayColor="#060010"
              textColor="#ffffff"
              grayscale
              showLabels
              duration={0.6}
              ease="power3.out"
              parallax={0.5}
              tilt={8}
              stagger={0.06}
              height={500}
              gap={10}
              radius={16}
              orientation="horizontal"
              onSelectItem={(item) => {
                if (item.project) {
                  onOpenCaseStudy(item.project);
                }
              }}
            />

            <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 px-1">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                Select any project to view details and repository links
              </span>
              <span className="text-slate-500 hidden sm:inline">Nairobi, Kenya</span>
            </div>
          </AnimatedContent>
        )}

        {filteredProjects.length === 0 && (
          <div className="py-16 text-center rounded-2xl bg-slate-900/50 border border-slate-800/80 p-8">
            <p className="text-slate-400 text-sm font-mono">
              No projects currently match this filter.
            </p>
            {onClearSkillTag && (
              <button
                onClick={onClearSkillTag}
                className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-sky-500/20 text-sky-300 border border-sky-500/40 hover:bg-sky-500/30 transition-colors cursor-pointer"
              >
                Clear Active Filter
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
