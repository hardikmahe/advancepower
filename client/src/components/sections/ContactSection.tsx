import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MapView } from "@/components/Map";
import { TextReveal, HorizontalSlide, ZoomReveal, SectionZoom } from "@/components/animations/ScrollAnimations";
import ParallaxStars from "@/components/animations/ParallaxStars";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Parallax pixel stars */}
      <ParallaxStars className="z-0" />

      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-red-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-red-50/60 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <TextReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full border border-red-200 mb-6">
            <Mail className="w-4 h-4 text-red-600" />
            <span className="text-sm font-medium text-red-600">Contact Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Get In <span className="text-red-600">Touch</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question or need a custom power solution? Our engineering team is ready to help you design the perfect system.
          </p>
        </TextReveal>

        {/* Contact Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-6xl mx-auto mb-16">
          {/* Contact Details */}
          <HorizontalSlide direction="left" distance={40} className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-8 space-y-8 shadow-sm">
              <h3 className="text-xl font-bold text-black">Contact Information</h3>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">Head Office</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">A-191, Sector 63, Noida,<br />Uttar Pradesh 201301, India</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">Phone</h4>
                  <p className="text-gray-600 text-sm">0120-3114270 / 71</p>
                  <p className="text-gray-600 text-sm">+91-9810012345</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">Email</h4>
                  <p className="text-gray-600 text-sm">info@apcpl.com</p>
                  <p className="text-gray-600 text-sm">customercare@apcpl.com</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-1">Working Hours</h4>
                  <p className="text-gray-600 text-sm">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  <p className="text-gray-600 text-sm">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </HorizontalSlide>

          {/* Contact Form */}
          <HorizontalSlide direction="right" distance={40} delay={0.15} className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <h3 className="text-xl font-bold text-black mb-6">Send Us a Message</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all" placeholder="your@email.com" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all" placeholder="Inquiry about..." />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all resize-none" placeholder="Tell us about your requirements..." />
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-base">
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>
              </form>
            </div>
          </HorizontalSlide>
        </div>

        {/* Google Map */}
        <ZoomReveal delay={0.2} fromScale={0.93} className="rounded-2xl overflow-hidden border border-gray-200 shadow-xl">
          <div className="w-full" style={{ height: '400px' }}>
            <MapView
              initialCenter={{ lat: 28.6270, lng: 77.3760 }}
              initialZoom={15}
              onMapReady={(map) => {
                new google.maps.marker.AdvancedMarkerElement({
                  position: { lat: 28.6270, lng: 77.3760 },
                  map,
                  title: "Advance Power Controls Limited - A-191, Sector 63, Noida",
                });
              }}
            />
          </div>
        </ZoomReveal>
      </div>
    </section>
  );
}
