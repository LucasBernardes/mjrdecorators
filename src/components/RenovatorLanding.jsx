import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "/Gemini_Generated_Image_k772e7k772e7k772 Background Removed.png";
import contractorImg from "/erasebg-transformed (2).png";

const WA_LINK = `https://wa.me/447401457822?text=${encodeURIComponent("Hi! I found you through your website and I'd like to get a free quote.")}`;

export default function RenovatorLanding() {
  return (
    <div className="min-h-screen w-full text-white relative overflow-hidden bg-black">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486308510493-aa64833637b4')",
        }}
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-blue-950/80 to-black/60" />

      {/* Navbar */}
      <div className="relative z-20 flex justify-between items-center px-6 md:px-12 py-6">
        <div className="text-xl font-bold tracking-wide">
          MJR<span className="text-yellow-400">.</span>
        </div>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <span className="text-yellow-400">Home</span>
          <span>Services</span>
          <span>Contact</span>
        </div>

        <a
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          className="border border-yellow-400 text-yellow-400 px-4 py-2 rounded-lg text-sm hover:bg-yellow-400 hover:text-black transition"
        >
          Contact
        </a>
      </div>

      {/* Hero */}
      <div className="relative z-10 grid md:grid-cols-2 items-center min-h-[85vh] px-6 md:px-16">
        {/* Left - Person */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative flex justify-center md:justify-start"
        >
          {/* Renovated room background */}
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
            alt=""
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 object-cover opacity-10 rounded-2xl"
          />
          <img
            src={contractorImg}
            alt="Contractor"
            className="relative w-80 md:w-[520px] lg:w-[600px] object-contain"
            style={{ maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)" }}
          />
        </motion.div>

        {/* Right - Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-center md:text-left mt-10 md:mt-0"
        >
          <img src={logo} alt="MJR Logo" className="h-48 w-auto mx-auto md:mx-0" />
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            MJR Decorators<span className="text-yellow-400">.</span>
          </h1>

          <p className="mt-4 text-gray-300 max-w-lg">
            Premium home renovations with modern design, precision, and
            craftsmanship. Serving all London areas.
          </p>

          {/* Service Cards */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              "Kitchen Remodel",
              "Full Renovation",
              "Interior Design",
            ].map((item) => (
              <div
                key={item}
                className="border border-white/20 p-4 rounded-xl backdrop-blur-sm bg-white/5 text-sm"
              >
                {item}
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block px-6 py-3 bg-yellow-400 text-black rounded-xl font-semibold hover:opacity-90 transition"
          >
            Get a Free Quote
          </a>

          {/* Contact */}
          <div className="mt-8 flex flex-col md:flex-row gap-4 text-sm text-gray-300">
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-green-400 transition">
              <Phone size={16} /> WhatsApp: 07401 457822
            </a>
            <a href="mailto:mjrdecorators.uk@gmail.com" className="flex items-center gap-2 hover:text-yellow-400 transition">
              <Mail size={16} /> mjrdecorators.uk@gmail.com
            </a>
            <div className="flex items-center gap-2">
              <MapPin size={16} /> London, UK
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="relative z-10 px-6 md:px-16 pb-12">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-semibold">
            15+ Years Experience
          </h2>
          <p className="mt-3 text-gray-300 text-sm md:text-base">
            We deliver high-end renovations with attention to detail, modern
            aesthetics, and reliable timelines.
          </p>
        </div>
      </div>
    </div>
  );
}
