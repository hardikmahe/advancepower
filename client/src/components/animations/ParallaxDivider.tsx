/**
 * ParallaxDivider.tsx
 *
 * A smooth parallax divider placed between homepage sections.
 * Creates a subtle depth effect with layered elements that move
 * at different speeds as the user scrolls.
 *
 * Variants:
 * - "gradient"  — soft gradient fade with floating accent shapes
 * - "geometric" — diagonal line pattern with parallax offset
 * - "wave"      — SVG wave with parallax vertical shift
 */

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type DividerVariant = "gradient" | "geometric" | "wave";

interface ParallaxDividerProps {
  variant?: DividerVariant;
  /** Height of the divider in pixels */
  height?: number;
  /** Whether to flip the divider vertically */
  flip?: boolean;
  /** Accent color — defaults to red-600 */
  accentColor?: string;
  className?: string;
}

export default function ParallaxDivider({
  variant = "gradient",
  height = 120,
  flip = false,
  accentColor = "#dc2626",
  className = "",
}: ParallaxDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax layers move at different speeds
  const y1 = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden pointer-events-none ${className}`}
      style={{
        height,
        transform: flip ? "scaleY(-1)" : undefined,
      }}
    >
      {variant === "gradient" && (
        <>
          {/* Background gradient layer */}
          <motion.div
            className="absolute inset-0"
            style={{ y: y1, opacity }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, transparent 0%, ${accentColor}08 30%, ${accentColor}05 70%, transparent 100%)`,
              }}
            />
          </motion.div>

          {/* Floating accent dots */}
          <motion.div
            className="absolute inset-0"
            style={{ y: y2 }}
          >
            <div
              className="absolute left-[15%] top-1/2 -translate-y-1/2 w-32 h-32 rounded-full blur-3xl"
              style={{ backgroundColor: `${accentColor}08` }}
            />
            <div
              className="absolute right-[20%] top-1/3 w-24 h-24 rounded-full blur-2xl"
              style={{ backgroundColor: `${accentColor}06` }}
            />
          </motion.div>

          {/* Thin center line */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 h-px"
            style={{
              width: "60%",
              opacity,
              background: `linear-gradient(90deg, transparent 0%, ${accentColor}20 30%, ${accentColor}30 50%, ${accentColor}20 70%, transparent 100%)`,
            }}
          />
        </>
      )}

      {variant === "geometric" && (
        <>
          {/* Diagonal lines with parallax */}
          <motion.div
            className="absolute inset-0"
            style={{ y: y1, opacity }}
          >
            <svg
              className="w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 1200 100"
            >
              <line
                x1="0" y1="80" x2="1200" y2="20"
                stroke={accentColor}
                strokeWidth="0.5"
                opacity="0.15"
              />
              <line
                x1="0" y1="90" x2="1200" y2="30"
                stroke={accentColor}
                strokeWidth="0.3"
                opacity="0.1"
              />
            </svg>
          </motion.div>

          {/* Counter-moving accent shapes */}
          <motion.div
            className="absolute inset-0"
            style={{ y: y2 }}
          >
            <div
              className="absolute left-[10%] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
              style={{ backgroundColor: `${accentColor}30` }}
            />
            <div
              className="absolute left-[50%] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: `${accentColor}25` }}
            />
            <div
              className="absolute right-[15%] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
              style={{ backgroundColor: `${accentColor}30` }}
            />
          </motion.div>
        </>
      )}

      {variant === "wave" && (
        <>
          {/* SVG wave with parallax */}
          <motion.div
            className="absolute inset-0"
            style={{ y: y1, opacity }}
          >
            <svg
              className="w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 1440 100"
            >
              <path
                d="M0,50 C240,20 480,80 720,50 C960,20 1200,80 1440,50"
                fill="none"
                stroke={accentColor}
                strokeWidth="1"
                opacity="0.12"
              />
              <path
                d="M0,60 C360,30 720,90 1080,50 C1260,35 1380,55 1440,60"
                fill="none"
                stroke={accentColor}
                strokeWidth="0.5"
                opacity="0.08"
              />
            </svg>
          </motion.div>

          {/* Subtle fill beneath the wave */}
          <motion.div
            className="absolute inset-0"
            style={{ y: y2 }}
          >
            <svg
              className="w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 1440 100"
            >
              <path
                d="M0,60 C240,30 480,80 720,50 C960,30 1200,70 1440,55 L1440,100 L0,100 Z"
                fill={accentColor}
                opacity="0.03"
              />
            </svg>
          </motion.div>
        </>
      )}
    </div>
  );
}
