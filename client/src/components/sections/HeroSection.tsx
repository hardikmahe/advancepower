import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import VantaDotsBackground from "@/components/animations/VantaDotsBackground";


const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Vanta Dots Background — light theme with red dots on white */}
      <div className="absolute inset-0 z-0">
        <VantaDotsBackground
          color={0xdc2626}
          backgroundColor={0xffffff}
          size={2.5}
          spacing={28.0}
          scale={1.0}
          scaleMobile={1.0}
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content — staggered entrance */}
          <motion.div
            className="space-y-8 bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-200 shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full border border-red-200"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            >
              <Zap className="w-4 h-4 text-red-600" />
              <span className="text-sm font-medium text-red-700">Innovation In Power, Energy & Distribution</span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-black mb-4">
                Advance Power Controls
                <span className="block text-red-600">Limited</span>
              </h1>
              <p className="text-lg text-gray-700 max-w-xl font-medium leading-relaxed">
                Working under the brand name "ADVANCE (PTTA)" & "ADVANCE ULTRA (TTA)", we have been delivering world-class electrical power solutions for over 29 years. We design, manufacture, and supply customized M.V. Panels, L.V. Control Panels, Busducts(Air Insulated Compact/Sandwich), Rising Mains(Air Insulated Compact/Sandwich), Cable Trays, and more to Fortune 500 companies and leading industries worldwide. Our integrated manufacturing plant in Sector-63, Noida operates with world-class facilities to achieve international standards.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
            >
              <Button
                onClick={() => scrollTo("contact")}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg flex items-center gap-2 group font-semibold"
              >
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollTo("about")}
                className="border-black text-black hover:bg-black hover:text-white px-8 py-3 rounded-lg font-semibold"
              >
                Learn More
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              {[
                { value: "29+", label: "Years Experience" },
                { value: "500+", label: "Happy Clients" },
                { value: "1000+", label: "Projects" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.08, ease: EASE }}
                >
                  <p className="text-2xl font-bold text-red-600">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            className="relative h-96 lg:h-full flex items-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            <svg className="w-full h-full max-w-md" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="powerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#dc2626" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <g className="animate-power-flow" filter="url(#glow)">
                <path d="M 50 200 Q 150 100 250 200 T 350 200" stroke="url(#powerGradient)" strokeWidth="3" fill="none" strokeLinecap="round" />
              </g>
              <g className="opacity-50">
                <line x1="100" y1="100" x2="100" y2="300" stroke="#dc2626" strokeWidth="2" opacity="0.3" />
                <line x1="200" y1="80" x2="200" y2="320" stroke="#dc2626" strokeWidth="2" opacity="0.3" />
                <line x1="300" y1="100" x2="300" y2="300" stroke="#dc2626" strokeWidth="2" opacity="0.3" />
              </g>
              <g className="animate-energy-glow">
                <circle cx="100" cy="200" r="8" fill="#dc2626" />
                <circle cx="200" cy="200" r="8" fill="#dc2626" />
                <circle cx="300" cy="200" r="8" fill="#dc2626" />
              </g>
              <g className="opacity-20">
                <line x1="50" y1="150" x2="350" y2="150" stroke="#dc2626" strokeWidth="1" />
                <line x1="50" y1="250" x2="350" y2="250" stroke="#dc2626" strokeWidth="1" />
              </g>
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade — dissolves Hero into the next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f8f9fa] to-transparent z-[5] pointer-events-none" />

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer z-10"
        onClick={() => scrollTo("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <p className="text-sm text-gray-700 font-medium">Scroll to explore</p>
          <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
