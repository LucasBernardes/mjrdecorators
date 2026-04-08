import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "/Gemini_Generated_Image_k772e7k772e7k772 Background Removed.png";
import contractorImg from "/erasebg-transformed (2).png";
import Navbar from "./Navbar";

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full text-white relative overflow-hidden bg-black">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/85" />

      <Navbar />

      {/* Content */}
      <div className="relative z-10 px-6 md:px-16 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex flex-col items-center text-center mb-12">
            <img src={logo} alt="MJR Logo" className="h-32 w-auto" />
            <h1 className="text-4xl md:text-5xl font-bold mt-4">
              Who We Are<span className="text-yellow-400">.</span>
            </h1>
          </div>

          {/* Contractor Image */}
          <div className="flex justify-center mb-8">
            <img
              src={contractorImg}
              alt="MJR Contractor"
              className="w-64 md:w-80 object-contain"
              style={{ maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)" }}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* About Text */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8">
              <h2 className="text-2xl font-semibold text-yellow-400 mb-4">Our Story</h2>
              <p className="text-gray-300 leading-relaxed">
                MJR Decorators Ltd. is a professional decoration and renovation company
                based in London. With over 15 years of experience, we specialise in
                transforming homes with modern design, precision, and exceptional
                craftsmanship.
              </p>
              <p className="text-gray-300 leading-relaxed mt-4">
                From full home renovations to interior design and kitchen remodels,
                our team delivers high-quality results that exceed expectations.
                We take pride in every project and treat every home as if it were our own.
              </p>
            </div>

            {/* Services */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8">
              <h2 className="text-2xl font-semibold text-yellow-400 mb-4">Our Services</h2>
              <ul className="text-gray-300 space-y-3">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  Full Home Renovation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  Kitchen Remodel
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  Interior Design
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  Painting & Decorating
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  Bathroom Renovation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  Flooring & Tiling
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Section */}
          <div className="mt-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-semibold text-yellow-400 mb-6">Get In Touch</h2>
            <div className="flex flex-col md:flex-row justify-center gap-6 text-gray-300">
              <a href="tel:+447401457822" className="flex items-center gap-2 hover:text-yellow-400 transition justify-center">
                <Phone size={18} /> 07401 457822
              </a>
              <a href="mailto:mjrdecorators.uk@gmail.com" className="flex items-center gap-2 hover:text-yellow-400 transition justify-center">
                <Mail size={18} /> mjrdecorators.uk@gmail.com
              </a>
              <div className="flex items-center gap-2 justify-center">
                <MapPin size={18} /> London, UK
              </div>
            </div>
            <a
              href="mailto:mjrdecorators.uk@gmail.com?subject=Quote%20Request&body=Hi!%20I%20found%20you%20through%20your%20website%20and%20I'd%20like%20to%20get%20a%20free%20quote."
              className="mt-6 inline-block px-6 py-3 bg-yellow-400 text-black rounded-xl font-semibold hover:opacity-90 transition"
            >
              Request Your Quote Now
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
