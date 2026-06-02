import { useEffect, useRef, useState } from "react";
import { Users, Briefcase, Award, UserCheck } from "lucide-react";
import { TextReveal, FadeInStagger, SectionZoom } from "@/components/animations/ScrollAnimations";
import ParallaxStars from "@/components/animations/ParallaxStars";

interface StatItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  { icon: <Users className="w-8 h-8" />, value: 500, suffix: "+", label: "Happy Customers" },
  { icon: <Briefcase className="w-8 h-8" />, value: 1000, suffix: "+", label: "Total Projects" },
  { icon: <Award className="w-8 h-8" />, value: 50, suffix: "+", label: "Certified Engineers" },
  { icon: <UserCheck className="w-8 h-8" />, value: 200, suffix: "+", label: "Employees" },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-black text-red-600 tabular-nums">
      {count}{suffix}
    </div>
  );
}

export default function StatisticsSection() {
  return (
    <section id="statistics" className="py-20 relative overflow-hidden">
      {/* Parallax pixel stars */}
      <ParallaxStars className="z-0" />

      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="container relative z-10">
        <TextReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-3">
            Our <span className="text-red-600">Achievements</span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Numbers that reflect our commitment to excellence and client satisfaction
          </p>
        </TextReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <FadeInStagger key={index} index={index} staggerDelay={0.15} className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-50 rounded-2xl border border-red-200 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                {stat.icon}
              </div>
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="text-gray-600 mt-2 text-sm font-medium">{stat.label}</p>
            </FadeInStagger>
          ))}
        </div>
      </div>
    </section>
  );
}
