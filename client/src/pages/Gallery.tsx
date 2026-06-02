import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const galleryItems = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=70",
    caption: "LT Panel Assembly",
    category: "Manufacturing",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=70",
    caption: "Electrical Testing Lab",
    category: "Testing",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=70",
    caption: "Busduct Installation",
    category: "Installation",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=70",
    caption: "Control Panel Wiring",
    category: "Wiring",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70",
    caption: "HT Panel Fabrication",
    category: "Fabrication",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&q=70",
    caption: "Power Distribution Unit",
    category: "Manufacturing",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1624953587687-daf255b6b80a?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1624953587687-daf255b6b80a?w=400&q=70",
    caption: "Rising Mains System",
    category: "Installation",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=70",
    caption: "Quality Inspection",
    category: "Testing",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=70",
    caption: "Switchgear Assembly",
    category: "Manufacturing",
  },
];

const categories = ["All", "Manufacturing", "Testing", "Installation", "Fabrication", "Wiring"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((g) => g.category === activeCategory);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : 0));
  const next = () =>
    setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : 0));

  return (
    <div className="min-h-screen bg-white text-black">
      <Header />

      {/* Hero Banner */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-50/60 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Home</span>
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-red-600 mb-4">
              Our Work
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-black">
              Project{" "}
              <span className="text-red-600">Gallery</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              A visual showcase of our manufacturing excellence, precision engineering, and
              successful installations across industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <motion.div
            className="flex flex-wrap gap-2 mb-12"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-black border border-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square border border-gray-200 shadow-sm"
                  onClick={() => openLightbox(idx)}
                >
                  <img
                    src={item.thumb}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                    <p className="text-white font-semibold text-sm">{item.caption}</p>
                    <span className="text-red-300 text-xs">{item.category}</span>
                  </div>
                  <div className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-4 h-4 text-black" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox — stays dark for image viewing */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="max-w-5xl max-h-[85vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].caption}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 rounded-b-lg">
                <p className="text-white font-semibold">{filtered[lightboxIndex].caption}</p>
                <span className="text-red-400 text-sm">{filtered[lightboxIndex].category}</span>
              </div>
            </motion.div>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
