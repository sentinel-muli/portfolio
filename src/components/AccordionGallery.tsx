import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, BookOpen, ArrowUpRight, Sparkles } from 'lucide-react';

export interface AccordionGalleryItem {
  id?: string;
  image: string;
  label: string;
  link?: string;
  badge?: string;
  category?: string;
  description?: string;
  status?: string;
  tags?: string[];
  project?: any;
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  defaultIndex?: number;
  expandRatio?: number;
  trigger?: 'hover' | 'click';
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  grayscale?: boolean;
  showLabels?: boolean;
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  height?: number | string;
  gap?: number;
  radius?: number;
  orientation?: 'horizontal' | 'vertical';
  onSelectItem?: (item: AccordionGalleryItem, index: number) => void;
  className?: string;
}

export const AccordionGallery: React.FC<AccordionGalleryProps> = ({
  items,
  defaultIndex = 0,
  expandRatio = 0.52,
  trigger = 'hover',
  accentColor = '#38bdf8',
  overlayColor = '#060010',
  textColor = '#ffffff',
  grayscale = true,
  showLabels = true,
  duration = 0.6,
  ease = 'cubic-bezier(0.16, 1, 0.3, 1)',
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  height = 460,
  gap = 10,
  radius = 16,
  orientation = 'horizontal',
  onSelectItem,
  className = '',
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(defaultIndex);
  const [tiltValues, setTiltValues] = useState<{
    [key: number]: { rotX: number; rotY: number; posX: number; posY: number };
  }>({});
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handlePointerEnter = (index: number) => {
    if (trigger === 'hover') {
      setActiveIndex(index);
    }
  };

  const handleClick = (item: AccordionGalleryItem, index: number) => {
    setActiveIndex(index);
    if (onSelectItem) {
      onSelectItem(item, index);
    }
  };

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, index: number) => {
      if (index !== activeIndex) return;
      const card = cardRefs.current[index];
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotX = -((y - centerY) / centerY) * tilt;
      const rotY = ((x - centerX) / centerX) * tilt;
      const posX = ((x - centerX) / centerX) * 20 * parallax;
      const posY = ((y - centerY) / centerY) * 20 * parallax;

      setTiltValues((prev) => ({
        ...prev,
        [index]: { rotX, rotY, posX, posY },
      }));
    },
    [activeIndex, parallax, tilt]
  );

  const handleMouseLeave = (index: number) => {
    setTiltValues((prev) => ({
      ...prev,
      [index]: { rotX: 0, rotY: 0, posX: 0, posY: 0 },
    }));
  };

  const isHorizontal = orientation === 'horizontal';

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${className}`}
      style={{
        height: typeof height === 'number' ? `${height}px` : height,
      }}
    >
      <div
        className={`w-full h-full flex ${isHorizontal ? 'flex-col md:flex-row' : 'flex-col'}`}
        style={{
          gap: `${gap}px`,
        }}
      >
        {items.map((item, index) => {
          const isActive = activeIndex === index;
          const tiltData = tiltValues[index] || { rotX: 0, rotY: 0, posX: 0, posY: 0 };

          // Responsive flex weight calculation
          // Active item takes significantly more space, others compress smoothly
          const flexGrow = isActive ? Math.max(2.8, items.length * expandRatio) : 1;

          return (
            <motion.div
              key={item.id || index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                flex: `${flexGrow} 1 0%`,
              }}
              transition={{
                layout: { duration, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.4, delay: index * stagger },
              }}
              onMouseEnter={() => handlePointerEnter(index)}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
              onClick={() => handleClick(item, index)}
              style={{
                borderRadius: `${radius}px`,
                transform: isActive
                  ? `perspective(1000px) rotateX(${tiltData.rotX}deg) rotateY(${tiltData.rotY}deg)`
                  : 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
                transformStyle: 'preserve-3d',
                borderColor: isActive ? accentColor : 'rgba(30, 41, 59, 0.8)',
              }}
              className={`relative overflow-hidden cursor-pointer border transition-colors duration-300 group shadow-xl ${
                isActive
                  ? 'border-sky-400/80 shadow-2xl shadow-sky-500/20 ring-1 ring-sky-400/30'
                  : 'border-slate-800/90 hover:border-slate-700/90'
              }`}
            >
              {/* Background Image Layer with Parallax */}
              <motion.div
                className="absolute inset-0 w-full h-full"
                animate={{
                  x: isActive ? tiltData.posX : 0,
                  y: isActive ? tiltData.posY : 0,
                  scale: isActive ? 1.08 : 1.0,
                }}
                transition={{
                  duration: 0.2,
                  ease: 'easeOut',
                }}
                style={{
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter:
                    !isActive && grayscale
                      ? 'grayscale(85%) contrast(1.1) brightness(0.65)'
                      : 'brightness(0.85) contrast(1.15)',
                  willChange: 'transform, filter',
                }}
              />

              {/* Gradient Scrim & Overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
                style={{
                  backgroundColor: overlayColor,
                  opacity: isActive ? 0.45 : 0.72,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060a14] via-[#060a14]/60 to-transparent pointer-events-none" />

              {/* Ambient Top Glow Line on Active Item */}
              {isActive && (
                <div
                  className="absolute top-0 inset-x-0 h-[2px] transition-all duration-300 pointer-events-none"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
                  }}
                />
              )}

              {/* Item Card Content */}
              <div className="relative z-10 w-full h-full p-4 sm:p-6 flex flex-col justify-between pointer-events-none">
                {/* Top Badge & Index */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs px-2.5 py-1 rounded-full border transition-all duration-300 flex items-center gap-1.5 backdrop-blur-md ${
                      isActive
                        ? 'bg-sky-950/80 border-sky-400/60 text-sky-300 font-semibold shadow-sm'
                        : 'bg-black/60 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                    <span>0{index + 1}</span>
                    {isActive && item.badge && (
                      <span className="hidden sm:inline text-[11px] text-slate-300">
                        · {item.badge}
                      </span>
                    )}
                  </span>

                  {item.status && (
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full backdrop-blur-md transition-opacity duration-300 ${
                        isActive
                          ? 'opacity-100 bg-slate-950/80 border border-slate-800 text-slate-300'
                          : 'opacity-0 md:opacity-60 bg-black/40 text-slate-400'
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </div>

                {/* Bottom Content Area */}
                {showLabels && (
                  <div className="mt-auto">
                    {/* Collapsed view vertical label (desktop horizontal orientation) */}
                    {!isActive && isHorizontal && (
                      <div className="hidden md:block transition-opacity duration-300">
                        <span
                          className="font-mono text-xs font-semibold tracking-wider uppercase block truncate transform -rotate-90 origin-bottom-left whitespace-nowrap text-slate-300"
                          style={{
                            maxWidth: '260px',
                            marginBottom: '10px',
                            marginLeft: '18px',
                          }}
                        >
                          {item.label}
                        </span>
                      </div>
                    )}

                    {/* Active Expanded Label & Details */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.35, ease: 'easeOut' }}
                          className="space-y-2 pointer-events-auto"
                        >
                          <h3
                            className="text-lg sm:text-2xl font-bold tracking-tight font-sans"
                            style={{ color: textColor }}
                          >
                            {item.label}
                          </h3>

                          {item.description && (
                            <p className="text-xs sm:text-sm text-slate-200 line-clamp-3 sm:line-clamp-none max-w-xl font-sans leading-relaxed">
                              {item.description}
                            </p>
                          )}

                          {/* Tech Tags */}
                          {item.tags && item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {item.tags.slice(0, 5).map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950/80 border border-slate-800/90 text-slate-300 backdrop-blur-sm"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Action Bar */}
                          <div className="pt-3 flex items-center justify-between">
                            <span className="text-xs font-mono font-semibold text-sky-400 flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>View Project Details</span>
                            </span>

                            <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-400/50 flex items-center justify-center text-sky-300 group-hover:scale-110 transition-transform">
                              <ArrowUpRight className="w-4 h-4" />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Collapsed label for mobile/vertical */}
                    {!isActive && !isHorizontal && (
                      <span className="text-xs font-semibold text-slate-300 truncate block">
                        {item.label}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AccordionGallery;
