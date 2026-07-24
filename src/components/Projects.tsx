"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

// Sample data structure for your portfolio projects
const projectsData = [
  {
    id: 1,
    title: "Event Booking Platform",
    description:
      "A modern platform for discovering events, booking tickets, and managing attendees with a seamless user experience.",
    image: "/projects/event-booking.png", // Save your screenshot in /public/projects/
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Event Booking Platform",
    description:
      "A modern platform for discovering events, booking tickets, and managing attendees with a seamless user experience.",
    image: "/projects/event-booking.png",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Event Booking Platform",
    description:
      "A modern platform for discovering events, booking tickets, and managing attendees with a seamless user experience.",
    image: "/projects/event-booking.png",
    liveUrl: "#",
    githubUrl: "#",
  },
];

// Animation variants for smooth staggered reveal
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="w-full py-20 px-4 md:px-8 lg:px-12 bg-black text-white"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Heading */}
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase">
            Featured <span className="text-blue-500">Projects</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
            A selection of recent work and web development platforms I've
            designed and built.
          </p>
        </div>

        {/* Responsive Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col justify-between bg-[#111115] border border-white/10 rounded-3xl p-5 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/30 transition-all duration-300"
            >
              <div>
                {/* Project Image Preview Card */}
                <div className="relative w-full h-52 sm:h-60 rounded-2xl overflow-hidden bg-black/50 border border-white/5 mb-5">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Card Title & Description */}
                <div className="space-y-2 text-center px-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-white/5">
                {/* View Site Button */}
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  className="flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/40 text-xs sm:text-sm font-medium text-gray-300 hover:text-white transition-all duration-300"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  <span>View Site</span>
                </Link>

                {/* GitHub / Code Button */}
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  className="flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/40 text-xs sm:text-sm font-medium text-gray-300 hover:text-white transition-all duration-300"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>View Code</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
