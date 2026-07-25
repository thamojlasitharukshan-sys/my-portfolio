"use client";

import { motion, Variants } from "framer-motion";

export default function BuildingIdeas() {
  const line1 = "Building Ideas.";
  const line2 = "Growing Skills.";

  // Parent container animation settings
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  // Letter/Word animation settings
  const childVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.2, 0.65, 0.3, 0.9] as const, // <-- 'as const' එකතු කිරීමෙන් TypeScript error එක විසඳේ
      },
    },
  };

  return (
    <section className="relative w-full overflow-hidden bg-black text-white py-16 md:py-24 px-6 md:px-12 lg:px-20">
      {/* Background Glow */}
      <div
        className="absolute -top-20 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          {/* First Line - Word Animation */}
          <motion.h2
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-indigo-200 flex flex-wrap gap-x-3"
          >
            {line1.split(" ").map((word, index) => (
              <motion.span
                key={index}
                variants={childVariants}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>

          {/* Second Line - Word Animation */}
          <motion.h2
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white flex flex-wrap gap-x-3"
          >
            {line2.split(" ").map((word, index) => (
              <motion.span
                key={index}
                variants={childVariants}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>
        </div>

        {/* Paragraph Animation */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl"
        >
          I create meaningful digital experiences by combining creativity,
          design thinking, technology, and cyber security principles. Every
          project is an opportunity to learn, improve my skills, and transform
          ideas into modern, user-centered solutions that are not only visually
          engaging but also secure, reliable, and impactful.
        </motion.p>
      </div>
    </section>
  );
}
