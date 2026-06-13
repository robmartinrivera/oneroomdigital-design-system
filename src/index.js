/**
 * @ord/ds — One Room Digital design system barrel.
 * Re-exports every primitive, component, brand mark, and the cn util.
 *
 * Note: CSS is NOT imported here (side-effect-free barrel). Consumers import
 * the three stylesheets explicitly in main.jsx:
 *   import '@ord/ds/styles/tokens.css';
 *   import '@ord/ds/styles/base.css';
 *   import '@ord/ds/styles/animations.css';
 */

// util
export { cn } from './lib/cn';
export { fadeUp, fadeIn, stagger, scoreReveal, prefersReducedMotion } from './lib/motion';

// primitives
export { Button, buttonVariants } from './primitives/Button';
export { Badge, badgeVariants } from './primitives/Badge';
export { Input } from './primitives/Input';

// components
export { default as Section } from './components/Section';
export { default as Hero } from './components/Hero';
export { default as Navbar } from './components/Navbar';
export { default as Footer } from './components/Footer';
export { default as ScoreGauge, scoreMeta } from './components/ScoreGauge';
export { default as FindingCard, SEVERITY_RANK } from './components/FindingCard';
export { default as EmailGate } from './components/EmailGate';
export { default as LoadingState, DEFAULT_STEPS } from './components/LoadingState';
export { default as MethodologyPanel } from './components/MethodologyPanel';

// brand
export { default as Logo } from './brand/Logo';
export { default as DoorMark } from './brand/DoorMark';
