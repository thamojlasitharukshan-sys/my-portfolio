"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[calc(100vh-5rem)] flex items-center justify-center p-4 md:p-8 lg:p-12 overflow-hidden bg-black text-white">
      {/* Outer Glow Container matching your border gradient style */}
      <div className="relative w-full max-w-7xl rounded-3xl p-[1px] bg-gradient-to-b from-blue-600/50 via-blue-900/20 to-transparent shadow-2xl shadow-blue-950/40">
        {/* Main Card Inner Container */}
        <div className="relative w-full rounded-[23px] bg-black/90 border border-white/10 p-6 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between min-h-[550px] overflow-hidden">
          {/* Ambient Background Glow Effect */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10 w-full lg:w-1/2 flex flex-col justify-center space-y-3 text-left mb-8 lg:mb-0"
          >
            <span className="text-amber-400 font-semibold tracking-widest text-xs md:text-sm uppercase">
              I'm a
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none text-white font-sans uppercase">
              THAMOJ
            </h1>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-wider text-gray-300 font-sans uppercase">
              LASITHA RUKSHAN
            </h2>
          </motion.div>

          {/* Center Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="z-10 relative w-full lg:w-1/2 flex justify-center items-end self-end"
          >
            <div className="relative w-64 h-80 sm:w-80 sm:h-96 md:w-[380px] md:h-[450px] lg:w-[420px] lg:h-[500px]">
              <Image
                src="/hero-portrait.png" // Place your portrait PNG in the /public folder
                alt="Thamoj Lasitha Rukshan"
                fill
                priority
                className="object-cover object-bottom filter grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>

          {/* Right Info Column (Absolute on desktop bottom-right, relative on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="z-10 w-full lg:w-auto lg:absolute lg:bottom-12 lg:right-12 text-left lg:text-right text-gray-400 text-xs md:text-sm space-y-1 font-light max-w-xs mt-6 lg:mt-0"
          >
            <p className="font-medium text-gray-300">
              BSc (Hons) Cyber Security
            </p>
            <p>AT SLTC, UI design,</p>
            <p>Design Owner, Nixo Labs Digital Marketing</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
