import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CurtainTransitionProps {
  isTransitioning: boolean;
  onMidpointReached: () => void;
  onTransitionComplete: () => void;
  roomTitle?: string;
  roomIndex?: number;
  totalRooms?: number;
  children: React.ReactNode;
}

export const CurtainTransition: React.FC<CurtainTransitionProps> = ({
  isTransitioning,
  onMidpointReached,
  onTransitionComplete,
  roomTitle,
  roomIndex,
  totalRooms = 5,
  children,
}) => {
  const [curtainPhase, setCurtainPhase] = useState<'idle' | 'closing' | 'closed' | 'opening'>(
    'idle'
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);
  const timersRef = useRef<NodeJS.Timeout[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  // Check user preference for reduced motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);

  // Exact 5.0-second theatrical sequence (no skip):
  // Phase 1: Closing curtains (2000ms)
  // Phase 2: Closed hold & telemetry (1000ms)
  // Phase 3: Opening curtains (2000ms)
  // Total = 5000ms (5.0 seconds)
  useEffect(() => {
    if (!isTransitioning) return;

    if (prefersReducedMotion) {
      onMidpointReached();
      const t = setTimeout(() => {
        onTransitionComplete();
      }, 150);
      timersRef.current.push(t);
      return clearAllTimers;
    }

    clearAllTimers();
    setCurtainPhase('closing');
    startTimeRef.current = performance.now();

    const TOTAL_MS = 5000;

    // Progress bar loop across 5 seconds
    const updateProgress = () => {
      const elapsed = performance.now() - startTimeRef.current;
      const pct = Math.min(100, (elapsed / TOTAL_MS) * 100);
      setProgress(pct);
      if (pct < 100) {
        animFrameRef.current = requestAnimationFrame(updateProgress);
      }
    };
    animFrameRef.current = requestAnimationFrame(updateProgress);

    // Phase 1 -> Phase 2: Curtains meet at center at 2000ms
    const closedTimer = setTimeout(() => {
      setCurtainPhase('closed');
      onMidpointReached();

      // Phase 2 -> Phase 3: Hold closed for 1000ms for cinematic ambiance and scene title readout
      const openTimer = setTimeout(() => {
        setCurtainPhase('opening');

        // Phase 3 finish: Curtains fully open 2000ms later (total 5000ms)
        const finishTimer = setTimeout(() => {
          setCurtainPhase('idle');
          setProgress(100);
          onTransitionComplete();
        }, 2000);

        timersRef.current.push(finishTimer);
      }, 1000);

      timersRef.current.push(openTimer);
    }, 2000);

    timersRef.current.push(closedTimer);

    return clearAllTimers;
  }, [
    isTransitioning,
    prefersReducedMotion,
    onMidpointReached,
    onTransitionComplete,
    clearAllTimers,
  ]);

  const isCurtainVisible = curtainPhase !== 'idle';
  const isCurtainsClosed = curtainPhase === 'closed' || curtainPhase === 'closing';

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Active Room Content */}
      <div className="relative w-full min-h-screen">{children}</div>

      {/* Cinematic Fabric Curtains Overlay */}
      <AnimatePresence>
        {isCurtainVisible && (
          <div className="fixed inset-0 z-50 pointer-events-auto overflow-hidden flex select-none">
            {/* Left Curtain Panel (2.0s duration) */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{
                x: isCurtainsClosed ? '0%' : '-100%',
              }}
              exit={{ x: '-100%' }}
              transition={{
                duration: 2.0,
                ease: [0.7, 0, 0.2, 1],
              }}
              className="w-1/2 h-full relative pointer-events-auto bg-[#04060b] border-r border-sky-400/40 shadow-[25px_0_60px_rgba(0,0,0,0.95)] overflow-hidden"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    90deg,
                    rgba(6, 10, 18, 0.98) 0px,
                    rgba(14, 22, 38, 0.95) 50px,
                    rgba(4, 7, 14, 0.99) 100px,
                    rgba(18, 28, 50, 0.92) 150px
                  )
                `,
              }}
            >
              {/* Vertical velvet folds and lighting simulation */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-transparent to-black/70 pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-950/25 via-transparent to-black/90 pointer-events-none" />

              {/* Ambient cloth wave glow */}
              <motion.div
                animate={{
                  opacity: [0.15, 0.35, 0.15],
                  x: ['-5%', '5%', '-5%'],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-sky-500/10 to-transparent pointer-events-none"
              />

              {/* Edge highlight / metallic vertical rim */}
              <div className="absolute top-0 right-0 bottom-0 w-[2px] bg-gradient-to-b from-sky-400/20 via-sky-400 to-sky-400/20 shadow-[0_0_16px_rgba(56,189,248,0.9)]" />
            </motion.div>

            {/* Right Curtain Panel (2.0s duration) */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{
                x: isCurtainsClosed ? '0%' : '100%',
              }}
              exit={{ x: '100%' }}
              transition={{
                duration: 2.0,
                ease: [0.7, 0, 0.2, 1],
              }}
              className="w-1/2 h-full relative pointer-events-auto bg-[#04060b] border-l border-sky-400/40 shadow-[-25px_0_60px_rgba(0,0,0,0.95)] overflow-hidden"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    90deg,
                    rgba(18, 28, 50, 0.92) 0px,
                    rgba(4, 7, 14, 0.99) 50px,
                    rgba(14, 22, 38, 0.95) 100px,
                    rgba(6, 10, 18, 0.98) 150px
                  )
                `,
              }}
            >
              {/* Vertical velvet folds and lighting simulation */}
              <div className="absolute inset-0 bg-gradient-to-l from-black/85 via-transparent to-black/70 pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-950/25 via-transparent to-black/90 pointer-events-none" />

              {/* Ambient cloth wave glow */}
              <motion.div
                animate={{
                  opacity: [0.15, 0.35, 0.15],
                  x: ['5%', '-5%', '5%'],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-gradient-to-l from-transparent via-sky-500/10 to-transparent pointer-events-none"
              />

              {/* Edge highlight / metallic vertical rim */}
              <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-gradient-to-b from-sky-400/20 via-sky-400 to-sky-400/20 shadow-[0_0_16px_rgba(56,189,248,0.9)]" />
            </motion.div>

            {/* Central Cinematic Telemetry & Room Emblem */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{
                  opacity: curtainPhase === 'closed' ? 1 : 0,
                  scale: curtainPhase === 'closed' ? 1 : 0.9,
                  y: curtainPhase === 'closed' ? 0 : 10,
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-4 max-w-lg w-full p-8 rounded-2xl bg-black/85 border border-sky-500/40 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.9)] text-center"
              >
                {/* Scene Indicator & Equalizer */}
                <div className="flex items-center justify-between w-full pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,1)] animate-ping" />
                    <span className="text-[11px] font-mono tracking-widest text-sky-400 uppercase font-semibold">
                      SCENE {roomIndex !== undefined ? `0${roomIndex + 1}` : ''} / 0{totalRooms}
                    </span>
                  </div>

                  {/* Soundwave Equalizer Bars */}
                  <div className="flex items-end gap-1 h-3.5">
                    {[0.6, 1.0, 0.4, 0.8, 0.5, 0.9, 0.3].map((heightRatio, i) => (
                      <motion.span
                        key={i}
                        animate={{
                          scaleY: [heightRatio, 1, 0.2, heightRatio],
                        }}
                        transition={{
                          duration: 0.8 + i * 0.1,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="w-1 bg-sky-400 origin-bottom rounded-full"
                        style={{ height: '100%' }}
                      />
                    ))}
                  </div>
                </div>

                {/* Main Destination Title */}
                <div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 block mb-1">
                    DESTINATION ENVIRONMENT
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-sans text-white tracking-tight">
                    {roomTitle || 'Next Room'}
                  </h3>
                </div>

                {/* Horizontal Accent Line */}
                <div className="w-36 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent rounded-full" />

                {/* Subtitle Telemetry */}
                <p className="text-xs font-mono text-slate-300">
                  RECONFIGURING SYSTEMS WORKSPACE · 5-SECOND THEATRICAL MIGRATION
                </p>

                {/* Progress Bar of the 5.0-second transition */}
                <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800 mt-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-sky-500 to-cyan-400"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
