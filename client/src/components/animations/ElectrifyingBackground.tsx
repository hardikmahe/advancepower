import { useEffect, useRef } from "react";

export default function ElectrifyingBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Particles for energy effect
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
    }> = [];

    // Lightning nodes for electrifying effect
    const nodes: Array<{ x: number; y: number }> = [];
    const nodeCount = 8;

    // Initialize nodes
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
      });
    }

    // Draw lightning between nodes
    function drawLightning(
      fromX: number,
      fromY: number,
      toX: number,
      toY: number,
      roughness: number
    ) {
      const dx = toX - fromX;
      const dy = toY - fromY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const steps = Math.ceil(distance / 10);

      ctx!.strokeStyle = `rgba(0, 150, 255, ${0.3 + Math.random() * 0.4})`;
      ctx!.lineWidth = 2 + Math.random() * 2;
      ctx!.lineCap = "round";
      ctx!.lineJoin = "round";

      ctx!.beginPath();
      ctx!.moveTo(fromX, fromY);

      let x = fromX;
      let y = fromY;

      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const targetX = fromX + dx * t;
        const targetY = fromY + dy * t;

        const offsetX = (Math.random() - 0.5) * roughness;
        const offsetY = (Math.random() - 0.5) * roughness;

        x = targetX + offsetX;
        y = targetY + offsetY;

        ctx!.lineTo(x, y);
      }

      ctx!.lineTo(toX, toY);
      ctx!.stroke();
    }

    // Draw glow circles at nodes
    function drawNode(x: number, y: number, intensity: number) {
      const gradient = ctx!.createRadialGradient(x, y, 0, x, y, 40);
      gradient.addColorStop(0, `rgba(0, 150, 255, ${0.6 * intensity})`);
      gradient.addColorStop(0.5, `rgba(0, 150, 255, ${0.2 * intensity})`);
      gradient.addColorStop(1, `rgba(0, 150, 255, 0)`);

      ctx!.fillStyle = gradient;
      ctx!.fillRect(x - 40, y - 40, 80, 80);

      // Core glow
      ctx!.fillStyle = `rgba(100, 200, 255, ${0.8 * intensity})`;
      ctx!.beginPath();
      ctx!.arc(x, y, 4, 0, Math.PI * 2);
      ctx!.fill();
    }

    // Create particles
    function createParticles(x: number, y: number, count: number) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 1 + Math.random() * 2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          maxLife: 1,
          size: 1 + Math.random() * 2,
        });
      }
    }

    let time = 0;

    function animate() {
      if (!canvas || !ctx) return;
      // Clear canvas with fade effect
      ctx.fillStyle = "rgba(15, 58, 125, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      time += 0.016;

      // Update and draw nodes
      nodes.forEach((node, index) => {
        // Gentle movement
        node.x += Math.sin(time * 0.5 + index) * 0.5;
        node.y += Math.cos(time * 0.3 + index) * 0.5;

        // Keep nodes in bounds
        if (node.x < 0) node.x = canvas!.width;
        if (node.x > canvas!.width) node.x = 0;
        if (node.y < 0) node.y = canvas!.height;
        if (node.y > canvas!.height) node.y = 0;

        // Intensity based on time
        const intensity = 0.5 + 0.5 * Math.sin(time * 2 + index);
        drawNode(node.x, node.y, intensity);
      });

      // Draw lightning between nodes
      for (let i = 0; i < nodes.length; i++) {
        const nextIndex = (i + 1) % nodes.length;
        drawLightning(
          nodes[i].x,
          nodes[i].y,
          nodes[nextIndex].x,
          nodes[nextIndex].y,
          15
        );
      }

      // Create particles occasionally
      if (Math.random() < 0.3) {
        const randomNode = nodes[Math.floor(Math.random() * nodes.length)];
        createParticles(randomNode.x, randomNode.y, 3);
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.02;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx!.fillStyle = `rgba(0, 200, 255, ${0.6 * p.life})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx!.fill();
      }

      requestAnimationFrame(animate);
    }

    // Handle window resize
    function handleResize() {
      if (canvas) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
      }
    }

    window.addEventListener("resize", handleResize);
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: "linear-gradient(135deg, #0F3A7D 0%, #1a5a9f 100%)" }}
    />
  );
}
