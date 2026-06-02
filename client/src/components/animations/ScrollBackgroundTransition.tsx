/**
 * ScrollBackgroundTransition.tsx
 *
 * Watches which section is most visible in the viewport and applies
 * a smooth CSS transition to the document background color.
 *
 * Uses a simple CSS transition instead of manual rAF interpolation
 * for buttery-smooth, GPU-accelerated color changes.
 */

import { useEffect } from "react";

// ─── Section color map (light theme — very subtle shifts) ─────────────────────
const SECTION_COLORS: Record<string, string> = {
  home:            "#ffffff",
  about:           "#fafafa",
  products:        "#f9fafb",
  sectors:         "#faf9f7",
  infrastructure:  "#f9fafb",
  dispatches:      "#fafaf9",
  clients:         "#fafafa",
  statistics:      "#f9f9fb",
  certifications:  "#f9fafb",
  contact:         "#faf9f8",
};

const DEFAULT_COLOR = "#ffffff";

export default function ScrollBackgroundTransition() {
  useEffect(() => {
    // Set initial state with CSS transition for smooth blending
    document.body.style.backgroundColor = DEFAULT_COLOR;
    document.body.style.transition = "background-color 0.8s ease";

    // Use IntersectionObserver to detect which section is most visible
    const observer = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (
            entry.isIntersecting &&
            (!best || entry.intersectionRatio > best.intersectionRatio)
          ) {
            best = entry;
          }
        }
        if (!best) return;

        const id = (best.target as HTMLElement).id;
        const color = SECTION_COLORS[id];
        if (color) {
          document.body.style.backgroundColor = color;
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
      }
    );

    Object.keys(SECTION_COLORS).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      document.body.style.transition = "";
      document.body.style.backgroundColor = "";
    };
  }, []);

  return null;
}
