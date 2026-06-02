import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import KeySectorsSection from "@/components/sections/KeySectorsSection";
import AboutSection from "@/components/sections/AboutSection";
import InfrastructureSection from "@/components/sections/InfrastructureSection";
import DispatchesSection from "@/components/sections/DispatchesSection";
import ClientsSection from "@/components/sections/ClientsSection";
import StatisticsSection from "@/components/sections/StatisticsSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import ContactSection from "@/components/sections/ContactSection";
import ScrollBackgroundTransition from "@/components/animations/ScrollBackgroundTransition";
import ParallaxDivider from "@/components/animations/ParallaxDivider";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col text-black overflow-x-hidden">
      <ScrollBackgroundTransition />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ParallaxDivider variant="wave" height={100} />
        <AboutSection />
        <ParallaxDivider variant="gradient" height={100} />
        <ServicesSection />
        <ParallaxDivider variant="geometric" height={90} />
        <KeySectorsSection />
        <ParallaxDivider variant="wave" height={100} flip />
        <InfrastructureSection />
        <ParallaxDivider variant="gradient" height={100} />
        <DispatchesSection />
        <ParallaxDivider variant="geometric" height={90} flip />
        <ClientsSection />
        <ParallaxDivider variant="wave" height={100} />
        <StatisticsSection />
        <ParallaxDivider variant="gradient" height={90} />
        <CertificationsSection />
        <ParallaxDivider variant="geometric" height={100} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
