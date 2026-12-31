/**
 * @file variants.ts
 * Reusable Framer Motion Variants for Staggering, Masks, Reveals, and Interactions
 */

import { Variants } from 'framer-motion';
import { EASINGS, DURATIONS, DISTANCES } from './motionTokens';

/**
 * Orchestrated Stagger Container
 * Triggers children when parent comes into view.
 */
export const createStaggerContainer = (staggerChildren = 0.08, delayChildren = 0.05): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const staggerContainer: Variants = createStaggerContainer(0.09, 0.06);

/**
 * Staggered child item: gentle upward translation + opacity
 */
export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: DISTANCES.yMedium,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.normal,
      ease: EASINGS.confident,
    },
  },
};

/**
 * Headline Mask Reveal (Clip-Path)
 * Moves typography upward from behind an invisible clipping plane.
 */
export const maskRevealVariants: Variants = {
  hidden: {
    y: '105%',
    opacity: 0.1,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: DURATIONS.deliberate,
      ease: EASINGS.confident,
    },
  },
};

/**
 * Section Reveal Variants (Polygon Clip-Path + Smooth Elevation)
 */
export const sectionRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
    clipPath: 'polygon(0% 4%, 100% 0%, 100% 100%, 0% 100%)',
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    transition: {
      duration: DURATIONS.deliberate,
      ease: EASINGS.confident,
      staggerChildren: 0.1,
    },
  },
};

/**
 * Section Header Title & Accent Underline Coordination
 */
export const headerTitleVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.normal,
      ease: EASINGS.confident,
    },
  },
};

export const headerUnderlineVariants: Variants = {
  hidden: {
    scaleX: 0,
    opacity: 0.2,
  },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: DURATIONS.deliberate,
      delay: 0.18,
      ease: EASINGS.confident,
    },
  },
};

/**
 * Alternating Skills / Node Reveal Variants
 * Evokes an engineered alignment with subtle initial rotational tension snapping to 0.
 */
export const skillCardVariantsLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -24,
    y: 16,
    rotate: -1.2,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    transition: {
      duration: DURATIONS.normal,
      ease: EASINGS.confident,
    },
  },
};

export const skillCardVariantsRight: Variants = {
  hidden: {
    opacity: 0,
    x: 24,
    y: 16,
    rotate: 1.2,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    transition: {
      duration: DURATIONS.normal,
      ease: EASINGS.confident,
    },
  },
};

/**
 * Lab Module Panel Reveal
 */
export const labPanelVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.985,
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

/**
 * Form Field Floating Label and Focus Border Variants
 */
export const formFieldBorderVariants: Variants = {
  unfocused: {
    scaleX: 0,
    opacity: 0,
  },
  focused: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: DURATIONS.fast,
      ease: EASINGS.confident,
    },
  },
};
