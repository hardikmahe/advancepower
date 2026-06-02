import { useEffect, useRef } from "react";

interface SwirlBackgroundProps {
  baseHue?: number;
  rangeHue?: number;
  backgroundColor?: string;
  particleCount?: number;
}

class SimplexNoise {
  private p: number[];

  constructor() {
    this.p = [
      151, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194, 233, 7, 225,
      140, 36, 103, 30, 69, 142, 8, 99, 37, 240, 21, 10, 23, 190, 6, 148,
      247, 120, 234, 75, 0, 26, 197, 62, 94, 252, 219, 203, 117, 35, 11, 32,
      57, 177, 33, 88, 237, 149, 56, 87, 174, 20, 125, 136, 171, 168, 68,
      175, 74, 165, 71, 134, 139, 48, 27, 166, 102, 143, 97, 109, 190, 40,
      59, 64, 70, 42, 200, 215, 23, 204, 34, 191, 145, 39, 63, 198, 97, 30,
      184, 56, 60, 255, 175, 204, 130, 72, 145, 109, 50, 164, 79, 220, 110,
      337, 42, 164, 8, 4, 0, 119, 68, 221, 136, 130, 201, 204, 226, 255, 232,
      21, 233, 22, 245, 234, 57, 55, 32, 20, 250, 51, 144, 67, 203, 66, 191,
      199, 122, 151, 81, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194,
      233, 7, 225, 140, 36, 103, 30, 69, 142, 8, 99, 37, 240, 21, 10, 23, 190,
      6, 148, 247, 120, 234, 75, 0, 26, 197, 62, 94, 252, 219, 203, 117, 35,
      11, 32, 57, 177, 33, 88, 237, 149, 56, 87, 174, 20, 125, 136, 171, 168,
      68, 175, 74, 165, 71, 134, 139, 48, 27, 166, 102, 143, 97, 109, 190, 40,
      59, 64, 70, 42, 200, 215, 23, 204, 34, 191, 145, 39, 63, 198, 97, 30,
      184, 56, 60, 255, 175, 204, 130, 72, 145, 109, 50, 164, 79, 220, 110,
      337, 42, 164, 8, 4, 0, 119, 68, 221, 136, 130, 201, 204, 226, 255, 232,
      21, 233, 22, 245, 234, 57, 55, 32, 20, 250, 51, 144, 67, 203, 66, 191,
      199, 122, 151, 81,
    ];
  }

  noise3D(x: number, y: number, z: number): number {
    const xi = Math.floor(x) & 255;
    const yi = Math.floor(y) & 255;
    const zi = Math.floor(z) & 255;

    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const zf = z - Math.floor(z);

    const u = this.fade(xf);
    const v = this.fade(yf);
    const w = this.fade(zf);

    const p = this.p;
    const aa = p[p[p[xi] + yi] + zi];
    const ab = p[p[p[xi] + ((yi + 1) & 255)] + zi];
    const ba = p[p[p[(xi + 1) & 255] + yi] + zi];
    const bb = p[p[p[(xi + 1) & 255] + ((yi + 1) & 255)] + zi];
    const aaa = p[p[p[xi] + yi] + ((zi + 1) & 255)];
    const aba = p[p[p[xi] + ((yi + 1) & 255)] + ((zi + 1) & 255)];
    const baa = p[p[p[(xi + 1) & 255] + yi] + ((zi + 1) & 255)];
    const bba = p[p[p[(xi + 1) & 255] + ((yi + 1) & 255)] + ((zi + 1) & 255)];

    let x1, x2;
    x1 = this.lerp(this.grad(aa, xf, yf, zf), this.grad(ba, xf - 1, yf, zf), u);
    x2 = this.lerp(this.grad(ab, xf, yf - 1, zf), this.grad(bb, xf - 1, yf - 1, zf), u);
    const y1 = this.lerp(x1, x2, v);

    x1 = this.lerp(this.grad(aaa, xf, yf, zf - 1), this.grad(baa, xf - 1, yf, zf - 1), u);
    x2 = this.lerp(this.grad(aba, xf, yf - 1, zf - 1), this.grad(bba, xf - 1, yf - 1, zf - 1), u);
    const y2 = this.lerp(x1, x2, v);

    return this.lerp(y1, y2, w);
  }

  private fade(t: number): number {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  private lerp(t: number, a: number, b: number): number {
    return a + t * (b - a);
  }

  private grad(hash: number, x: number, y: number, z: number): number {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    const v = h < 8 ? y : z;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  }
}

export default function SwirlBackground({
  baseHue = 200,
  rangeHue = 60,
  backgroundColor = "rgba(8, 25, 60, 0.99)",
  particleCount = 500,
}: SwirlBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const ctx = canvas.getContext("2d", { willReadFrequently: false });
      if (!ctx) return;

      // Set canvas size
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      const particlePropCount = 9;
      const particlePropsLength = particleCount * particlePropCount;
      const rangeY = 100;
      const baseTTL = 50;
      const rangeTTL = 150;
      const baseSpeed = 0.1;
      const rangeSpeed = 2;
      const baseRadius = 1;
      const rangeRadius = 4;
      const noiseSteps = 8;
      const xOff = 0.00125;
      const yOff = 0.00125;
      const zOff = 0.0005;

      const TAU = Math.PI * 2;
      const { cos, sin, random, abs } = Math;

      let tick = 0;
      const simplex = new SimplexNoise();
      const particleProps = new Float32Array(particlePropsLength);
      const center = [canvas.width / 2, canvas.height / 2];

      const rand = (n: number) => n * random();
      const randRange = (n: number) => n - rand(2 * n);
      const lerp = (n1: number, n2: number, speed: number) => (1 - speed) * n1 + speed * n2;
      const fadeInOut = (t: number, m: number) => {
        const hm = 0.5 * m;
        return abs((t + hm) % m - hm) / hm;
      };

      const initParticle = (i: number) => {
        const x = rand(canvas.width);
        const y = center[1] + randRange(rangeY);
        const vx = 0;
        const vy = 0;
        const life = 0;
        const ttl = baseTTL + rand(rangeTTL);
        const speed = baseSpeed + rand(rangeSpeed);
        const radius = baseRadius + rand(rangeRadius);
        const hue = baseHue + rand(rangeHue);

        particleProps.set([x, y, vx, vy, life, ttl, speed, radius, hue], i);
      };

      const checkBounds = (x: number, y: number): boolean => {
        return x > canvas.width || x < 0 || y > canvas.height || y < 0;
      };

      const drawParticle = (x: number, y: number, x2: number, y2: number, life: number, ttl: number, radius: number, hue: number) => {
        if (!ctx) return;
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineWidth = radius;
        ctx.strokeStyle = `hsla(${hue}, 100%, 60%, ${fadeInOut(life, ttl)})`;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.closePath();
        ctx.restore();
      };

      const updateParticle = (i: number) => {
        const i2 = 1 + i, i3 = 2 + i, i4 = 3 + i, i5 = 4 + i, i6 = 5 + i, i7 = 6 + i, i8 = 7 + i, i9 = 8 + i;

        let x = particleProps[i];
        let y = particleProps[i2];
        const n = simplex.noise3D(x * xOff, y * yOff, tick * zOff) * noiseSteps * TAU;
        let vx = lerp(particleProps[i3], cos(n), 0.5);
        let vy = lerp(particleProps[i4], sin(n), 0.5);
        const life = particleProps[i5];
        const ttl = particleProps[i6];
        const speed = particleProps[i7];
        const x2 = x + vx * speed;
        const y2 = y + vy * speed;
        const radius = particleProps[i8];
        const hue = particleProps[i9];

        drawParticle(x, y, x2, y2, life, ttl, radius, hue);

        particleProps[i] = x2;
        particleProps[i2] = y2;
        particleProps[i3] = vx;
        particleProps[i4] = vy;
        particleProps[i5] = life + 1;

        if (checkBounds(x, y) || life + 1 > ttl) {
          initParticle(i);
        }
      };

      // Initialize particles
      for (let i = 0; i < particlePropsLength; i += particlePropCount) {
        initParticle(i);
      }

      const draw = () => {
        if (!ctx || !canvas) return;

        tick++;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particlePropsLength; i += particlePropCount) {
          updateParticle(i);
        }

        animationRef.current = requestAnimationFrame(draw);
      };

      const handleResize = () => {
        if (canvas) {
          const newRect = canvas.getBoundingClientRect();
          canvas.width = newRect.width;
          canvas.height = newRect.height;
        }
      };

      window.addEventListener("resize", handleResize);
      draw();

      return () => {
        window.removeEventListener("resize", handleResize);
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    } catch (error) {
      console.error("SwirlBackground error:", error);
    }
  }, [baseHue, rangeHue, backgroundColor, particleCount]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: "linear-gradient(135deg, #0F3A7D 0%, #1a5a9f 100%)" }}
    />
  );
}
