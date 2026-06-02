import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter } from "lucide-react";

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    window.scrollTo({ top: el.offsetTop - offset, behavior: "smooth" });
  }
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 text-gray-700 border-t border-gray-200">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <span className="text-red-600 font-bold">AP</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-black">APCPL</h3>
                <p className="text-xs text-gray-500">Power Controls</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-5 leading-relaxed">
              Leading manufacturer of electrical power control solutions since 1996. Trusted by Fortune 500 companies and government organizations across India.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-red-100 hover:text-red-600 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-red-100 hover:text-red-600 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-red-100 hover:text-red-600 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-black mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", id: "home" },
                { label: "About Us", id: "about" },
                { label: "Products", id: "products" },
                { label: "Infrastructure", id: "infrastructure" },
                { label: "Clients", id: "clients" },
                { label: "Contact", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button onClick={() => scrollTo(link.id)} className="text-gray-600 hover:text-red-600 transition-colors">
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a href="/gallery" className="text-gray-600 hover:text-red-600 transition-colors">Gallery</a>
              </li>
              <li>
                <a href="/careers" className="text-gray-600 hover:text-red-600 transition-colors">Careers</a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-black mb-5">Products</h4>
            <ul className="space-y-3 text-sm">
              {["Low Voltage Panels", "Medium Voltage Panels", "Rising Mains", "Busduct", "Cable Trays"].map((product) => (
                <li key={product}>
                  <button onClick={() => scrollTo("products")} className="text-gray-600 hover:text-red-600 transition-colors">
                    {product}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-black mb-5">Contact Us</h4>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" />
                <p className="text-gray-600">A-191, Sector 63, Noida, Uttar Pradesh 201301, India</p>
              </div>
              <div className="flex gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-red-600" />
                <div>
                  <a href="mailto:info@apcpl.com" className="text-gray-600 hover:text-red-600 transition-colors block">info@apcpl.com</a>
                  <a href="mailto:customercare@apcpl.com" className="text-gray-600 hover:text-red-600 transition-colors block">customercare@apcpl.com</a>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-red-600" />
                <a href="tel:01203114270" className="text-gray-600 hover:text-red-600 transition-colors">0120-3114270/71</a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>&copy; {currentYear} Advance Power Controls Limited. All rights reserved.</p>
            <p className="text-red-600 font-medium">We Think Of Your Safety</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
