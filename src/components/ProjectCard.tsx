import React from 'react';
import { Shield, Lock, ExternalLink, Github, BookOpen, Terminal, Cpu } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenCaseStudy }) => {
  // Select subtle icon based on category/badge
  const getCategoryIcon = () => {
    if (project.category === 'security') return Shield;
    if (project.category === 'devops') return Cpu;
    if (project.category === 'tauri') return Terminal;
    return Lock;
  };

  const IconComponent = getCategoryIcon();

  return (
    <div className="group relative rounded-xl bg-slate-900/75 backdrop-blur-xl border border-slate-800/90 hover:border-sky-500/60 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-500/10 overflow-hidden">
      {/* Top subtle highlight gradient on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-sky-500/0 to-transparent group-hover:via-sky-400/70 transition-all duration-500" />

      <div>
        {/* Top Badges & Icon */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:text-sky-300 group-hover:scale-105 transition-all">
              <IconComponent className="w-4 h-4" />
            </div>
            {project.badge && (
              <span className="text-[11px] font-mono text-sky-400 font-medium">
                {project.badge}
              </span>
            )}
          </div>
          <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-slate-950/80 text-slate-400 border border-slate-800">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-sky-300 transition-colors tracking-tight">
          {project.title}
        </h3>

        {/* 2-3 Line Description / Bullets */}
        {project.bullets && project.bullets.length > 0 ? (
          <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
            {project.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
            {project.shortDesc}
          </p>
        )}

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-950/90 border border-slate-800/80 text-slate-300"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-950/60 text-slate-400">
              +{project.tags.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Action Links */}
      <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
        <button
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 font-medium transition-colors cursor-pointer group/btn"
        >
          <BookOpen className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          <span>Case Study</span>
        </button>

        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors flex items-center gap-1"
              title="View GitHub Repository"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[11px]">Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors flex items-center gap-1"
              title="Live Demo"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[11px]">Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
