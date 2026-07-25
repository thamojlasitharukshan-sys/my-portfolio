"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

// Social links with SVG paths
const socialLinks = [
  {
    name: "Email",
    url: "thamojlasitharukshan@gmail.com",
    icon: (
      <svg
        className="w-4 h-4 sm:w-5 sm:h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/thamoj-lasitha-rukshan-1aab953b6?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    url: "https://facebook.cohttps://www.facebook.com/share/1HPFaTr8V6/?mibextid=wwXIfr",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7.5v-3H10V9.5C10 7.01 11.49 5.63 13.73 5.63c1.07 0 2.19.19 2.19.19v2.41h-1.24c-1.23 0-1.62.77-1.62 1.56V12h2.72l-.43 3h-2.29v6.8c4.56-.93 8-4.96 8-9.8z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/_thamoj_lastha_rukshan_?igsh=MWN3MnBwajM1M3M4Yw==",
    icon: (
      <svg
        className="w-4 h-4 sm:w-5 sm:h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="5"
          ry="5"
          strokeWidth={2}
        />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" strokeWidth={2} />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth={2} />
      </svg>
    ),
  },
  {
    name: "TikTok",
    url: "https://tiktok.comhttps://www.tiktok.com/@_thamoj_lasitha_rukshan_?_r=1&_t=ZS-98JvdyaHWwH",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.53-1.36 1.43-1.41 2.41-.07 1.12.42 2.23 1.28 2.94.9.75 2.15.91 3.2.49 1.05-.4 1.79-1.4 1.89-2.52.07-2.61.03-5.22.04-7.83-.01-4.88-.01-9.76-.01-14.64z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/+94701139379",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    url: "https://github.com/thamojlasitharukshan-sys",
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
];

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function FooterCTA() {
  return (
    <footer className="relative w-full bg-[#08080a] text-white pt-16 pb-28 px-6 sm:px-12 md:px-16 lg:px-24 overflow-hidden border-t border-white/5">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12 relative z-10"
      >
        {/* Left Section: Avatar + Text */}
        <div className="space-y-1 sm:space-y-2">
          {/* Top Line: Avatar + Let's */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 sm:gap-4 mb-1"
          >
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full overflow-hidden border border-white/20 bg-zinc-800 flex-shrink-0">
              <Image
                src="/1234567890.png"
                alt="Profile Avatar"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#6366f1]">
              Let's
            </span>
          </motion.div>

          {/* Second Line: work */}
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none"
          >
            <span className="text-[#6366f1] block">work</span>
          </motion.h2>

          {/* Third Line: together */}
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none"
          >
            <span className="text-white/90">together</span>
          </motion.h2>
        </div>

        {/* Right Section: Follow Me + Social Icons */}
        <div className="space-y-4 self-start md:self-center">
          <motion.p
            variants={itemVariants}
            className="text-xs sm:text-sm font-semibold tracking-widest text-gray-400 uppercase"
          >
            FOLLOW ME ON
          </motion.p>

          <motion.div
            variants={containerVariants}
            className="flex flex-wrap items-center gap-2.5 sm:gap-3 md:gap-4 max-w-xs sm:max-w-none"
          >
            {socialLinks.map((social) => (
              <motion.div key={social.name} variants={itemVariants}>
                <Link
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#6366f1]/50 text-gray-300 hover:text-white transition-all duration-300 flex items-center justify-center hover:scale-110 active:scale-95"
                >
                  {social.icon}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle Background Watermark Text */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[18vw] font-extrabold text-white/[0.03] tracking-widest select-none pointer-events-none whitespace-nowrap uppercase">
        THAMOJ
      </div>
    </footer>
  );
}
