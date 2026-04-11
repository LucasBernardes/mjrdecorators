import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";

// Vite scans src/assets/gallery at build time — add images there and they appear automatically
const imageModules = import.meta.glob("../assets/gallery/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
});

const GALLERY_IMAGES = Object.entries(imageModules).map(([path, url]) => ({
  src: url,
  alt: path.split("/").pop().replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
}));

export default function GalleryPage() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen w-full text-white bg-black">
      <Navbar />

      {/* Header */}
      <div className="text-center px-6 pb-8">
        <h1 className="text-4xl md:text-5xl font-bold">
          Our Work<span className="text-yellow-400">.</span>
        </h1>
        <p className="mt-3 text-gray-400 max-w-lg mx-auto">
          A selection of our recent renovation and decoration projects across London.
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="px-6 md:px-16 pb-16">
        {GALLERY_IMAGES.length === 0 ? (
          <p className="text-center text-gray-500 mt-16">
            No images yet — drop your photos into <code className="text-yellow-400">src/assets/gallery/</code>
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GALLERY_IMAGES.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="overflow-hidden rounded-2xl border border-white/10 cursor-pointer"
                onClick={() => setSelected(image)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selected.src}
              alt={selected.alt}
              className="max-h-[90vh] max-w-full rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-white text-3xl leading-none hover:text-yellow-400 transition"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <div className="px-6 pb-16 text-center">
        <a
          href="mailto:mjrdecorators.uk@gmail.com?subject=Quote%20Request&body=Hi!%20I%20found%20you%20through%20your%20website%20and%20I'd%20like%20to%20get%20a%20free%20quote."
          className="inline-block px-6 py-3 bg-yellow-400 text-black rounded-xl font-semibold hover:opacity-90 transition"
        >
          Request Your Quote Now
        </a>
      </div>
    </div>
  );
}
