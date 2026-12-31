import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  Shield,
  CheckCircle2,
  FileCode,
  ArrowUpRight,
  Minus,
  Square,
  Terminal,
  Cpu,
  Gauge,
} from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className={`relative w-full bg-[#090d18]/95 border border-sky-500/40 rounded-xl shadow-2xl shadow-sky-500/10 overflow-hidden my-4 transition-all duration-300 ${
            isMaximized ? 'max-w-[96vw] min-h-[90vh]' : 'max-w-4xl'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Mechanical / Window-Frame Modal Header: [ — ] [ 🗖 ] [ ✕ ] */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#060a12] border-b border-slate-800 select-none">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-sky-400/80 animate-pulse" />
              <span className="text-xs font-mono font-semibold text-slate-300 tracking-wider uppercase">
                SPEC_VIEWER // {project.id}.manifest
              </span>
            </div>

            {/* Window control action buttons: Minimize, Maximize, Close */}
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="w-7 h-7 rounded flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title="Minimize window [ — ]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="w-7 h-7 rounded flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title={isMaximized ? 'Restore window' : 'Maximize window [ 🗖 ]'}
              >
                <Square className="w-3 h-3" />
              </button>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded flex items-center justify-center text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer"
                title="Close window [ ✕ ]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Modal Content Body */}
          <div className="p-5 sm:p-8 space-y-6 max-h-[78vh] overflow-y-auto">
            {/* Header Title & Badges */}
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-2">
                <span className="px-2.5 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-400 font-semibold">
                  {project.badge}
                </span>
                <span className="text-slate-600">·</span>
                <span className="uppercase text-slate-400 font-mono text-[11px] px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                  {project.category}
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-sky-400 font-mono text-[11px] flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> {project.status || 'VERIFIED BUILD'}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {project.title}
              </h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                {project.fullDesc || project.shortDesc}
              </p>

              {/* Real-time Quantitative Metric Badges */}
              {project.quantitativeMetrics && project.quantitativeMetrics.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                  {project.quantitativeMetrics.map((metric, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 hover:border-sky-500/40 transition-colors"
                    >
                      <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono mb-1">
                        <span>{metric.label}</span>
                        <Gauge className="w-3 h-3 text-sky-400" />
                      </div>
                      <div className="text-base sm:text-lg font-bold text-white font-mono">
                        {metric.value}
                      </div>
                      {metric.detail && (
                        <span className="text-[10px] text-slate-500 block mt-0.5 font-sans">
                          {metric.detail}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Key Engineering Deliverables */}
              {project.bullets && project.bullets.length > 0 && (
                <div className="mt-4 p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-sky-400 block mb-1">
                    Key Engineering Deliverables
                  </span>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {project.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Technical Tags */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-xs font-mono text-slate-500 mr-1">TECH STACK:</span>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Architecture Deep-Dive */}
            {project.architecture && (
              <div className="space-y-4 pt-4 border-t border-slate-800/80">
                <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800 space-y-4">
                  <div>
                    <h4 className="text-xs font-mono font-semibold uppercase text-sky-400 tracking-wider">
                      The Engineering & System Challenge
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                      {project.architecture.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono font-semibold uppercase text-emerald-400 tracking-wider">
                      Architectural Solution
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                      {project.architecture.solution}
                    </p>
                  </div>
                </div>

                {/* Security & Reliability Specs */}
                <div className="space-y-2.5 pt-2">
                  <h4 className="text-xs font-mono font-semibold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-sky-400" />
                    Hardened Engineering & Security Invariants
                  </h4>
                  <div className="space-y-2">
                    {project.architecture.securitySpecs.map((spec, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs text-slate-300 p-2.5 rounded bg-slate-950/50 border border-slate-800/70"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lessons Learned */}
                {project.architecture.lessonsLearned && (
                  <div className="text-xs text-slate-300 p-3.5 bg-slate-950/80 rounded-xl border border-slate-800">
                    <span className="text-sky-400 font-semibold font-mono">
                      ENGINEERING TAKEAWAY:{' '}
                    </span>
                    <span>{project.architecture.lessonsLearned}</span>
                  </div>
                )}
              </div>
            )}

            {/* Code Snippet / Config */}
            {project.codeSnippet && (
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-sky-300 font-medium">
                    <FileCode className="w-3.5 h-3.5" />
                    {project.codeSnippet.filename}
                  </span>
                  <span className="text-[11px] text-slate-500">DETERMINISTIC MANIFEST</span>
                </div>
                <pre className="p-4 bg-slate-950 border border-slate-800 rounded-xl font-mono text-xs text-slate-300 overflow-x-auto">
                  <code>{project.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Modal Action Footer */}
          <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-[#060a12] border-t border-slate-800">
            <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
              {project.status || 'Project Details'}
            </span>

            <div className="flex items-center gap-3 ml-auto">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-white bg-sky-600 hover:bg-sky-500 transition-colors shadow-sm shadow-sky-600/20"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {!project.githubUrl && !project.liveUrl && (
                <span className="text-xs font-mono text-slate-400 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
                  {project.status || 'Private Build / In Development'}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
