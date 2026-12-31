import React, { useRef, useState, useCallback } from 'react';
import { motion, Variants } from 'framer-motion';
import { EASINGS, DURATIONS } from '../../motion/motionTokens';
import { Network } from 'lucide-react';

interface SkillCardProps {
  skill: { name: string; detail: string };
  isSelected: boolean;
  matchCount: number;
  index: number;
  onSelect: () => void;
}

// Engineered alternating enter animation (slight rotation that snaps true to 0)
const createAlternatingCardVariants = (index: number): Variants => {
  const isEven = index % 2 === 0;
  return {
    hidden: {
      opacity: 0,
      x: isEven ? -20 : 20,
      y: 16,
      rotate: isEven ? -1.5 : 1.5,
      scale: 0.98,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        duration: DURATIONS.normal,
        ease: EASINGS.confident,
      },
    },
  };
};

export const SkillCard: React.FC<SkillCardProps> = ({
  skill,
  isSelected,
  matchCount,
  index,
  onSelect,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const tiltX = -((y - centerY) / centerY) * 7;
    const tiltY = ((x - centerX) / centerX) * 7;

    setRotX(tiltX);
    setRotY(tiltY);
    setMousePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  }, []);

  return (
    <motion.div
      variants={createAlternatingCardVariants(index)}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setRotX(0);
          setRotY(0);
        }}
        onClick={onSelect}
        style={{
          transform: isHovered
            ? `rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(8px) scale(1.02)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)',
          transformStyle: 'preserve-3d',
          transition: isHovered
            ? 'transform 0.08s ease-out'
            : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`capability-node relative p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between cursor-pointer group select-none shadow-md h-full overflow-hidden ${
          isSelected
            ? 'bg-sky-950/70 border-sky-400 shadow-xl shadow-sky-500/20'
            : 'bg-slate-950/80 border-slate-800/90 hover:border-sky-500/50 hover:bg-slate-900/90'
        }`}
      >
        {/* Subtle Animated Border / Inner Glow Draw */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none rounded-xl"
            style={{
              background: `radial-gradient(circle 180px at ${mousePos.x}% ${mousePos.y}%, rgba(56, 189, 248, 0.18), transparent 75%)`,
            }}
          />
        )}

        {/* Content with Depth Layer */}
        <div
          style={{
            transform: isHovered ? 'translateZ(14px)' : 'translateZ(0px)',
            transition: 'transform 0.15s ease-out',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isSelected ? 'bg-sky-300 animate-pulse' : 'bg-sky-400'
                }`}
              />
              <span
                className={`text-sm font-semibold transition-colors ${
                  isSelected ? 'text-sky-300' : 'text-white group-hover:text-sky-300'
                }`}
              >
                {skill.name}
              </span>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20 shrink-0">
              {matchCount > 0 ? `${matchCount} Project${matchCount > 1 ? 's' : ''}` : 'Skill'}
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed pl-4">{skill.detail}</p>
        </div>

        {/* Footer Filter Trigger */}
        <div
          style={{
            transform: isHovered ? 'translateZ(18px)' : 'translateZ(0px)',
            transition: 'transform 0.15s ease-out',
          }}
          className="mt-3.5 pl-4 flex items-center gap-1.5 text-[11px] font-mono text-slate-500 group-hover:text-sky-400 transition-colors pt-2 border-t border-slate-800/60"
        >
          <Network className="w-3 h-3" />
          <span>
            {isSelected ? 'Active Filter (Click to reset)' : 'Filter showcase by this tech'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export const SkillsGrid: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = 'grid grid-cols-1 md:grid-cols-2 gap-4 pt-2' }) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.07,
            delayChildren: 0.05,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
