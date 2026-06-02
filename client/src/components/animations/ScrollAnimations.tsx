/**
 * ScrollAnimations.tsx
 * Clean, subtle scroll-triggered animation primitives.
 * Uses Framer Motion's useInView for viewport-entry animations.
 * Designed to feel natural and smooth — no jarring parallax or zoom effects.
 */

import { useRef, ReactNode } from "react";
import {
  motion,
  useInView,
} from "framer-motion";

// Shared easing — smooth ease-out
const EASE = [0.25, 0.46, 0.45, 0.94] as const;

// ─────────────────────────────────────────────
// 1. TextReveal — words fade + slide up when entering viewport
// ─────────────────────────────────────────────
interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}
export function TextReveal({ children, className = "", delay = 0 }: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// 2. ScrollReveal — generic fade + lift on scroll enter
// ─────────────────────────────────────────────
interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}
export function ScrollReveal({ children, className = "", delay = 0, yOffset = 30 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// 3. ZoomReveal — subtle scale from slightly small + fade in
// ─────────────────────────────────────────────
interface ZoomRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  fromScale?: number;
}
export function ZoomReveal({ children, className = "", delay = 0, fromScale = 0.96 }: ZoomRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: fromScale }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: fromScale }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// 4. FadeInStagger — staggered children fade-in
// ─────────────────────────────────────────────
interface FadeInStaggerProps {
  children: ReactNode;
  className?: string;
  index?: number;
  staggerDelay?: number;
}
export function FadeInStagger({ children, className = "", index = 0, staggerDelay = 0.08 }: FadeInStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{
        duration: 0.5,
        delay: index * staggerDelay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// 5. HorizontalSlide — slide in from left or right
// ─────────────────────────────────────────────
interface HorizontalSlideProps {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right";
  distance?: number;
  delay?: number;
}
export function HorizontalSlide({
  children,
  className = "",
  direction = "left",
  distance = 30,
  delay = 0,
}: HorizontalSlideProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });
  const x = direction === "left" ? -distance : distance;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, x }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// 6. ScaleOnScroll — viewport-entry scale animation (subtle)
// ─────────────────────────────────────────────
interface ScaleOnScrollProps {
  children: ReactNode;
  className?: string;
  from?: number;
  to?: number;
}
export function ScaleOnScroll({ children, className = "", from = 0.97, to = 1 }: ScaleOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: from }}
      animate={inView ? { opacity: 1, scale: to } : { opacity: 0, scale: from }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// 7. SectionZoom — now a simple fade-in wrapper (no scroll-linked zoom)
//    Kept for API compatibility so existing sections don't break.
// ─────────────────────────────────────────────
interface SectionZoomProps {
  children: ReactNode;
  className?: string;
}
export function SectionZoom({ children, className = "" }: SectionZoomProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// 8. HeroParallax — kept for API compatibility, now a simple wrapper
// ─────────────────────────────────────────────
interface HeroParallaxProps {
  children: ReactNode;
  className?: string;
}
export function HeroParallax({ children, className = "" }: HeroParallaxProps) {
  return <div className={className}>{children}</div>;
}

// ─────────────────────────────────────────────
// 9. ParallaxSection — kept for API compatibility, now a simple wrapper
// ─────────────────────────────────────────────
interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  speed?: number;
}
export function ParallaxSection({ children, className = "" }: ParallaxSectionProps) {
  return <div className={className}>{children}</div>;
}

// ─────────────────────────────────────────────
// 10. ProgressLine — animated horizontal rule that draws on scroll
// ─────────────────────────────────────────────
interface ProgressLineProps {
  className?: string;
  color?: string;
}
export function ProgressLine({ className = "", color = "bg-accent" }: ProgressLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px 0px" });

  return (
    <div ref={ref} className={`w-full h-px bg-border overflow-hidden ${className}`}>
      <motion.div
        className={`h-full ${color}`}
        initial={{ scaleX: 0, transformOrigin: "left" }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.0, ease: EASE }}
      />
    </div>
  );
}

// ─────────────────────────────────────────────
// 11. ParallaxFloat — kept for API compatibility, now a simple wrapper
// ─────────────────────────────────────────────
interface ParallaxFloatProps {
  children: ReactNode;
  className?: string;
  speed?: number;
}
export function ParallaxFloat({ children, className = "" }: ParallaxFloatProps) {
  return <div className={className}>{children}</div>;
}
