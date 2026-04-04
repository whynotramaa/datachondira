"use client";

import { motion } from "framer-motion";

const usecases = [
  {
    icon: "📈",
    title: "Predictive Analytics",
    desc: "Build systems that forecast outcomes before they happen — inventory, demand, churn, fraud.",
    color: "#9B8FC7",
    textColor: "#F5EFE6",
    rotate: "-1.5deg",
  },
  {
    icon: "🤖",
    title: "AI Decision Engines",
    desc: "Power AI agents with real-time, structured signals for autonomous, intelligent decision-making.",
    color: "#F5C840",
    textColor: "#1A1A1A",
    rotate: "1deg",
  },
  {
    icon: "📊",
    title: "Real-Time Dashboards",
    desc: "Live monitoring with sub-second data refresh. See what's happening as it happens.",
    color: "#F28C5E",
    textColor: "#1A1A1A",
    rotate: "-0.5deg",
  },
  {
    icon: "🔍",
    title: "Behavioral Analysis",
    desc: "Discover hidden patterns in user behavior, system performance, and market dynamics.",
    color: "#7DC8A4",
    textColor: "#1A1A1A",
    rotate: "1.5deg",
  },
  {
    icon: "⚡",
    title: "Automation Triggers",
    desc: "Convert data signals into automated actions — alerts, workflows, and system responses.",
    color: "#1A1A1A",
    textColor: "#F5EFE6",
    rotate: "-1deg",
  },
  {
    icon: "🏗️",
    title: "Full-Stack Data Products",
    desc: "Build end-to-end data products that ingest, process, surface, and activate intelligence.",
    color: "#F5EFE6",
    textColor: "#1A1A1A",
    rotate: "0.5deg",
  },
];

export default function UseCases() {
  return (
    <section id="usecases" className="bg-[#9B8FC7] py-28 px-6">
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
              <span className="section-label" style={{ backgroundColor: "#F5EFE6", borderColor: "#1A1A1A", color: "#1A1A1A" }}>
                👀 Use Cases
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
              What you can
              <br />
              <span className="text-[#F5C840]">build.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-xs"
          >
            <p
              className="text-[#F5EFE6]/70 text-base leading-relaxed"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              From predictive analytics to full-stack AI — Datachondria powers any data-driven system.
            </p>
          </motion.div>
        </div>

        {/* Use case cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {usecases.map((uc, i) => (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -5, rotate: "0deg" }}
              className="rounded-2xl border-2 border-[#1A1A1A] p-6 shadow-[4px_4px_0_#1A1A1A] cursor-default"
              style={{
                backgroundColor: uc.color,
                color: uc.textColor,
                transform: `rotate(${uc.rotate})`,
              }}
            >
              <div className="text-4xl mb-4">{uc.icon}</div>
              <h3
                className="text-xl font-extrabold mb-2 leading-tight"
                style={{ fontFamily: "var(--font-bricolage)", color: uc.textColor }}
              >
                {uc.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-space-grotesk)", color: `${uc.textColor}CC` }}
              >
                {uc.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Decorative sticker */}
        <motion.div
          initial={{ opacity: 0, rotate: -15 }}
          whileInView={{ opacity: 1, rotate: -8 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex justify-center"
        >
          <div className="sticker-badge" style={{ backgroundColor: "#F5C840", color: "#1A1A1A", transform: "rotate(-8deg)" }}>
            🚀 Infinite possibilities
          </div>
        </motion.div>
      </div>
    </section>
  );
}
