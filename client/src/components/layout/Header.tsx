import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

interface NavItem {
  label: string;
  href: string;
  type: "scroll" | "route";
}

const navItems: NavItem[] = [
  { label: "Home", href: "home", type: "scroll" },
  { label: "About Us", href: "about", type: "scroll" },
  { label: "Products", href: "products", type: "scroll" },
  { label: "Infrastructure", href: "infrastructure", type: "scroll" },
  { label: "Clients", href: "clients", type: "scroll" },
  { label: "Gallery", href: "/gallery", type: "route" },
  { label: "Join Our Team", href: "/careers", type: "route" },
  { label: "Contact", href: "contact", type: "scroll" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [, navigate] = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleNavClick = (item: NavItem) => {
    setIsOpen(false);
    if (item.type === "route") {
      navigate(item.href);
    } else {
      // If we're not on the home page, go home first then scroll
      if (window.location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          const el = document.getElementById(item.href);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 300);
      } else {
        const el = document.getElementById(item.href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div ref={menuRef} className="fixed top-6 right-6 z-[100]">
      {/* Hamburger Button — always visible */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-xl border border-gray-200 flex items-center justify-center shadow-lg hover:bg-white transition-colors"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle navigation menu"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6 text-black" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="w-6 h-6 text-black" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[-1]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />

            {/* Menu Panel */}
            <motion.div
              className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white border-l border-gray-200 shadow-2xl z-[-1] flex flex-col justify-center overflow-y-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Logo */}
              <div className="absolute top-8 left-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-700 to-red-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">AP</span>
                  </div>
                  <div>
                    <p className="text-black font-bold text-lg leading-tight">APCPL</p>
                    <p className="text-gray-500 text-xs">Advance Power Controls</p>
                  </div>
                </div>
              </div>

              {/* Nav Links */}
              <nav className="px-8 sm:px-12 space-y-1">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.href}
                    onClick={() => handleNavClick(item)}
                    className="w-full text-left py-4 group flex items-center justify-between border-b border-gray-100 last:border-0"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="text-2xl sm:text-3xl font-light text-gray-700 group-hover:text-black group-hover:translate-x-2 transition-all duration-300">
                      {item.label}
                    </span>
                    <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-red-600 group-hover:translate-x-1 transition-all duration-300" />
                  </motion.button>
                ))}
              </nav>

              {/* Bottom info */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="border-t border-gray-200 pt-6 space-y-2">
                  <p className="text-gray-600 text-sm">info@apcpl.com</p>
                  <p className="text-gray-600 text-sm">0120-3114270/71</p>
                  <p className="text-gray-400 text-xs mt-3">A-191, Sector 63, Noida, UP 201301</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
