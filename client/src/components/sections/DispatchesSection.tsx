import { Calendar, MapPin, Building2 } from "lucide-react";
import { TextReveal, HorizontalSlide, SectionZoom } from "@/components/animations/ScrollAnimations";
import ParallaxStars from "@/components/animations/ParallaxStars";

const dispatches = [
  { date: "January 2026", client: "DLF Limited", project: "Commercial Complex Power Distribution", location: "Gurugram", description: "High-capacity busduct system" },
  { date: "December 2025", client: "NTPC Limited", project: "Power Generation Facility", location: "Ramagundam", description: "Medium voltage panel installation" },
  { date: "November 2025", client: "Indian Railways", project: "Railway Electrification", location: "Delhi-Agra", description: "Custom rising mains" },
  { date: "October 2025", client: "SAIL Steel Plant", project: "Industrial Power Control", location: "Rourkela", description: "Low & medium voltage panels" },
];

export default function DispatchesSection() {
  return (
    <SectionZoom>
      <section id="dispatches" className="py-24 relative overflow-hidden">
        {/* Parallax pixel stars */}
        <ParallaxStars className="z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TextReveal className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4">Latest Dispatches</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Recent deliveries to our valued clients</p>
          </TextReveal>

          <div className="space-y-6 max-w-3xl mx-auto">
            {dispatches.map((d, i) => (
              <HorizontalSlide
                key={i}
                direction={i % 2 === 0 ? "left" : "right"}
                distance={50}
                delay={i * 0.1}
              >
                <div className="group relative bg-white rounded-xl border border-gray-200 p-8 hover:border-red-300 transition-all duration-300 hover:shadow-lg hover:shadow-red-100/50 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-r from-red-50 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-5 h-5 text-red-600" />
                      <span className="font-semibold text-black">{d.date}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-black mb-2">{d.project}</h3>
                    <p className="text-gray-600 mb-4">{d.description}</p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-red-600" />
                        <span className="text-sm text-gray-500">{d.client}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-red-600" />
                        <span className="text-sm text-gray-500">{d.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </HorizontalSlide>
            ))}
          </div>
        </div>
      </section>
    </SectionZoom>
  );
}
