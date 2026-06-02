import { motion } from "framer-motion";
import { Award, Target, Zap, Users, TrendingUp, CheckCircle, ArrowRight, Quote } from "lucide-react";
import { TextReveal, HorizontalSlide, FadeInStagger, ZoomReveal, SectionZoom } from "@/components/animations/ScrollAnimations";
import ParallaxStars from "@/components/animations/ParallaxStars";

const values = [
  {
    icon: <Users className="w-6 h-6" />,
    title: "Customer Centric Approach",
    description: "Seeking to understand you first, before everything else",
    color: "from-red-500/20 to-red-600/5",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Initiative",
    description: "Taking the first step on our own",
    color: "from-orange-500/20 to-orange-600/5",
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Commitment",
    description: "Earning your trust by keeping our promise",
    color: "from-amber-500/20 to-amber-600/5",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Continuous Improvement",
    description: "Adding value in everything for meeting challenges",
    color: "from-rose-500/20 to-rose-600/5",
  },
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: "After Sales Service",
    description: "Supporting you beyond the sale with dedicated care",
    color: "from-green-500/20 to-green-600/5",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Team Work",
    description: "Collaborating together to achieve excellence",
    color: "from-blue-500/20 to-blue-600/5",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Customer Satisfaction",
    description: "Delivering solutions that exceed expectations",
    color: "from-purple-500/20 to-purple-600/5",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Innovation & Excellence",
    description: "Pioneering advanced solutions with world-class quality",
    color: "from-cyan-500/20 to-cyan-600/5",
  },
];

const whyChooseUs = [
  { title: "Attention to Details", desc: "Meticulous project management" },
  { title: "Creativity & Innovation", desc: "Diverse expertise in design" },
  { title: "Expert Team", desc: "Specialists with corporate experience" },
  { title: "Competitive Pricing", desc: "Fair prices with no hidden costs" },
];

const directors = [
  {
    name: "Mr. D.C. Gupta",
    title: "Managing Director",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/DoIxNQvVoKVanlBF.JPG",
    experience: "45 years in Electrical & Mechanical Engineering",
    quote: "Quality is our responsibility",
    education: "Diploma in Electrical Engineering from Allahabad Technical University",
  },
  {
    name: "Mr. Vinod Maheshwari",
    title: "Managing Director",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/bPVJKYQgcbPTaiZp.JPG",
    experience: "35 years in Electrical & Mechanical Engineering",
    quote: "Advance is one Family",
    education: "Bachelor's in Commerce from Kanpur University",
  },
  {
    name: "Mr. P.C. Pathak",
    title: "Managing Director",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/bPVJKYQgcbPTaiZp.JPG",
    experience: "39 years in Electrical Engineering",
    quote: "Delighting customers through quality, trust, and excellence",
    education: "Bachelor's in Electrical Engineering from Politechnic Nainital",
  },
  {
    name: "Mr. Apoorv Maheshwari",
    title: "Executive Head",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/bPVJKYQgcbPTaiZp.JPG",
    experience: "8 years in District Court of Law & 4 years in Electrical Engineering",
    quote: "Engineered for quality, Built for performance",
    education: "Bachelor's in Law & Commerce from Sharda University",
  },
];

const milestones = [
  { year: "1996", event: "Establishment of Advance Electrical Works under partnership for manufacturing L.T. Panels & Busduct" },
  { year: "1997", event: "Company got registered in the name Advance Power Controls Pvt. Ltd." },
  { year: "2002", event: "Company had established state of art manufacturing facility at a prime location of Noida & transformed the complete business to Pvt. Ltd." },
  { year: "2008", event: "Company changed its constitution from Private Limited to Limited" },
  { year: "2021", event: "Advance Power Controls Limited completed its glorious 25 years in the manufacturing industry" },
  { year: "2023", event: "Our L.T. Panel has been successfully Type Tested as per IEC 61439 standards under the brand name ADVANCE ULTRA at CPRI, Bhophal" },
  { year: "2023", event: "Company also started manufacturing of HT panel upto 33 kV as a Channeled Partner of Schneider Electric" },
  { year: "2025", event: "Company also started manufacturing of cable trays (Perforated & Ladder Type)" },
];



export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden -mt-16">
      {/* Parallax pixel stars */}
      <ParallaxStars className="z-0" />

      {/* Top gradient fade-in — blends seamlessly from Hero */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent z-[1] pointer-events-none" />

      {/* ===== PART 1: Company Story with Split Layout ===== */}
      <div className="pt-32 pb-24 relative">
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <TextReveal className="text-center mb-20">
            <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 text-sm font-semibold rounded-full mb-4 tracking-wider uppercase">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              About <span className="text-red-600">Advance Power Controls</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              29 years of excellence in electrical power control solutions
            </p>
          </TextReveal>

          {/* Story + Why Choose Us - Asymmetric Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
            {/* Left: Story */}
            <HorizontalSlide direction="left" distance={50} className="lg:col-span-7">
              <div className="relative">
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-red-600 via-red-400 to-transparent rounded-full" />
                <div className="pl-8">
                  <h3 className="text-3xl font-bold text-black mb-6">Our Story</h3>
                  <p className="text-gray-600 mb-5 leading-relaxed text-base">
                    Advance Power Controls Limited was incorporated in 1996 for manufacturing custom-built H.T./L.T. Panels and Busduct. Over 29 years, we have achieved consistent 15-20% annual growth — three times the industry average.
                  </p>
                  <p className="text-gray-600 mb-5 leading-relaxed text-base">
                    Our success stems from unwavering commitment to world-class quality and exceptional customer service. We have earned the trust of Fortune 500 companies and leading industries worldwide.
                  </p>
                  <p className="text-gray-600 leading-relaxed text-base">
                    Our state-of-the-art manufacturing facility in Noida is equipped with the latest technology and adheres to international quality standards, ensuring every product meets the highest benchmarks of reliability and performance.
                  </p>
                </div>
              </div>

              {/* Milestone Timeline */}
              <div className="mt-12 grid grid-cols-2 gap-4">
                {milestones.map((m, i) => (
                  <FadeInStagger key={i} index={i} staggerDelay={0.1} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-red-300 transition-all duration-300 group shadow-sm">
                    <span className="text-2xl font-bold text-red-600 group-hover:scale-110 inline-block transition-transform duration-300">{m.year}</span>
                    <p className="text-sm text-gray-600 mt-1 leading-snug">{m.event}</p>
                  </FadeInStagger>
                ))}
              </div>
            </HorizontalSlide>

            {/* Right: Why Choose Us */}
            <HorizontalSlide direction="right" distance={50} className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-8 text-black h-full relative overflow-hidden border border-gray-200 shadow-lg">
                {/* Decorative accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-red-50/50 rounded-full blur-2xl" />

                <div className="relative z-10">
                  <h4 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <Target className="w-6 h-6 text-red-600" />
                    Why Choose Us?
                  </h4>
                  <div className="space-y-6">
                    {whyChooseUs.map((item, i) => (
                      <FadeInStagger key={i} index={i} staggerDelay={0.1} className="flex gap-4 group">
                        <div className="flex-shrink-0 mt-1">
                          <CheckCircle className="w-5 h-5 text-red-600 group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div>
                          <p className="font-semibold text-black group-hover:text-red-600 transition-colors duration-300">{item.title}</p>
                          <p className="text-sm text-gray-500 mt-0.5">{item.desc}</p>
                        </div>
                      </FadeInStagger>
                    ))}
                  </div>

                  {/* Stats mini */}
                  <div className="mt-10 pt-8 border-t border-gray-200 grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-red-600">29+</p>
                      <p className="text-xs text-gray-500 mt-1">Years</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-red-600">500+</p>
                      <p className="text-xs text-gray-500 mt-1">Clients</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-red-600">1000+</p>
                      <p className="text-xs text-gray-500 mt-1">Projects</p>
                    </div>
                  </div>
                </div>
              </div>
            </HorizontalSlide>
          </div>
        </div>
      </div>

      {/* ===== PART 2: Core Values - Full Width Band ===== */}
      <div className="py-20 bg-gray-50/50 relative overflow-hidden">
        {/* Animated accent lines */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <TextReveal className="text-3xl md:text-4xl font-bold text-black mb-12 text-center">
            Our Core <span className="text-red-600">Values</span>
          </TextReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <FadeInStagger
                key={index}
                index={index}
                staggerDelay={0.1}
                className="relative bg-white rounded-xl p-6 border border-gray-200 hover:border-red-300 transition-all duration-500 group hover:-translate-y-2 hover:scale-[1.02] shadow-sm"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center text-red-600 mb-4 group-hover:bg-red-100 transition-colors duration-300">
                    {value.icon}
                  </div>
                  <h4 className="font-bold text-black mb-2 text-lg">{value.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              </FadeInStagger>
            ))}
          </div>
        </div>
      </div>

      {/* ===== PART 3: Leadership - Director Profiles ===== */}
      <div className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <TextReveal className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 text-sm font-semibold rounded-full mb-4 tracking-wider uppercase">
              Leadership
            </span>
            <h3 className="text-3xl md:text-4xl font-bold text-black">
              Meet Our <span className="text-red-600">Directors</span>
            </h3>
          </TextReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {directors.map((director, index) => (
              <ZoomReveal key={index} delay={index * 0.15} fromScale={0.9} className="group relative bg-white rounded-2xl border border-gray-200 hover:border-red-300 transition-all duration-500 overflow-hidden hover:shadow-xl hover:-translate-y-1.5">
                {/* Top accent bar */}
                <div className="h-1 bg-gradient-to-r from-red-600 via-red-500 to-red-300" />

                <div className="p-8">
                  {/* Photo + Info */}
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-24 h-28 rounded-xl overflow-hidden border-2 border-red-200 flex-shrink-0 shadow-lg group-hover:border-red-400 transition-colors duration-300">
                      <img
                        src={director.image}
                        alt={director.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="pt-1">
                      <h4 className="text-xl font-bold text-black group-hover:text-red-600 transition-colors duration-300">
                        {director.name}
                      </h4>
                      <p className="text-red-600 font-semibold text-sm mt-1">{director.title}</p>
                      <p className="text-xs text-gray-500 mt-2">{director.experience}</p>
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="relative bg-gray-50 rounded-lg p-4 mb-5">
                    <Quote className="w-5 h-5 text-red-200 absolute top-3 left-3" />
                    <p className="italic text-gray-700 pl-7 text-sm leading-relaxed">
                      "{director.quote}"
                    </p>
                  </div>

                  {/* Education */}
                  <div className="flex items-start gap-2 text-sm">
                    <Award className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-600">
                      <span className="font-semibold text-black">Education:</span> {director.education}
                    </p>
                  </div>
                </div>
              </ZoomReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
