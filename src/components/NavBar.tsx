"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full max-w-7xl mx-auto px-4 pt-4 sticky top-0 z-50">
      {/* Navbar Container with Gradient Background */}
      <div className="relative flex items-center justify-between h-16 px-6 md:px-8 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-slate-800 shadow-lg overflow-hidden">
        {/* Glow effect on the left matching your design */}
        <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-blue-700/30 to-transparent pointer-events-none rounded-l-2xl" />

        {/* Brand / Logo */}
        <Link href="/" className="relative z-10 flex items-center space-x-1">
          <span className="font-extrabold text-xl tracking-wider text-white">
            RUKSHAN
          </span>
          <span className="text-sm font-medium text-blue-400 tracking-widest pl-1">
            PMTL
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/personal" className="hover:text-white transition-colors">
            Personal
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <div className="md:hidden relative z-10">
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="text-slate-300 hover:text-white focus:outline-none p-2"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              // Close Icon (X)
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              // Hamburger Icon
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 p-4 rounded-xl bg-slate-950/95 border border-slate-800 flex flex-col space-y-4 text-center text-slate-300 text-sm font-medium">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="hover:text-white py-2 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/personal"
            onClick={() => setIsOpen(false)}
            className="hover:text-white py-2 transition-colors"
          >
            Personal
          </Link>
          <Link
            href="/about"
            onClick={() => setIsOpen(false)}
            className="hover:text-white py-2 transition-colors"
          >
            About
          </Link>
        </div>
      )}
    </nav>
  );
}
