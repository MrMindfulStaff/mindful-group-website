"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md transition-all duration-300">
      <div className="flex justify-between items-center w-full px-8 py-6 max-w-7xl mx-auto">
        <Link href="/" className="text-2xl font-serif italic text-indigo-950">
          The Mindful Group
        </Link>
        <div className="hidden md:flex items-center space-x-8">
          <Link
            href="/"
            className="text-sm font-medium tracking-wide text-indigo-950 border-b-2 border-indigo-900 pb-1 hover:text-indigo-800 transition-colors duration-300"
          >
            Home
          </Link>
          <Link
            href="#about"
            className="text-sm font-medium tracking-wide text-indigo-900/60 hover:text-indigo-800 transition-colors duration-300"
          >
            About Us
          </Link>
          <Link
            href="#programs"
            className="text-sm font-medium tracking-wide text-indigo-900/60 hover:text-indigo-800 transition-colors duration-300"
          >
            Programs
          </Link>
          <Link
            href="#initiatives"
            className="text-sm font-medium tracking-wide text-indigo-900/60 hover:text-indigo-800 transition-colors duration-300"
          >
            Initiatives
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <button className="hidden md:block px-5 py-2 text-sm font-medium text-indigo-950 hover:bg-surface-container-low rounded-lg transition-all active:scale-95 active:opacity-80">
            Get Involved
          </button>
          <button className="bg-primary text-on-primary px-6 py-2.5 rounded-lg text-sm font-medium shadow-sm hover:opacity-90 transition-all active:scale-95 active:opacity-80">
            Donate
          </button>
          <button className="md:hidden p-2 text-indigo-950">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
