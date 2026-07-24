'use client';

import { motion, Variants } from 'framer-motion';

// Skills / Reasons List
const skillsList = [
  'Creative & Innovative Thinking',
  'Clean & Modern Designs',
  'User-Centered Approach',
  'Attention to Detail',
  'Fast Learner & Adaptable',
  'Quality-Focused Results',
];

// Framer Motion Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

export default function Skills() {
  return (
    <section className="relative w-full py-16 sm:py-24 px-6 sm:px-12 md:px-16 lg:px-24 bg-[#050508] text-white overflow-hidden">
      {/* Background Radial Glow Effects */}
      <div
        className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-[450px] h-80 sm:h-[450px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-10 right-0 w-80 sm:w-[400px] h-80 sm:h-[400px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10"
      >
        {/* Left Column: Big Styled Heading */}
        <motion.div variants={itemVariants} className="lg:col-span-6 space-y-2 sm:space-y-3">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.15]">
            <span className="text-blue-500 underline decoration-blue-500/60 underline-offset-8 block">
              "WHY I
            </span>
            <span className="text-blue-500 underline decoration-blue-500/60 underline-offset-8 block">
              THINK
            </span>
            <span className="text-white underline decoration-blue-400/80 underline-offset-8 block mt-1">
              YOU
            </span>
            <span className="text-blue-500 underline decoration-blue-500/60 underline-offset-8 block">
              SHOULD
            </span>
            <span className="text-white underline decoration-blue-400/80 underline-offset-8 block mt-1">
              HIRE ME"
            </span>
          </h2>
        </motion.div>

        {/* Right Column: Paragraph Quote & Skills List */}
        <div className="lg:col-span-6 space-y-8">
          {/* Paragraph Text */}
          <motion.blockquote
            variants={itemVariants}
            className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed font-normal"
          >
            "<span className="font-bold text-white">I am</span> passionate about creating modern, user-focused digital
            experiences through Graphic Design, Photography, and UI/UX Design. I combine creativity with problem-solving to deliver
            high-quality work that is both visually appealing and functional. I am always eager to learn new technologies, improve my skills,
            and turn ideas into impactful results."
          </motion.blockquote>

          {/* Checklist */}
          <motion.ul variants={containerVariants} className="space-y-3 sm:space-y-4">
            {skillsList.map((skill, index) => (
              <motion.li
                key={index}
                variants={itemVariants}
                className="flex items-center gap-3 text-sm sm:text-base md:text-lg font-semibold text-gray-200 group cursor-default"
              >
                {/* Purple/Blue Check Icon */}
                <svg
                  className="w-5 h-5 text-blue-500 group-hover:scale-125 transition-transform duration-200 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="group-hover:text-white transition-colors duration-200">
                  {skill}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </section>
  );
}