"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";


type CategoryType =
  | "All"
  | "FB Post"
  | "Cover page"
  | "Class Baner"
  | "Tiket"
  | "Hotlel Menu";

interface GraphicItem {
  id: string;
  title: string;
  category: CategoryType;
  imageSrc: string;
}

// All Categories Array
const categories: CategoryType[] = [
  "All",
  "FB Post",
  "Cover page",
  "Class Baner",
  "Tiket",
  "Hotlel Menu",
];

// 9 Items Grid Data
const graphicItems: GraphicItem[] = [
  {
    id: "1",
    title: "Social Media Post",
    category: "FB Post",
    imageSrc: "/logo (2).jpg",
  },
  {
    id: "2",
    title: "Creative Cover Page",
    category: "Cover page",
    imageSrc: "/Mockup_A4_Brochure_5.jpg",
  },
  {
    id: "3",
    title: "Brand Promotion",
    category: "FB Post",
    imageSrc: "/logo (3).jpg",
  },
  {
    id: "4",
    title: "Magazine Design",
    category: "Cover page",
    imageSrc: "/Mockup_A4_Brochure_6.jpg",
  },
  {
    id: "5",
    title: "Marketing Banner",
    category: "Class Baner",
    imageSrc: "/unnamed.jpg",
  },
  {
    id: "6",
    title: "Book Cover Design",
    category: "Cover page",
    imageSrc: "/Mockup_A4_Brochure_7.jpg",
  },
  {
    id: "7",
    title: "Tiket Design",
    category: "Tiket",
    imageSrc: "/Mockup_A4_Brochure_8.jpg",
  },
  {
    id: "8",
    title: "Menu Book Design",
    category: "Hotlel Menu",
    imageSrc: "/3.jpg",
  },
  {
    id: "9",
    title: "Promo Ad Graphic",
    category: "FB Post",
    imageSrc: "/logo (4).jpg",
  },
];

// Staggered Animation
const gridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 15, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

export default function GraphicDesignGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredItems = graphicItems.filter((item) =>
    activeCategory === "All" ? true : item.category === activeCategory,
  );

  return (
    <section className="relative w-full bg-black text-white py-12 px-4 sm:px-8 md:px-12 lg:px-20 overflow-hidden">
      {/* Top-Left Ambient Glow */}
      <div
        className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-700/20 rounded-full blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-400 font-semibold">
                DESIGN
              </p>
              <h2 className="text-xl sm:text-2xl font-bold tracking-wider text-white">
                GRAPHIC DESIGN
              </h2>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 pt-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeGraphicTab"
                      className="absolute inset-0 bg-blue-600 rounded-lg -z-10 shadow-lg shadow-blue-600/30"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Grid Layout */}
        <motion.div
          layout
          variants={gridVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ y: -6 }}
                className="group relative rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-lg hover:border-blue-500 hover:shadow-blue-500/40 transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Enhanced Dark Gradient for Text Visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent z-10 pointer-events-none" />

                  {/* Title & Category - Always Visible at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 z-20 space-y-1">
                    <p className="text-[11px] sm:text-xs text-blue-400 font-semibold tracking-wide">
                      {item.category}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-tight drop-shadow-md">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
