"use client";

import { motion, Variants } from "framer-motion";

// Service items matching your design image
const services = [
  {
    category: "DESIGN",
    link: "/design",
    title: "GRAPHIC DESIGN",
    icon: (
      <svg
        className="w-6 h-6 text-zinc-900"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
        />
      </svg>
    ),
  },
  {
    category: "PHOTOS",
    title: "PHOTOGRAPHY",
    icon: (
      <svg
        className="w-6 h-6 text-zinc-900"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    category: "UI/UX",
    title: "UI/UX DESIGN",
    icon: (
      <span className="font-extrabold text-zinc-900 text-xs sm:text-sm tracking-tight leading-none">
        UI/UX
      </span>
    ),
  },
];

// Framer Motion Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.15,
      ease: "easeOut" as const,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function ServicesBanner() {
  return (
    <section className="relative w-full bg-[#050507] py-8 sm:py-10 px-6 sm:px-12 border-y border-white/5 overflow-hidden">
      {/* Radial Blue Glow Effect (Right Side) */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[150px] sm:h-[200px] bg-blue-600/30 blur-[90px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-center relative z-10"
      >
        {services.map((service, index) => (
          <a href={service.link}>
          <motion.div
            key={index}
            variants={itemVariants}
            className="flex items-center gap-4 group cursor-pointer p-2 rounded-xl transition-all duration-300 hover:bg-white/[0.02]"
          >
            {/* Gold / Tan Rounded Icon Container */}
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#e5cb91] flex items-center justify-center flex-shrink-0 shadow-lg shadow-amber-900/10 transition-transform duration-300 group-hover:scale-105">
              {service.icon}
            </div>

            {/* Label & Title */}
            <div className="flex flex-col">
              <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-zinc-400 uppercase">
                {service.category}
              </span>
              <h3 className="text-sm sm:text-base font-black tracking-wider text-white group-hover:text-blue-400 transition-colors duration-300">
                {service.title}
              </h3>
            </div>
          </motion.div></a>
        ))}
      </motion.div>
    </section>
  );
}
