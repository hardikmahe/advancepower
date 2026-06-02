import { ArrowRight, Zap, Gauge, Waves, Grid3x3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal, FadeInStagger, ZoomReveal, SectionZoom } from "@/components/animations/ScrollAnimations";
import ParallaxStars from "@/components/animations/ParallaxStars";

interface Service {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
}

const services: Service[] = [
  {
    id: "low-voltage",
    icon: <Zap className="w-8 h-8" />,
    title: "Low Voltage Panels",
    description: "Electrical switchgear for reliable power distribution up to 1000V",
    details: [
      "Custom-built configurations",
      "Advanced safety features",
      "International standards compliance",
      "Timely delivery",
    ],
  },
  {
    id: "medium-voltage",
    icon: <Gauge className="w-8 h-8" />,
    title: "Medium Voltage Panel",
    description: "Medium Voltage panels up to 36kV for industrial power distribution",
    details: [
      "Up to 36kV capacity",
      "Schneider Electric partnership",
      "Type tested per IEC 61439",
      "International standards",
    ],
  },
  {
    id: "rising-mains",
    icon: <Waves className="w-8 h-8" />,
    title: "Rising Mains",
    description: "Electrical distribution systems for vertical power transmission in multi-story buildings",
    details: [
      "Vertical distribution",
      "Space-efficient design",
      "High-rise compatible",
      "Safety certified",
    ],
  },
  {
    id: "busduct",
    icon: <Waves className="w-8 h-8" />,
    title: "Busduct",
    description: "Electrical distribution systems for horizontal and vertical power transmission",
    details: [
      "Aluminum & copper options",
      "Compact/Sandwich",
      "Modular design",
      "Space-efficient",
      "Easy installation",
    ],
  },
  {
    id: "cable-tray",
    icon: <Grid3x3 className="w-8 h-8" />,
    title: "Cable Trays",
    description: "Perforated and ladder-type cable trays for organized cable routing",
    details: [
      "Perforated & Ladder types",
      "Durable construction",
      "Painted, Pre & Post Gulvanize",
      "Easy maintenance",
      "Multiple sizes available",
    ],
  },
  {
    id: "accessories",
    icon: <Zap className="w-8 h-8" />,
    title: "Electrical Accessories",
    description: "Junction boxes, feeder pillars, and LPBS for complete power solutions",
    details: [
      "Junction boxes",
      "Feeder pillars",
      "LPBS systems",
      "Custom designs",
    ],
  },
];

export default function ServicesSection() {
  return (
    <SectionZoom>
      <section id="products" className="py-24 relative overflow-hidden">
        {/* Parallax pixel stars */}
        <ParallaxStars className="z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <TextReveal className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full border border-red-200 mb-4">
              <Zap className="w-4 h-4 text-red-600" />
              <span className="text-sm font-medium text-red-600">Premium Solutions</span>
            </div>
            <h2 className="text-4xl font-bold text-black mb-4">Our Products</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Customized electrical power control solutions designed and manufactured to the highest international standards
            </p>
          </TextReveal>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ZoomReveal key={service.id} delay={index * 0.1} fromScale={0.88}>
                <div className="group relative bg-white rounded-xl border border-gray-200 p-8 hover:border-red-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-2 h-full">
                  {/* Glow Effect on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="w-16 h-16 bg-red-50 rounded-lg flex items-center justify-center text-red-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-black mb-3">{service.title}</h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-4">{service.description}</p>

                    {/* Details */}
                    <ul className="space-y-2 mb-6">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-red-600 rounded-full flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <button
                      onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                      className="text-red-500 hover:text-red-400 font-medium text-sm flex items-center gap-2 group/btn transition-colors"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  {/* Bottom Border Accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </ZoomReveal>
            ))}
          </div>

          {/* CTA Section */}
          <ZoomReveal delay={0.3} fromScale={0.92}>
            <div className="mt-16 text-center">
              <p className="text-gray-600 mb-6">
                Need a custom solution? Our engineering team is ready to help you design the perfect power control system.
              </p>
              <Button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg flex items-center gap-2 mx-auto group"
              >
                Request Custom Solution
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </ZoomReveal>
        </div>
      </section>
    </SectionZoom>
  );
}
