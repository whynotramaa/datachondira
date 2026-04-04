"use client";

import { motion } from "framer-motion";

const problems = [
  {
    icon: "🧩",
    title: "Fragmented Data",
    desc: "Data trapped in silos — disconnected across APIs, databases, tools, and teams. Nothing talks to anything.",
    tag: "Problem 01",
  },
  {
    icon: "🐌",
    title: "Inefficient Pipelines",
    desc: "Manual, brittle ETL processes that break under load. Hours spent cleaning data instead of extracting value.",
    tag: "Problem 02",
  },
  {
    icon: "🕰️",
    title: "Delayed Decisions",
    desc: "Decisions made on stale batch reports. By the time insights arrive, the moment to act has already passed.",
    tag: "Problem 03",
  },
  {
    icon: "🔌",
    title: "Poor Integration",
    desc: "Data and action layers are disconnected. Intelligence never flows into the systems that need it most.",
    tag: "Problem 04",
  },
];

export default function Problems() {
  return (
    <section className="bg-[#F5EFE6] py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left sticky header */}
          <div className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <span className="section-label" style={{ backgroundColor: "#F28C5E" }}>
                ⚡ The Problem
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-tight text-[#1A1A1A] mb-6"
              style={{ fontFamily: "var(--font-bricolage)" }}
            >
              Modern systems
              <br />
              are <span className="text-[#F28C5E]">data starved.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#1A1A1A]/70 text-lg leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Organizations collect massive volumes of data — but most of it sits idle, underutilized, or locked in formats that nobody can use.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-block"
            >
              <div
                className="px-6 py-5 rounded-2xl border-2 border-[#1A1A1A] shadow-[5px_5px_0_#1A1A1A]"
                style={{ backgroundColor: "#1A1A1A", transform: "rotate(-1deg)" }}
              >
                <div
                  className="text-5xl font-extrabold text-[#F5C840] mb-1"
                  style={{ fontFamily: "var(--font-bricolage)" }}
                >
                  97%
                </div>
                <div className="text-[#F5EFE6]/70 text-sm" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  of enterprise data goes unused
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Problem cards */}
          <div className="space-y-5">
            {problems.map((p, i) => (
              <motion.div
                key={p.tag}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ x: 4 }}
                className="flex gap-5 p-6 rounded-2xl border-2 border-[#1A1A1A] bg-[#F5EFE6] shadow-[4px_4px_0_#1A1A1A] cursor-default"
              >
                <div className="text-4xl flex-shrink-0">{p.icon}</div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[0.65rem] font-bold uppercase tracking-widest text-[#1A1A1A]/40" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                      {p.tag}
                    </span>
                  </div>
                  <h3
                    className="text-xl font-extrabold text-[#1A1A1A] mb-1.5"
                    style={{ fontFamily: "var(--font-bricolage)" }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="text-[#1A1A1A]/70 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {p.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
