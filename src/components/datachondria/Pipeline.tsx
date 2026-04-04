"use client";

import { motion } from "framer-motion";

const layers = [
  {
    num: "01",
    title: "Data Ingestion",
    subtitle: "Capture Everything",
    desc: "Aggregates raw data from APIs, sensors, databases, event streams, and third-party services into a unified ingestion layer.",
    icon: "📡",
    tags: ["REST APIs", "WebSockets", "Databases", "Sensors"],
    bg: "#9B8FC7",
    text: "#F5EFE6",
    rotate: "-1deg",
  },
  {
    num: "02",
    title: "Processing Engine",
    subtitle: "Clean & Transform",
    desc: "Cleans, normalizes, and structures raw data. Applies transformation logic, business rules, and predictive models.",
    icon: "⚙️",
    tags: ["ETL", "Normalization", "ML Models", "Logic"],
    bg: "#F28C5E",
    text: "#1A1A1A",
    rotate: "1.5deg",
  },
  {
    num: "03",
    title: "Intelligence Layer",
    subtitle: "Extract Meaning",
    desc: "Extracts signals, patterns, and insights from processed data. Generates predictions and actionable recommendations.",
    icon: "🧠",
    tags: ["Patterns", "Insights", "Predictions", "Alerts"],
    bg: "#F5C840",
    text: "#1A1A1A",
    rotate: "-0.5deg",
  },
  {
    num: "04",
    title: "Output Activation",
    subtitle: "Power Systems",
    desc: "Feeds intelligent outputs to dashboards, automated workflows, AI agents, and real-time monitoring systems.",
    icon: "🚀",
    tags: ["Dashboards", "Automation", "AI Agents", "Alerts"],
    bg: "#7DC8A4",
    text: "#1A1A1A",
    rotate: "1deg",
  },
];

export default function Pipeline() {
  return (
    <section id="pipeline" className="bg-[#1A1A1A] py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-5"
            >
              <span className="section-label" style={{ backgroundColor: "#F5C840", borderColor: "#F5C840", color: "#1A1A1A" }}>
                ⚡ How It Works
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-tight text-[#F5EFE6]"
              style={{ fontFamily: "var(--font-bricolage)" }}
            >
              The Data→Energy
              <br />
              <span className="text-[#9B8FC7]">Pipeline.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xs text-[#F5EFE6]/60 text-base leading-relaxed"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Four interconnected layers that mirror the metabolic cycle — continuous, real-time, self-sustaining.
          </motion.p>
        </div>

        {/* Pipeline cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6, rotate: "0deg" }}
              className="relative rounded-2xl border-2 border-[#F5EFE6]/20 p-6 flex flex-col justify-between min-h-[320px] cursor-default"
              style={{
                backgroundColor: layer.bg,
                color: layer.text,
                transform: `rotate(${layer.rotate})`,
                boxShadow: "4px 4px 0 rgba(245,239,230,0.1)",
              }}
            >
              {/* Number */}
              <div className="flex items-start justify-between mb-4">
                <span
                  className="text-5xl font-extrabold opacity-20"
                  style={{ fontFamily: "var(--font-bricolage)", color: layer.text }}
                >
                  {layer.num}
                </span>
                <span className="text-3xl">{layer.icon}</span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div
                  className="text-xs font-bold uppercase tracking-widest mb-1 opacity-60"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {layer.subtitle}
                </div>
                <h3
                  className="text-2xl font-extrabold leading-tight mb-3"
                  style={{ fontFamily: "var(--font-bricolage)" }}
                >
                  {layer.title}
                </h3>
                <p
                  className="text-sm leading-relaxed opacity-80"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {layer.desc}
                </p>
              </div>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {layer.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.65rem] font-bold px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${layer.text === "#1A1A1A" ? "rgba(26,26,26,0.12)" : "rgba(245,239,230,0.2)"}`,
                      color: layer.text,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Arrow connector (not on last card) */}
              {i < layers.length - 1 && (
                <div className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 hidden lg:flex items-center justify-center w-8 h-8 rounded-full bg-[#F5EFE6] border-2 border-[#1A1A1A] text-[#1A1A1A] text-sm font-bold">
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 flex justify-center"
        >
          <div
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border-2 text-sm font-medium"
            style={{ borderColor: "rgba(245,239,230,0.2)", backgroundColor: "rgba(245,239,230,0.08)", color: "rgba(245,239,230,0.6)" }}
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[#7DC8A4] animate-pulse" />
            Continuous real-time flow — like cellular metabolism
          </div>
        </motion.div>
      </div>
    </section>
  );
}
