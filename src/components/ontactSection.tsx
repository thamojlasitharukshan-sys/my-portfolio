"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form Submit logic මෙතැනට එකතු කරන්න
    console.log("Form Submitted:", formData);
  };

  return (
    <section className="relative w-full py-16 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#050508] text-white overflow-hidden flex justify-center items-center">
      {/* Background Main Card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="relative w-full max-w-6xl rounded-3xl border border-blue-500/20 bg-gradient-to-br from-[#0a1128]/80 via-[#070b19]/90 to-[#03050c] p-6 sm:p-10 md:p-12 lg:p-16 shadow-2xl backdrop-blur-xl overflow-hidden"
      >
        {/* Subtle Blue Glow in the background */}
        <div
          className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/15 blur-[120px] rounded-full pointer-events-none"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          {/* Left Column: Form Section */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <motion.div variants={itemVariants} className="space-y-3">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                Contact Us
              </h2>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-lg">
                Feel free to Reach out to us anytime. we will get back to you as
                soon as we can!
              </p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name Input */}
              <motion.div variants={itemVariants} className="relative">
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-gray-700/80 py-3 text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors duration-300"
                />
              </motion.div>

              {/* Email Input */}
              <motion.div variants={itemVariants} className="relative">
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-gray-700/80 py-3 text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors duration-300"
                />
              </motion.div>

              {/* Message Input */}
              <motion.div variants={itemVariants} className="relative">
                <textarea
                  rows={3}
                  required
                  placeholder="Message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-gray-700/80 py-3 text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors duration-300 resize-none"
                />
              </motion.div>

              {/* Send Button */}
              <motion.div variants={itemVariants} className="pt-2">
                <button
                  type="submit"
                  className="px-8 py-2.5 rounded-full border border-blue-500/40 bg-blue-950/30 hover:bg-blue-600/20 text-gray-300 hover:text-white text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 hover:border-blue-400 focus:outline-none"
                >
                  Send
                </button>
              </motion.div>
            </form>
          </div>

          {/* Right Column: Photo Card Section */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] h-[380px] sm:h-[420px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black">
              <Image
                src="/1234567890.png" // public/contact-photo.jpg එකට Photo එක දාන්න
                alt="Thamoj Lasitha Rukshan"
                fill
                className="object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
