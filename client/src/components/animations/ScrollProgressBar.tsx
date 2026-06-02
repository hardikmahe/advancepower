/**
 * ScrollProgressBar.tsx
 *
 * A thin vertical progress indicator fixed to the right edge of the viewport.
 * Fills from top to bottom as the user scrolls through the page.
 * Uses a subtle red gradient for the light theme.
 */

import { useScroll, useSpring, motion } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Track */}
      <div
        className="fixed right-0 top-0 w-[2px] h-full z-50 pointer-events-none"
        style={{ background: "rgba(0,0,0,0.04)" }}
      />
      {/* Fill */}
      <motion.div
        className="fixed right-0 top-0 w-[2px] z-50 pointer-events-none origin-top"
        style={{
          scaleY,
          height: "100vh",
          background:
            "linear-gradient(to bottom, rgba(220,38,38,0.6) 0%, rgba(220,38,38,0.3) 50%, rgba(220,38,38,0.1) 100%)",
          transformOrigin: "top",
        }}
      />
    </>
  );
}
