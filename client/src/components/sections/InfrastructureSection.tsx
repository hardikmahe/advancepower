import { motion } from "framer-motion";
import { Ruler, Hammer, Paintbrush, Cog, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import { TextReveal, HorizontalSlide, ZoomReveal, SectionZoom } from "@/components/animations/ScrollAnimations";
import ParallaxStars from "@/components/animations/ParallaxStars";

const capabilities = [
  {
    step: "01",
    icon: <Ruler className="w-7 h-7" />,
    title: "Designing",
    description: "Advanced CAD and engineering design using cutting-edge software for optimal panel configuration, load calculations, and thermal analysis. Our design team ensures every solution meets exact specifications.",
    highlights: ["AutoCAD & SolidWorks", "Thermal Analysis", "Load Calculations"],
  },
  {
    step: "02",
    icon: <Hammer className="w-7 h-7" />,
    title: "Fabrication",
    description: "Precision CNC manufacturing with state-of-the-art equipment including laser cutting, bending, and punching machines. Every component is fabricated to exact tolerances for perfect assembly.",
    highlights: ["CNC Machines", "Laser Cutting", "Precision Bending"],
  },
  {
    step: "03",
    icon: <Paintbrush className="w-7 h-7" />,
    title: "Painting",
    description: "High-quality powder coating and painting in our dedicated facility. 9 Process, Seven-tank pre-treatment process ensures superior adhesion, corrosion resistance, and a flawless finish that lasts decades.",
    highlights: ["Powder Coating", "7-Tank Pre-treatment", "Corrosion Resistance"],
  },
  {
    step: "04",
    icon: <Cog className="w-7 h-7" />,
    title: "Assembly",
    description: "Expert assembly by certified technicians following strict quality protocols. Each panel is assembled with precision, ensuring proper fitment, alignment, and mechanical integrity throughout.",
    highlights: ["Certified Technicians", "Quality Protocols", "Precision Fitment"],
  },
  {
    step: "05",
    icon: <Zap className="w-7 h-7" />,
    title: "Wiring & Busbar",
    description: "Professional electrical wiring and busbar installation by experienced engineers. Copper and aluminum busbars are sized, bent, and connected to handle specified current ratings safely.",
    highlights: ["Copper Busbars", "Professional Wiring", "Current Rating Compliance"],
  },
  {
    step: "06",
    icon: <ShieldCheck className="w-7 h-7" />,
    title: "Quality Testing",
    description: "Comprehensive testing and certification at every stage. Routine and type tests include insulation resistance, dielectric strength, temperature rise, and short-circuit withstand capability.",
    highlights: ["Type Testing", "Dielectric Strength", "Short-circuit Tests"],
  },
];

export default function InfrastructureSection() {
  return (
    <section id="infrastructure" className="relative overflow-hidden">
      {/* Parallax pixel stars background */}
      <div className="absolute inset-0 z-0 bg-white" />
      <ParallaxStars className="z-[1]" />

      <div className="container relative z-10 py-24">
        {/* Section Header */}
        <TextReveal className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full border border-red-200 mb-6">
            <Cog className="w-4 h-4 text-red-600" />
            <span className="text-sm font-medium text-red-600">Manufacturing Excellence</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6">
            Our <span className="text-red-600">Infrastructure</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            State-of-the-art manufacturing facility in Noida with comprehensive capabilities spanning the entire production lifecycle — from concept to commissioning.
          </p>
        </TextReveal>

        {/* Process Flow - Alternating Layout */}
        <div className="max-w-6xl mx-auto space-y-8">
          {capabilities.map((item, index) => (
            <HorizontalSlide
              key={index}
              direction={index % 2 === 0 ? "left" : "right"}
              distance={60}
              delay={index * 0.08}
              className={`flex flex-col md:flex-row items-stretch gap-6 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Step Number + Icon */}
              <div className="flex-shrink-0 w-full md:w-48 flex md:flex-col items-center justify-center gap-4">
                <div className="relative">
                  <div className="text-7xl md:text-8xl font-black text-gray-200 select-none leading-none">
                    {item.step}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-red-50 backdrop-blur-sm rounded-2xl border border-red-200 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                  </div>
                </div>
                {/* Connector line */}
                {index < capabilities.length - 1 && (
                  <div className="hidden md:block w-px h-8 bg-gradient-to-b from-red-300 to-transparent" />
                )}
              </div>

              {/* Content Card */}
              <div className="flex-1 group">
                <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-gray-200 p-8 hover:border-red-300 hover:bg-white transition-all duration-500 h-full shadow-sm">
                  <div className="flex flex-col h-full">
                    <h3 className="text-2xl font-bold text-black mb-3 group-hover:text-red-600 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed mb-6 flex-1">
                      {item.description}
                    </p>
                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((highlight, hIndex) => (
                        <span
                          key={hIndex}
                          className="px-3 py-1 bg-red-50 text-red-600 text-xs font-medium rounded-full border border-red-200"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </HorizontalSlide>
          ))}
        </div>

        {/* Bottom CTA */}
        <ZoomReveal delay={0.2} fromScale={0.9} className="text-center mt-16">
          <p className="text-gray-700 mb-6 text-lg">
            Want to see our facility in action? Schedule a visit to our manufacturing plant.
          </p>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-all duration-300 group"
          >
            Schedule a Visit
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </ZoomReveal>
      </div>
    </section>
  );
}
