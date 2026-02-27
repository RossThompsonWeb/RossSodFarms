/**
 * Centralized motion/animation tokens.
 * Used by Reveal, Stagger, and Hover components.
 * Respect prefers-reduced-motion when animationsEnabled is true.
 */

export interface MotionConfig {
  /** Default duration in ms */
  duration: number;
  /** Slower variant for larger elements */
  durationSlow: number;
  /** CSS easing function */
  easing: string;
  /** Distance for slide-up (px) */
  distance: number;
  /** Delay between staggered children (ms) */
  staggerDelay: number;
  /** Hover: translate Y (px) */
  hoverLift: number;
  /** Hover: scale multiplier */
  hoverScale: number;
  /** Hover: shadow blur (px) - 0 to disable */
  hoverShadow: number;
}

export const motionConfig: MotionConfig = {
  duration: 500,
  durationSlow: 700,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  distance: 24,
  staggerDelay: 80,
  hoverLift: -4,
  hoverScale: 1.02,
  hoverShadow: 12,
};

export default motionConfig;
