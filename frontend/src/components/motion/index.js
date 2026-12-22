/**
 * Shared Motion System Barrel (`src/components/motion`)
 * GPU-accelerated, Builder Studio & @dnd-kit safe, prefers-reduced-motion compliant.
 */
import './motion.css';

export {
  useInViewOnce,
  useBuilderMotionMode,
  usePrefersReducedMotion,
  normalizeTimeSeconds,
} from './useInViewOnce.js';

export { ScrollReveal } from './ScrollReveal.jsx';
export { StaggerContainer, StaggerItem } from './Stagger.jsx';
export { ImageMaskReveal } from './ImageMaskReveal.jsx';
export { AnimatedCounter, parseCounterValue } from './AnimatedCounter.jsx';
export { HoverLiftCard, ShineButton } from './InteractivePrimitives.jsx';

// Re-export legacy Kusinera Framer Motion helpers for full project unification
export {
  EASE_PREMIUM,
  EASE_KUSINERA,
  SPRING_KUSINERA,
  SPRING_SNAPPY,
  useMotionMode,
  Reveal,
  Stagger,
  DualArrow,
  Pressable,
  useElementScrollProgress,
  KenBurnsBackground,
  ScrollDrift,
  ScrollWordReveal,
  ImageSettleFrame,
  useNavScrollState,
  useScrolled,
  withAlpha,
} from '../../shared/motion/MotionPrimitives.jsx';
