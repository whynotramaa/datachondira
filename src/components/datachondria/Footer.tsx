"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] px-6 pt-20 pb-12">
      <div className="max-w-7xl mx-auto">
        {/* Top section */}
        <div className="grid md:grid-cols-3 gap-12 pb-16 border-b-2 border-[#F5EFE6]/10">
          {/* Brand */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="sticker-badge mb-4 w-fit" style={{ backgroundColor: "#9B8FC7", color: "#F5EFE6", borderColor: "#9B8FC7", boxShadow: "none" }}>
                <span className="text-[0.6rem]">⬡</span>
                <span>Datachondria</span>
              </div>
              <p className="text-[#F5EFE6]/50 text-sm leading-relaxed max-w-xs" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                Datachondria is a system that transforms raw data into actionable energy for intelligent systems — inspired by how mitochondria power living cells.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="sticker-badge text-xs" style={{ backgroundColor: "#F5C840", color: "#1A1A1A", borderColor: "#F5C840", boxShadow: "none", transform: "rotate(-3deg)" }}>
                  ⚡ Data → Energy
                </span>
              </div>
            </motion.div>
          </div>

          {/* Platform links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-[#F5EFE6] font-bold text-sm uppercase tracking-widest mb-5" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Platform
            </h4>
            <ul className="space-y-3">
              {["The Concept", "How It Works", "Use Cases", "Value Proposition"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, "")}`}
                    className="text-[#F5EFE6]/50 text-sm hover:text-[#F5EFE6] transition-colors"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* System links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-[#F5EFE6] font-bold text-sm uppercase tracking-widest mb-5" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              System
            </h4>
            <ul className="space-y-3">
              {["Data Ingestion", "Processing Engine", "Intelligence Layer", "Output Activation"].map((link) => (
                <li key={link}>
                  <a
                    href="#pipeline"
                    className="text-[#F5EFE6]/50 text-sm hover:text-[#F5EFE6] transition-colors"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-[#F5EFE6]/30 text-xs"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            © 2026 Datachondria. All rights reserved.
          </p>
          <p
            className="text-[#F5EFE6]/30 text-xs"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Like mitochondria power cells — we power systems. ⬡
          </p>
        </div>
      </div>
    </footer>
  );
}
