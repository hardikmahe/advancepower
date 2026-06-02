/**
 * ParallaxStars.tsx
 *
 * Pure CSS parallax pixel stars effect adapted for a light theme.
 * Uses multiple layers of small dots (red/dark) moving at different speeds
 * to create a mesmerizing depth-of-field parallax animation.
 *
 * Based on the classic "Pure CSS Parallax Pixel Stars" technique,
 * adapted to use red-tinted particles on a gradient background.
 */

import { useMemo } from "react";

/**
 * Generate random box-shadow positions for star particles.
 * Returns a CSS box-shadow string with n random positions.
 */
function generateStars(n: number, color: string, spread: number = 2000): string {
  const shadows: string[] = [];
  for (let i = 0; i < n; i++) {
    const x = Math.floor(Math.random() * spread);
    const y = Math.floor(Math.random() * spread);
    shadows.push(`${x}px ${y}px ${color}`);
  }
  return shadows.join(", ");
}

interface ParallaxStarsProps {
  className?: string;
}

export default function ParallaxStars({ className = "" }: ParallaxStarsProps) {
  // Memoize the star positions so they don't regenerate on re-render
  const smallStars = useMemo(() => generateStars(600, "rgba(220, 38, 38, 0.3)"), []);
  const mediumStars = useMemo(() => generateStars(200, "rgba(220, 38, 38, 0.45)"), []);
  const largeStars = useMemo(() => generateStars(80, "rgba(220, 38, 38, 0.6)"), []);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-50/40 via-transparent to-red-50/40" />

      {/* Layer 1: Small stars — fastest animation */}
      <div
        className="stars-layer-1"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          background: "transparent",
          boxShadow: smallStars,
          animation: "animStars 50s linear infinite",
        }}
      >
        <div
          style={{
            content: '""',
            position: "absolute",
            top: "2000px",
            width: "1px",
            height: "1px",
            background: "transparent",
            boxShadow: smallStars,
          }}
        />
      </div>

      {/* Layer 2: Medium stars — medium speed */}
      <div
        className="stars-layer-2"
        style={{
          position: "absolute",
          width: "2px",
          height: "2px",
          background: "transparent",
          boxShadow: mediumStars,
          animation: "animStars 100s linear infinite",
        }}
      >
        <div
          style={{
            content: '""',
            position: "absolute",
            top: "2000px",
            width: "2px",
            height: "2px",
            background: "transparent",
            boxShadow: mediumStars,
          }}
        />
      </div>

      {/* Layer 3: Large stars — slowest animation */}
      <div
        className="stars-layer-3"
        style={{
          position: "absolute",
          width: "3px",
          height: "3px",
          borderRadius: "50%",
          background: "transparent",
          boxShadow: largeStars,
          animation: "animStars 150s linear infinite",
        }}
      >
        <div
          style={{
            content: '""',
            position: "absolute",
            top: "2000px",
            width: "3px",
            height: "3px",
            borderRadius: "50%",
            background: "transparent",
            boxShadow: largeStars,
          }}
        />
      </div>
    </div>
  );
}
