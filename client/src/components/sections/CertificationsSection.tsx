import { ShieldCheck, Award, Leaf, HardHat, CheckCircle } from "lucide-react";
import { TextReveal, ZoomReveal, FadeInStagger, SectionZoom } from "@/components/animations/ScrollAnimations";
import ParallaxStars from "@/components/animations/ParallaxStars";

const certifications = [
  {
    icon: <Award className="w-10 h-10" />,
    title: "ISO 9001:2015",
    subtitle: "Quality Management System",
    description: "Certified for maintaining the highest standards of quality management across all manufacturing processes, ensuring consistent product quality and customer satisfaction.",
    color: "from-blue-500 to-blue-700",
    features: ["Process Control", "Continuous Improvement", "Customer Focus"],
  },
  {
    icon: <Leaf className="w-10 h-10" />,
    title: "ISO 14001:2015",
    subtitle: "Environmental Management System",
    description: "Committed to environmental responsibility with certified practices that minimize waste, reduce emissions, and promote sustainable manufacturing throughout our operations.",
    color: "from-green-500 to-green-700",
    features: ["Waste Reduction", "Emission Control", "Sustainable Practices"],
  },
  {
    icon: <HardHat className="w-10 h-10" />,
    title: "ISO 45001:2018",
    subtitle: "Occupational Health & Safety",
    description: "Ensuring the highest standards of workplace safety and employee health through systematic hazard identification, risk assessment, and proactive safety management.",
    color: "from-amber-500 to-amber-700",
    features: ["Hazard Prevention", "Safety Training", "Risk Assessment"],
  },
  {
    icon: <Award className="w-10 h-10" />,
    title: "UL Certification",
    subtitle: "Product Safety",
    description: "Certified by Underwriters Laboratories for meeting U.S. and Canadian safety standards. All electrical and fire safety tested with recognized mark of trust.",
    color: "from-purple-500 to-purple-700",
    features: ["Electrical Safety", "Fire Safety", "Reliable Compliance"],
  },
  {
    icon: <Award className="w-10 h-10" />,
    title: "CE Certification",
    subtitle: "European Conformity",
    description: "Indicates compliance with EU safety, health, and environmental regulations. Ensures free circulation in the EU market with full product reliability and safety.",
    color: "from-indigo-500 to-indigo-700",
    features: ["EU Compliance", "Market Readiness", "Safety Standards"],
  },
  {
    icon: <Award className="w-10 h-10" />,
    title: "Type Tested IEC 61439-/1 & /2",
    subtitle: "L.T. Switchboard Testing",
    description: "Comprehensive type testing for low-voltage switchboards and controlgear assemblies as per international standard IEC 61439, ensuring reliability and performance.",
    color: "from-cyan-500 to-cyan-700",
    features: ["Performance Verified", "International Standard", "Quality Assured"],
  },
  {
    icon: <Award className="w-10 h-10" />,
    title: "Type Tested IEC 60439-/1 & /2",
    subtitle: "L.T. Switchboard Certification",
    description: "Comprehensive type testing for low-voltage switchboards and controlgear assemblies as per IEC 60439 standards, ensuring operational safety, durability, and dependable performance.",
    color: "from-cyan-500 to-cyan-700",
    features: ["Performance Verified", "International Standard", "Quality Assured"],
  },
  {
    icon: <Award className="w-10 h-10" />,
    title: "Type Tested IEC 61439-/1 & /2",
    subtitle: "L.T. Switchboard Testing",
    description: "Comprehensive type testing for low-voltage switchboards and controlgear assemblies as per international standard IEC 61439, ensuring reliability and performance.",
    color: "from-cyan-500 to-cyan-700",
    features: ["Performance Verified", "International Standard", "Quality Assured"],
  },
];

const additionalCerts = [
  "UL Certification - Product Safety",
  "CE Certification - European Conformity",
  "Type Tested IEC 61439 - L.T. Switchboard",
  "CPRI Type Tested",
  "BIS Certified",
  "ERDA Approved",
];

export default function CertificationsSection() {
  return (
    <SectionZoom>
      <section id="certifications" className="py-24 relative overflow-hidden">
        {/* Parallax pixel stars */}
        <ParallaxStars className="z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <TextReveal className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full border border-red-200 mb-6">
              <ShieldCheck className="w-4 h-4 text-red-600" />
              <span className="text-sm font-medium text-red-600">Quality Assurance</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Certifications & <span className="text-red-600">Compliance</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Internationally certified quality, environmental, and safety management systems ensuring world-class standards in every product we deliver.
            </p>
          </TextReveal>

          {/* ISO Certifications */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {certifications.map((cert, index) => (
              <ZoomReveal key={index} delay={index * 0.15} fromScale={0.88}>
                <div className="group bg-white rounded-2xl border border-gray-200 p-8 h-full hover:border-red-300 hover:shadow-xl hover:shadow-red-100/50 transition-all duration-500 relative overflow-hidden hover:-translate-y-2">
                  {/* Gradient accent top */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color} opacity-60 group-hover:opacity-100 transition-opacity`} />

                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${cert.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {cert.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-black mb-1">{cert.title}</h3>
                  <p className="text-red-600 text-sm font-semibold mb-4">{cert.subtitle}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{cert.description}</p>

                  {/* Features */}
                  <div className="space-y-2">
                    {cert.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ZoomReveal>
            ))}
          </div>

          {/* Additional Certifications */}
          <ZoomReveal delay={0.3} fromScale={0.92} className="max-w-4xl mx-auto">
            <div className="bg-gray-50 backdrop-blur-sm rounded-2xl border border-gray-200 p-8 text-center">
              <h3 className="text-lg font-bold text-black mb-6">Additional Certifications & Approvals</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {additionalCerts.map((cert, index) => (
                  <FadeInStagger key={index} index={index} staggerDelay={0.08}>
                    <span className="px-4 py-2 bg-red-50 border border-red-200 rounded-full text-sm font-medium text-gray-700 hover:bg-red-100 hover:border-red-300 transition-all duration-300 cursor-default">
                      {cert}
                    </span>
                  </FadeInStagger>
                ))}
              </div>
            </div>
          </ZoomReveal>
        </div>
      </section>
    </SectionZoom>
  );
}
