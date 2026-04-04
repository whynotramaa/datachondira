"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4" style={{ backgroundColor: "rgba(245, 239, 230, 0.92)", backdropFilter: "blur(12px)" }}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo pill */}
        <div className="sticker-badge" style={{ backgroundColor: "#9B8FC7", color: "#F5EFE6", fontSize: "0.875rem" }}>
          <span className="text-[0.6rem]">⬡</span>
          <span>Datachondria</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#concept" className="text-[#1A1A1A] font-medium text-sm hover:opacity-70 transition-opacity">The Concept</a>
          <a href="#pipeline" className="text-[#1A1A1A] font-medium text-sm hover:opacity-70 transition-opacity">How It Works</a>
          <a href="#usecases" className="text-[#1A1A1A] font-medium text-sm hover:opacity-70 transition-opacity">Use Cases</a>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#cta"
            className="sticker-badge transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: "#F5C840", color: "#1A1A1A" }}
          >
            Get Started →
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#1A1A1A] text-xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 pb-4 flex flex-col gap-4 border-t-2 border-[#1A1A1A]/20 pt-4">
          <a href="#concept" className="font-medium text-sm" onClick={() => setMenuOpen(false)}>The Concept</a>
          <a href="#pipeline" className="font-medium text-sm" onClick={() => setMenuOpen(false)}>How It Works</a>
          <a href="#usecases" className="font-medium text-sm" onClick={() => setMenuOpen(false)}>Use Cases</a>
          <a
            href="#cta"
            className="sticker-badge w-fit"
            style={{ backgroundColor: "#F5C840", color: "#1A1A1A" }}
            onClick={() => setMenuOpen(false)}
          >
            Get Started →
          </a>
        </div>
      )}
    </nav>
  );
}
