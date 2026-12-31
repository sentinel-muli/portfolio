import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { EASINGS, DURATIONS } from '../../motion/motionTokens';
import { Terminal, Copy, Check, ExternalLink } from 'lucide-react';

interface LabModuleProps {
  id: string;
  badge: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  codeSnippet?: string;
  specs?: { label: string; value: string }[];
  tags?: string[];
}

const modulePanelVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    clipPath: 'polygon(0% 4%, 100% 0%, 100% 100%, 0% 100%)',
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    transition: {
      duration: DURATIONS.deliberate,
      ease: EASINGS.confident,
    },
  },
};

export const LabModule: React.FC<LabModuleProps> = ({
  badge,
  title,
  description,
  imageSrc,
  imageAlt,
  codeSnippet,
  specs,
  tags,
}) => {
  const [copied, setCopied] = useState(false);
  const [isImgHovered, setIsImgHovered] = useState(false);

  const handleCopy = () => {
    if (!codeSnippet) return;
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      variants={modulePanelVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="group relative rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-800/90 overflow-hidden shadow-2xl p-6 sm:p-8"
    >
      {/* Top Accent Gradient Border */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-80" />

      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-full border border-sky-500/25 mb-2">
            {badge}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{title}</h3>
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed font-sans mb-6">{description}</p>

      {/* Interactive Screenshot Showcase with Smooth Zoom & Slide-Up Telemetry Overlay */}
      <div
        className="relative rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 mb-6 cursor-pointer"
        onMouseEnter={() => setIsImgHovered(true)}
        onMouseLeave={() => setIsImgHovered(false)}
      >
        <motion.img
          src={imageSrc}
          alt={imageAlt}
          animate={{ scale: isImgHovered ? 1.04 : 1 }}
          transition={{ duration: 0.5, ease: EASINGS.confident }}
          className="w-full h-48 sm:h-64 object-cover object-center filter brightness-[0.92] contrast-[1.08]"
        />

        {/* Ambient Dark Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

        {/* Slide-Up Telemetry Badge on Image Hover */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: isImgHovered ? 0 : 20, opacity: isImgHovered ? 1 : 0 }}
          transition={{ duration: 0.25, ease: EASINGS.confident }}
          className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-lg bg-slate-950/90 border border-slate-700/80 backdrop-blur-md"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-slate-200 truncate">{imageAlt}</span>
          </div>
          <span className="text-[10px] font-mono text-sky-400">ACTIVE ENV</span>
        </motion.div>
      </div>

      {/* Structured Technical Specs Grid */}
      {specs && specs.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
          {specs.map((spec, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80 text-center"
            >
              <span className="text-[10px] font-mono text-slate-400 block truncate">
                {spec.label}
              </span>
              <span className="text-xs font-mono font-bold text-sky-400 block mt-0.5">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Interactive Terminal Snippet with Copy Interaction */}
      {codeSnippet && (
        <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950/95">
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-900/60">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              <span className="text-xs font-mono text-slate-300">configuration-manifest.sh</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-sky-300 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </motion.button>
          </div>
          <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
            {codeSnippet}
          </pre>
        </div>
      )}

      {/* Tags */}
      {tags && tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded text-xs font-mono bg-slate-950/90 border border-slate-800 text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
};
