import { useEffect, useRef } from "react";

interface VantaDotsBackgroundProps {
  color?: number;
  backgroundColor?: number;
  size?: number;
  spacing?: number;
  scale?: number;
  scaleMobile?: number;
}

declare global {
  interface Window {
    VANTA?: {
      DOTS?: (config: Record<string, unknown>) => { destroy?: () => void };
    };
    THREE?: unknown;
  }
}

export default function VantaDotsBackground({
  color = 0xdc2626,
  backgroundColor = 0x0f0f0f,
  size = 3.0,
  spacing = 25.0,
  scale = 1.0,
  scaleMobile = 1.0,
}: VantaDotsBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const vantaEffectRef = useRef<{ destroy?: () => void } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Check if VANTA and THREE are loaded
    const checkLibraries = setInterval(() => {
      if (window.VANTA?.DOTS && window.THREE) {
        clearInterval(checkLibraries);

        try {
          // Destroy previous effect if it exists
          if (vantaEffectRef.current?.destroy) {
            vantaEffectRef.current.destroy();
          }

          // Create new Vanta effect
          vantaEffectRef.current = window.VANTA.DOTS({
            el: containerRef.current,
            mouseControls: false,
            touchControls: false,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: scale,
            scaleMobile: scaleMobile,
            color: color || 0xdc2626,
            backgroundColor: backgroundColor || 0x0f0f0f,
            size: size,
            spacing: spacing * 1.3,
            showLines: false,
          });
        } catch (error) {
          console.error("Vanta Dots initialization error:", error);
        }
      }
    }, 100);

    // Timeout after 5 seconds if libraries don't load
    const timeout = setTimeout(() => {
      clearInterval(checkLibraries);
    }, 5000);

    return () => {
      clearInterval(checkLibraries);
      clearTimeout(timeout);
      if (vantaEffectRef.current?.destroy) {
        vantaEffectRef.current.destroy();
      }
    };
  }, [color, backgroundColor, size, spacing, scale, scaleMobile]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full"
      style={{
        background: `linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)`,
      }}
    />
  );
}
