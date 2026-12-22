import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const galleryItems = [
  {
    id: 1,
    src: "/assets/11KV%20HT%20PANEL.JPG",
    thumb: "/assets/11KV%20HT%20PANEL.JPG",
    caption: "11 kV HT Panel",
    category: "Panels",
  },
  {
    id: 2,
    src: "/assets/33KV%20RMU.JPG",
    thumb: "/assets/33KV%20RMU.JPG",
    caption: "33 kV RMU",
    category: "Panels",
  },
  {
    id: 3,
    src: "/assets/COMMON%20SERVICE%20PANEL.JPG",
    thumb: "/assets/COMMON%20SERVICE%20PANEL.JPG",
    caption: "Common Service Panel",
    category: "Panels",
  },
  {
    id: 4,
    src: "/assets/DISTRIBUTION%20PANEL.JPG",
    thumb: "/assets/DISTRIBUTION%20PANEL.JPG",
    caption: "Distribution Panel",
    category: "Panels",
  },
  {
    id: 5,
    src: "/assets/DSC_0016.JPG",
    thumb: "/assets/DSC_0016.JPG",
    caption: "Project Site 01",
    category: "Projects",
  },
  {
    id: 6,
    src: "/assets/DSC_0035.JPG",
    thumb: "/assets/DSC_0035.JPG",
    caption: "Project Site 02",
    category: "Projects",
  },
  {
    id: 7,
    src: "/assets/DSC_0037.JPG",
    thumb: "/assets/DSC_0037.JPG",
    caption: "Project Site 03",
    category: "Projects",
  },
  {
    id: 8,
    src: "/assets/DSC_0042.JPG",
    thumb: "/assets/DSC_0042.JPG",
    caption: "Project Site 04",
    category: "Projects",
  },
  {
    id: 9,
    src: "/assets/DSC_0047.JPG",
    thumb: "/assets/DSC_0047.JPG",
    caption: "Project Site 05",
    category: "Projects",
  },
  {
    id: 10,
    src: "/assets/DSC_0453.JPG",
    thumb: "/assets/DSC_0453.JPG",
    caption: "Project Site 06",
    category: "Projects",
  },
  {
    id: 11,
    src: "/assets/DSC_0459.JPG",
    thumb: "/assets/DSC_0459.JPG",
    caption: "Project Site 07",
    category: "Projects",
  },
  {
    id: 12,
    src: "/assets/DSC_0463.JPG",
    thumb: "/assets/DSC_0463.JPG",
    caption: "Project Site 08",
    category: "Projects",
  },
  {
    id: 13,
    src: "/assets/DSC_0473.JPG",
    thumb: "/assets/DSC_0473.JPG",
    caption: "Project Site 09",
    category: "Projects",
  },
  {
    id: 14,
    src: "/assets/DSC_0542.JPG",
    thumb: "/assets/DSC_0542.JPG",
    caption: "Project Site 10",
    category: "Projects",
  },
  {
    id: 15,
    src: "/assets/DSC_0553.JPG",
    thumb: "/assets/DSC_0553.JPG",
    caption: "Project Site 11",
    category: "Projects",
  },
  {
    id: 16,
    src: "/assets/DSC_0561.JPG",
    thumb: "/assets/DSC_0561.JPG",
    caption: "Project Site 12",
    category: "Projects",
  },
  {
    id: 17,
    src: "/assets/DSC_0570.JPG",
    thumb: "/assets/DSC_0570.JPG",
    caption: "Project Site 13",
    category: "Projects",
  },
  {
    id: 18,
    src: "/assets/DSC_1074.JPG",
    thumb: "/assets/DSC_1074.JPG",
    caption: "Project Site 14",
    category: "Projects",
  },
  {
    id: 19,
    src: "/assets/DSC_1078.JPG",
    thumb: "/assets/DSC_1078.JPG",
    caption: "Project Site 15",
    category: "Projects",
  },
  {
    id: 20,
    src: "/assets/DSC_1083.JPG",
    thumb: "/assets/DSC_1083.JPG",
    caption: "Project Site 16",
    category: "Projects",
  },
  {
    id: 21,
    src: "/assets/DSC_1086.JPG",
    thumb: "/assets/DSC_1086.JPG",
    caption: "Project Site 17",
    category: "Projects",
  },
  {
    id: 22,
    src: "/assets/DSC_1092.JPG",
    thumb: "/assets/DSC_1092.JPG",
    caption: "Project Site 18",
    category: "Projects",
  },
  {
    id: 23,
    src: "/assets/DSC_1094.JPG",
    thumb: "/assets/DSC_1094.JPG",
    caption: "Project Site 19",
    category: "Projects",
  },
  {
    id: 24,
    src: "/assets/DSC_1100.JPG",
    thumb: "/assets/DSC_1100.JPG",
    caption: "Project Site 20",
    category: "Projects",
  },
  {
    id: 25,
    src: "/assets/DSC_1106.JPG",
    thumb: "/assets/DSC_1106.JPG",
    caption: "Project Site 21",
    category: "Projects",
  },
  {
    id: 26,
    src: "/assets/DSC_1108.JPG",
    thumb: "/assets/DSC_1108.JPG",
    caption: "Project Site 22",
    category: "Projects",
  },
  {
    id: 27,
    src: "/assets/DSC_1111.JPG",
    thumb: "/assets/DSC_1111.JPG",
    caption: "Project Site 23",
    category: "Projects",
  },
  {
    id: 28,
    src: "/assets/DSC_1119.JPG",
    thumb: "/assets/DSC_1119.JPG",
    caption: "Project Site 24",
    category: "Projects",
  },
  {
    id: 29,
    src: "/assets/DSC_1135.JPG",
    thumb: "/assets/DSC_1135.JPG",
    caption: "Project Site 25",
    category: "Projects",
  },
  {
    id: 30,
    src: "/assets/DSC_1178.JPG",
    thumb: "/assets/DSC_1178.JPG",
    caption: "Project Site 26",
    category: "Projects",
  },
  {
    id: 31,
    src: "/assets/DSC_2126.JPG",
    thumb: "/assets/DSC_2126.JPG",
    caption: "Project Site 27",
    category: "Projects",
  },
  {
    id: 32,
    src: "/assets/box%20panel.jpg",
    thumb: "/assets/box%20panel.jpg",
    caption: "Box Panel",
    category: "Panels",
  }
];

const categories = ["All", "Panels", "Projects"];

const optimizeImage = (src: string, width: number, height?: number) => {
  const params = new URLSearchParams({
    url: src,
    w: String(width),
    fm: "webp",
    q: height ? "72" : "84",
  });

  if (height) {
    params.set("h", String(height));
    params.set("fit", "cover");
  }

  return `/.netlify/images?${params.toString()}`;
};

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
                    src={optimizeImage(item.thumb, 640, 640)}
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
                src={optimizeImage(filtered[lightboxIndex].src, 1800)}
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
