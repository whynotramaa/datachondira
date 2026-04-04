"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section id="cta" className="bg-[#F28C5E] py-28 px-6 overflow-hidden relative">
      {/* Giant background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="text-[20rem] font-extrabold text-[#1A1A1A]/5 leading-none whitespace-nowrap"
          style={{ fontFamily: "var(--font-bricolage)" }}
        >
          GO
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Floating sticker */}
          <motion.div
            initial={{ opacity: 0, rotate: -15, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: -8, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-10"
          >
            <div className="sticker-badge text-lg px-5 py-2.5" style={{ backgroundColor: "#F5C840", color: "#1A1A1A", transform: "rotate(-8deg)", fontSize: "1rem" }}>
              ⚡ Ready to energize?
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[clamp(3rem,8vw,7rem)] font-extrabold leading-[0.9] text-[#1A1A1A] mb-8"
            style={{ fontFamily: "var(--font-bricolage)" }}
          >
            Build your
            <br />
            data engine.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-[#1A1A1A]/70 leading-relaxed mb-12 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Join the teams using Datachondria to transform raw data into the intelligence powering their systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <a
              href="#pipeline"
              className="sticker-badge px-8 py-4 text-base transition-transform hover:-translate-y-1"
              style={{ backgroundColor: "#1A1A1A", color: "#F5EFE6", fontSize: "1rem", padding: "1rem 2rem" }}
            >
              Explore Platform →
            </a>
            <a
              href="#concept"
              className="sticker-badge px-8 py-4 text-base transition-transform hover:-translate-y-1"
              style={{ backgroundColor: "#F5EFE6", color: "#1A1A1A", fontSize: "1rem", padding: "1rem 2rem" }}
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
