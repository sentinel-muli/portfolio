/**
 * @file motionTokens.ts
 * Core Motion Design Tokens for CyberGuard / Professional Security-Minded Portfolio
 *
 * Easing Philosophy:
 * - Confident / Tactical: Fast launch with a long, controlled deceleration curve.
 * - Smooth / Organic: Balanced acceleration and deceleration for content transitions.
 * - Crisp / Responsive: Ultra-snappy response for interactive micro-feedback.
 * - Spring: Physical spring parameters tuned to prevent bouncing or "cartoonish" overshoot.
 */

export const EASINGS = {
  /**
   * Tactical & Confident [0.16, 1, 0.3, 1] (expo.out equivalent)
   * Best for: Section reveals, modal entrances, prominent headline masks.
   */
  confident: [0.16, 1, 0.3, 1] as const,

  /**
   * Smooth & Balanced [0.25, 0.1, 0.25, 1] (cubic-bezier easeInOut modern)
   * Best for: Sub-elements, secondary badges, floating background graphics.
   */
  smooth: [0.25, 0.1, 0.25, 1] as const,

  /**
   * Crisp & Snappy [0.2, 0, 0, 1]
   * Best for: Tab switches, tooltip reveals, hover state resets.
   */
  crisp: [0.2, 0, 0, 1] as const,

  /**
   * Gentle Exit [0.4, 0, 1, 1]
   * Best for: Disappearing elements, modal close.
   */
  exit: [0.4, 0, 1, 1] as const,
};

export const SPRINGS = {
  /**
   * Snappy Button / Micro-interaction
   */
  snappy: {
    type: 'spring',
    stiffness: 400,
    damping: 28,
    mass: 0.6,
  } as const,

  /**
   * Controlled Magnetic / Cursor-follow
   */
  magnetic: {
    type: 'spring',
    stiffness: 220,
    damping: 20,
    mass: 0.5,
  } as const,

  /**
   * Soft Modal / Floating Card
   */
  soft: {
    type: 'spring',
    stiffness: 180,
    damping: 24,
    mass: 0.8,
  } as const,
};

export const DURATIONS = {
  instant: 0.12,
  fast: 0.24,
  normal: 0.45,
  deliberate: 0.7,
  ambient: 4.0,
} as const;

export const DISTANCES = {
  ySmall: 10,
  yMedium: 24,
  yLarge: 48,
  scaleSlight: 0.96,
} as const;
