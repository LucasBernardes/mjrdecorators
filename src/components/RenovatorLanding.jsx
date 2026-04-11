import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "../components/Logo-Colorido.png";
import Navbar from "./Navbar";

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

      <Navbar />

      {/* Hero - Centered Layout */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          <img src={logo} alt="MJR Logo" className="h-100 w-auto" />

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-4">
            MJR Decorators<span className="text-yellow-400"> Ltd.</span>
          </h1>

          <p className="mt-4 text-gray-300 max-w-lg text-lg">
            Premium home renovations with modern design, precision, and
            craftsmanship. Serving all London areas.
          </p>

          <p className="mt-2 text-yellow-400 max-w-lg text-base italic">
            The more you know the more you trust
          </p>

          {/* 2 Main Buttons */}
          <div className="mt-10 flex flex-col gap-4 w-full max-w-md">
            <Link
              to="/about"
              className="px-6 py-4 border border-yellow-400 text-yellow-400 rounded-xl font-semibold text-lg hover:bg-yellow-400 hover:text-black transition text-center"
            >
              Who We Are
            </Link>

            <Link
              to="/gallery"
              className="px-6 py-4 border border-yellow-400 text-yellow-400 rounded-xl font-semibold text-lg hover:bg-yellow-400 hover:text-black transition text-center"
            >
              Our Work
            </Link>

            <a
              href="mailto:mjrdecorators.uk@gmail.com?subject=Quote%20Request&body=Hi!%20I%20found%20you%20through%20your%20website%20and%20I'd%20like%20to%20get%20a%20free%20quote."
              className="px-6 py-4 bg-yellow-400 text-black rounded-xl font-semibold text-lg hover:opacity-90 transition text-center"
            >
              Request Your Quote Now
            </a>
          </div>

          {/* Contact Info */}
          <div className="mt-10 flex flex-col md:flex-row gap-4 text-sm text-gray-300">
            <a href="https://wa.me/447401457822?text=Hi!%20I%20found%20you%20through%20your%20website%20and%20I'd%20like%20to%20get%20a%20free%20quote." target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-yellow-400 transition">
              <Phone size={16} /> 07401 457822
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
      <div className="relative mt-24 z-10 px-6 md:px-16 pb-12">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-semibold">
            20 Years of Experience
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
