import React from 'react';
import { motion } from 'framer-motion';
import { createStaggerContainer } from '../../motion/variants';

interface ProjectGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  children,
  className = 'grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch',
  staggerDelay = 0.12,
}) => {
  return (
    <motion.div
      variants={createStaggerContainer(staggerDelay, 0.05)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
