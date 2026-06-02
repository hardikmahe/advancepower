import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Lightbulb, Factory, Pill, Droplet, Server, Building2, DollarSign, Users, Radio, Cpu, ChevronLeft, ChevronRight } from "lucide-react";
import SwirlBackground from "@/components/animations/SwirlBackground";
import { TextReveal, SectionZoom } from "@/components/animations/ScrollAnimations";

const sectors = [
  { icon: <Zap className="w-10 h-10" />, name: "Energy", color: "from-yellow-400 to-orange-500", description: "Power generation, transmission & distribution systems for India's growing energy infrastructure." },
  { icon: <Factory className="w-10 h-10" />, name: "Materials", color: "from-gray-400 to-gray-600", description: "Mining, processing & heavy industry operations requiring robust power control solutions." },
  { icon: <Lightbulb className="w-10 h-10" />, name: "Industrials", color: "from-blue-400 to-blue-600", description: "Manufacturing & production facilities with complex electrical distribution needs." },
  { icon: <Pill className="w-10 h-10" />, name: "Healthcare", color: "from-red-400 to-pink-600", description: "Hospitals & medical facilities demanding uninterrupted, clean power supply." },
  { icon: <Droplet className="w-10 h-10" />, name: "Utilities", color: "from-cyan-400 to-blue-500", description: "Water treatment, waste management & municipal utility infrastructure." },
  { icon: <Server className="w-10 h-10" />, name: "IT", color: "from-purple-400 to-purple-600", description: "Data centres & telecom installations requiring precision power management." },
  { icon: <Building2 className="w-10 h-10" />, name: "Real Estate", color: "from-amber-400 to-amber-600", description: "Commercial & residential complexes with integrated electrical systems." },
  { icon: <DollarSign className="w-10 h-10" />, name: "Financial", color: "from-green-400 to-green-600", description: "Banking & financial institutions needing reliable, redundant power systems." },
  { icon: <Users className="w-10 h-10" />, name: "Consumers", color: "from-pink-400 to-rose-600", description: "Consumer goods manufacturing with high-volume production power needs." },
  { icon: <Radio className="w-10 h-10" />, name: "Communication", color: "from-indigo-400 to-indigo-600", description: "Telecom towers, broadcasting & communication infrastructure." },
  { icon: <Cpu className="w-10 h-10" />, name: "Automobile", color: "from-slate-400 to-slate-600", description: "Automotive manufacturing plants with precision assembly line power." },
];

export default function KeySectorsSection() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % sectors.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + sectors.length) % sectors.length);
  }, []);

  // Auto-advance every 3 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  const sector = sectors[current];

  return (
    <SectionZoom>
      <section
        id="sectors"
        className="py-24 relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Swirl animated background */}
        <div className="absolute inset-0 z-0">
          <SwirlBackground
            baseHue={0}
            rangeHue={30}
            backgroundColor="rgba(255, 250, 250, 0.99)"
            particleCount={400}
          />
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section header */}
          <TextReveal className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-2 bg-red-50 rounded-full border border-red-200">
              <span className="text-red-600 font-semibold text-sm tracking-wider">INDUSTRY EXPERTISE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Key Sectors We Serve
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Delivering innovative power control solutions across 11 major industry sectors
            </p>
          </TextReveal>

          {/* Carousel — single active card */}
          <div className="relative flex flex-col items-center">
            {/* Main card */}
            <div className="w-full max-w-lg min-h-[280px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -20 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-white backdrop-blur-md border border-gray-200 rounded-2xl p-10 text-center shadow-lg"
                >
                  {/* Icon */}
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${sector.color} flex items-center justify-center mx-auto mb-6 text-white shadow-lg`}
                  >
                    {sector.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-black mb-3">{sector.name}</h3>
                  <p className="text-gray-600 leading-relaxed">{sector.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-6 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-black" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {sectors.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === current
                        ? "w-8 bg-red-600"
                        : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-black" />
              </button>
            </div>

            {/* Counter */}
            <p className="mt-4 text-gray-400 text-sm font-mono">
              {String(current + 1).padStart(2, "0")} / {String(sectors.length).padStart(2, "0")}
            </p>
          </div>
        </div>

        {/* Decorative glows */}
        <div className="absolute top-32 right-20 w-80 h-80 bg-red-100/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-32 left-20 w-96 h-96 bg-red-50/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </section>
    </SectionZoom>
  );
}
