import React from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600",
    alt: "Modern living room renovation",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600",
    alt: "Luxury home interior",
  },
  {
    src: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=600",
    alt: "Kitchen remodel",
  },
  {
    src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600",
    alt: "Bathroom renovation",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600",
    alt: "Bedroom decoration",
  },
  {
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600",
    alt: "Modern kitchen design",
  },
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
    alt: "Living room painting",
  },
  {
    src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600",
    alt: "Hallway renovation",
  },
  {
    src: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=600",
    alt: "Dining room design",
  },
];

export default function GalleryPage() {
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="overflow-hidden rounded-2xl border border-white/10"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>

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
