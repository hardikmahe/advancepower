import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { TextReveal, ZoomReveal, FadeInStagger } from "@/components/animations/ScrollAnimations";

// Gallery items — industrial/manufacturing imagery using Unsplash
const galleryItems = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=70",
    caption: "LT Panel Assembly",
    category: "Manufacturing",
    span: "row-span-2",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=70",
    caption: "Electrical Testing Lab",
    category: "Testing",
    span: "",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=70",
    caption: "Busduct Installation",
    category: "Installation",
    span: "",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=70",
    caption: "Control Panel Wiring",
    category: "Wiring",
    span: "col-span-2",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70",
    caption: "HT Panel Fabrication",
    category: "Fabrication",
    span: "",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&q=70",
    caption: "Power Distribution Unit",
    category: "Manufacturing",
    span: "row-span-2",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1624953587687-daf255b6b80a?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1624953587687-daf255b6b80a?w=400&q=70",
    caption: "Rising Mains System",
    category: "Installation",
    span: "",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=70",
    caption: "Quality Inspection",
    category: "Testing",
    span: "",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=70",
    caption: "Switchgear Assembly",
    category: "Manufacturing",
    span: "col-span-2",
  },
];

const categories = ["All", "Manufacturing", "Testing", "Installation", "Fabrication", "Wiring"];

export default function GallerySection() {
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
    <section id="gallery" className="py-24 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <TextReveal>
            <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-accent mb-4">
              Our Work
            </span>
          </TextReveal>
          <TextReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Project{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-red-400">
                Gallery
              </span>
            </h2>
          </TextReveal>
          <TextReveal delay={0.2}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A visual showcase of our manufacturing excellence, precision engineering, and
              successful installations across industries.
            </p>
          </TextReveal>
        </div>

        {/* Category Filter */}
        <ZoomReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-accent text-white shadow-lg shadow-accent/30"
                    : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground border border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ZoomReveal>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[200px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <FadeInStagger key={item.id} index={idx} staggerDelay={0.06}>
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className={`relative group cursor-pointer overflow-hidden rounded-xl ${item.span}`}
                  onClick={() => openLightbox(idx)}
                >
                  <img
                    src={item.thumb}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                    <p className="text-white font-semibold text-sm">{item.caption}</p>
                    <span className="text-accent text-xs">{item.category}</span>
                  </div>
                  {/* Zoom icon */}
                  <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                </motion.div>
              </FadeInStagger>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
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
                <span className="text-accent text-sm">{filtered[lightboxIndex].category}</span>
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
