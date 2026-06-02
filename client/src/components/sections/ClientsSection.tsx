import { TextReveal, FadeInStagger, SectionZoom, ZoomReveal } from "@/components/animations/ScrollAnimations";
import ParallaxStars from "@/components/animations/ParallaxStars";

const clients = [
  { name: "DLF", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/TtJkmfCCRsPlqyjd.png" },
  { name: "NTPC", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/CqzrubBfiEZOEEHs.jpg" },
  { name: "SAIL", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/tlEtMbhDSRwDJJBi.png" },
  { name: "Indian Railways", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/khRNjMvxCEiubpiO.png" },
  { name: "HAL", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/SpGPfflUmrchTRPZ.png" },
  { name: "DRDO", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/HFXHuLcTxFCSnpAr.png" },
  { name: "BEL", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/wzcaFGhduGHEpdic.png" },
  { name: "AAI", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/JGNIyIbvNOuGsyEp.jpg" },
  { name: "MES", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/pdugEiuDMWjQKWmB.jpg" },
  { name: "IFFCO", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/CxFrneekrdvEiTkj.jpg" },
  { name: "GAIL", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/pmYPpWammJsgYoXM.png" },
  { name: "BSNL", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/PUrLvgMCCyZRIZXn.png" },
  { name: "Indian Air Force", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/DMLfValBGanNHLHh.png" },
  { name: "Indian Navy", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/cHrFueoFyaEjihGL.png" },
  { name: "IOCL", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/pYwbKeNnkvUennMP.png" },
  { name: "HPCL", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663079626166/FBqbqgqaBDnPqfbN.png" },
];

export default function ClientsSection() {
  return (
    <SectionZoom>
      <section id="clients" className="py-24 relative overflow-hidden">
        {/* Parallax pixel stars */}
        <ParallaxStars className="z-0" />

        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #000 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <TextReveal className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 text-sm font-semibold rounded-full mb-4 tracking-wider uppercase border border-red-200">
              Trusted Partners
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Our Valued <span className="text-red-600">Clients</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Trusted by Fortune 500 companies and leading organizations across India
            </p>
          </TextReveal>

          {/* Client Logo Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5">
            {clients.map((client, index) => (
              <FadeInStagger key={index} index={index} staggerDelay={0.06}>
                <div className="group relative bg-white backdrop-blur-sm rounded-xl border border-gray-200 p-6 hover:border-red-300 transition-all duration-300 hover:shadow-xl hover:shadow-red-100/50 flex flex-col items-center justify-center gap-3 min-h-[140px] hover:-translate-y-1.5">
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Accent line on top */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-500 rounded-full" />

                  {/* Logo */}
                  <div className="relative z-10 w-full h-16 flex items-center justify-center">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-h-14 max-w-[120px] object-contain opacity-60 group-hover:opacity-100 transition-all duration-500"
                    />
                  </div>

                  {/* Name */}
                  <p className="relative z-10 text-sm font-semibold text-gray-500 group-hover:text-red-600 transition-colors duration-300 text-center">
                    {client.name}
                  </p>
                </div>
              </FadeInStagger>
            ))}
          </div>

          {/* Bottom trust indicator */}
          <ZoomReveal delay={0.3} fromScale={0.95} className="mt-16 text-center">
            <p className="text-gray-500 text-sm">
              And many more leading organizations across <span className="text-red-600 font-semibold">11 industry sectors</span>
            </p>
          </ZoomReveal>
        </div>
      </section>
    </SectionZoom>
  );
}
