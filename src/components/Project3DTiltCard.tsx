import React, { useRef, useState, useCallback } from 'react';
import { motion, Variants } from 'framer-motion';
import { ProjectItem } from '../types';
import {
  ExternalLink,
  Github,
  BookOpen,
  Terminal,
  Globe,
  Disc,
  Layers,
  ArrowRight,
  TrendingUp,
  BarChart3,
  Clock,
} from 'lucide-react';
import { EASINGS, DURATIONS } from '../motion/motionTokens';

interface Project3DTiltCardProps {
  project: ProjectItem;
  isDimmed: boolean;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const cardEntranceVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: DURATIONS.normal,
      ease: EASINGS.confident,
    },
  },
};

export const Project3DTiltCard: React.FC<Project3DTiltCardProps> = ({
  project,
  isDimmed,
  isHovered,
  onHoverStart,
  onHoverEnd,
  onOpenCaseStudy,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotX, setRotX] = useState<number>(0);
  const [rotY, setRotY] = useState<number>(0);
  const [spotlightPos, setSpotlightPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const tiltX = -((y - centerY) / centerY) * 8;
    const tiltY = ((x - centerX) / centerX) * 8;

    setRotX(tiltX);
    setRotY(tiltY);
    setSpotlightPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  }, []);

  const handleMouseEnter = () => {
    onHoverStart();
  };

  const handleMouseLeave = () => {
    setRotX(0);
    setRotY(0);
    onHoverEnd();
  };

  const getCategoryIcon = () => {
    if (project.category === 'tauri') return Terminal;
    if (project.category === 'lab') return Disc;
    if (project.category === 'web') return Globe;
    if (project.category === 'data') return BarChart3;
    if (project.category === 'finance') return TrendingUp;
    return Layers;
  };

  const IconComponent = getCategoryIcon();

  return (
    <motion.div
      variants={cardEntranceVariants}
      style={{ perspective: 1200 }}
      className={`project-tilt-card-wrapper h-full transition-all duration-300 ${
        isDimmed ? 'opacity-30 scale-[0.98] blur-[0.5px]' : 'opacity-100'
      }`}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: isHovered
            ? `rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(12px) scale(1.02)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)',
          transformStyle: 'preserve-3d',
          transition: isHovered
            ? 'transform 0.08s ease-out'
            : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`group relative h-full rounded-2xl bg-slate-900/85 backdrop-blur-xl border p-6 sm:p-7 flex flex-col justify-between overflow-hidden select-none transition-all duration-300 ${
          isHovered
            ? 'border-sky-400/80 shadow-2xl shadow-sky-500/20'
            : 'border-slate-800/90 hover:border-slate-700 shadow-xl'
        }`}
      >
        {/* Specular Spotlight */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle 320px at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(56, 189, 248, 0.16), transparent 75%)`,
            }}
          />
        )}

        {/* Top Glow Accent Line */}
        <div
          className={`absolute top-0 left-0 right-0 h-[2px] transition-all duration-500 ${
            isHovered
              ? 'bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-100'
              : 'opacity-0'
          }`}
        />

        {/* Main Content with 3D Depth */}
        <div
          style={{
            transform: isHovered ? 'translateZ(26px)' : 'translateZ(0px)',
            transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Top Bar: Icon + Badge + Status */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                <IconComponent className="w-4 h-4" />
              </div>
              {project.badge && (
                <span className="text-[11px] font-mono text-sky-400 font-medium">
                  {project.badge}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              {project.status && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-950/90 text-slate-300 border border-slate-800">
                  {project.status}
                </span>
              )}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors tracking-tight">
            {project.title}
          </h3>

          {/* Bullets or description */}
          {project.bullets && project.bullets.length > 0 ? (
            <ul className="mt-3.5 space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {project.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0 shadow-[0_0_6px_rgba(56,189,248,0.8)]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              {project.shortDesc}
            </p>
          )}

          {/* Quantitative Metric Badges */}
          {project.quantitativeMetrics && project.quantitativeMetrics.length > 0 && (
            <div
              style={{
                transform: isHovered ? 'translateZ(32px)' : 'translateZ(0px)',
                transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="mt-4 grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-950/75 border border-slate-800/90 shadow-inner"
            >
              {project.quantitativeMetrics.map((metric, idx) => (
                <div key={idx} className="text-center">
                  <span className="text-[10px] font-mono text-slate-400 block truncate">
                    {metric.label}
                  </span>
                  <span className="text-xs font-mono font-bold text-sky-400 block mt-0.5">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-950/90 border border-slate-800/80 text-slate-300 group-hover:border-slate-700 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div
          style={{
            transform: isHovered ? 'translateZ(38px)' : 'translateZ(0px)',
            transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between"
        >
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors cursor-pointer group/btn"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Architecture Specs</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="View Source Repository"
              >
                <Github className="w-4 h-4" />
              </a>
            ) : null}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Open Live Deployment"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : null}

            {!project.githubUrl && !project.liveUrl && (
              <span className="text-[10px] font-mono text-slate-400 px-2 py-1 rounded bg-slate-950 border border-slate-800/80 flex items-center gap-1">
                <Clock className="w-3 h-3 text-sky-400" />
                <span>{project.status || 'Private Build'}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
