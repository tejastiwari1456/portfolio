export {
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  MOTION_DISTANCE,
  MOTION_SPRINGS,
  PRIMARY_EASE_FN,
  SECONDARY_EASE_FN,
  clampRevealDistance,
  computeMagneticOffset,
  computeParallaxRange,
  splitTextTokens,
} from '../../utils/motionTokens';

export { SmoothScrollProvider, useSmoothScroll } from './SmoothScrollProvider';
export { SplitText } from './SplitText';
export { Magnetic } from './Magnetic';
export { Parallax } from './Parallax';
export { Marquee } from './Marquee';
export { FilmGrainOverlay } from './FilmGrainOverlay';
export { ScrollBackgroundShift } from './ScrollBackgroundShift';
export {
  SectionTopRule,
  GhostSectionNumber,
  ScrambleEyebrow,
} from './SectionDecorations';
export {
  APPLE_EASE,
  APPLE_SPRING,
  APPLE_SLIDE_SPRING,
  APPLE_CONTROL_SPRING,
  Reveal,
  TextReveal,
  ParallaxLayer,
  StaggerContainer,
  StaggerItem,
  MagneticButton,
  FloatingSpringBadge,
  SpotlightTiltCard,
  CursorSpotlight,
} from './MotionWrappers';
