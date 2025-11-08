"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Users } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg group-hover:from-purple-700 group-hover:to-blue-700 transition-all duration-300">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white leading-tight">GG GALANI</span>
              <span className="text-sm text-purple-400 font-semibold">GROUP</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-purple-400 transition font-medium">
              Home
            </Link>
            <Link href="/sales-programme" className="text-white hover:text-purple-400 transition font-medium" onClick={() => setOpen(false)}>
              Sales Programme
            </Link>
            <Link href="/about" className="text-white hover:text-purple-400 transition font-medium">
              About Us
            </Link>
            <Link href="/careers" className="text-white hover:text-purple-400 transition font-medium">
              Careers
            </Link>
            <Link href="/contact" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-2 rounded-full font-medium transition">
              Apply Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-white hover:bg-gray-800 transition"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-white hover:text-purple-400 transition font-medium" onClick={() => setOpen(false)}>
                Home
              </Link>
              <Link href="/sales-programme" className="text-white hover:text-purple-400 transition font-medium" onClick={() => setOpen(false)}>
                Sales Programme
              </Link>
              <Link href="/about" className="text-white hover:text-purple-400 transition font-medium" onClick={() => setOpen(false)}>
                About Us
              </Link>
              <Link href="/careers" className="text-white hover:text-purple-400 transition font-medium" onClick={() => setOpen(false)}>
                Careers
              </Link>
              <Link href="/contact" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-full font-medium transition text-center" onClick={() => setOpen(false)}>
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}