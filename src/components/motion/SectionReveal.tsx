import React from 'react';
import { motion } from 'framer-motion';
import { useSectionReveal } from '../../motion/useSectionReveal';
import { sectionRevealVariants } from '../../motion/variants';

interface SectionRevealProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  showDivider?: boolean;
  dividerGradient?: string;
}

export const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  id,
  className = '',
  showDivider = true,
  dividerGradient = 'from-transparent via-sky-500/40 to-transparent',
}) => {
  const { ref, isInView, prefersReducedMotion } = useSectionReveal({
    amount: 0.1,
    margin: '-80px',
  });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={prefersReducedMotion ? { opacity: 0 } : 'hidden'}
      animate={
        prefersReducedMotion ? { opacity: isInView ? 1 : 0 } : isInView ? 'visible' : 'hidden'
      }
      variants={sectionRevealVariants}
      className={`relative ${className}`}
      style={{
        willChange: 'transform, opacity, clip-path',
      }}
    >
      {/* Coordinated Animated Top Divider Line */}
      {showDivider && (
        <div className="absolute top-0 inset-x-0 overflow-hidden h-[1px] pointer-events-none">
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full h-full bg-gradient-to-r ${dividerGradient} origin-center`}
          />
        </div>
      )}

      {children}
    </motion.section>
  );
};
