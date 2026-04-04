"use client";

import { motion } from "framer-motion";

const values = [
  {
    stat: "Passive → Active",
    label: "Intelligence conversion",
    desc: "Transforms dormant, fragmented data into live, actionable signals.",
    icon: "⚡",
  },
  {
    stat: "10×",
    label: "Decision velocity",
    desc: "Faster decisions through real-time signal extraction and routing.",
    icon: "🏎️",
  },
  {
    stat: "Self-sustaining",
    label: "System design",
    desc: "Once running, the pipeline continuously energizes itself — like cellular metabolism.",
    icon: "♾️",
  },
];

export default function ValueProp() {
  return (
    <section className="bg-[#F5C840] py-28 px-6 overflow-hidden relative">
      {/* Background text decoration */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span
          className="text-[20rem] font-extrabold text-[#1A1A1A]/5 leading-none whitespace-nowrap"
          style={{ fontFamily: "var(--font-bricolage)" }}
        >
          ENERGY
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-5"
        >
          <span className="section-label" style={{ backgroundColor: "#1A1A1A", color: "#F5C840", borderColor: "#1A1A1A" }}>
            ✦ Value Proposition
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[clamp(2.5rem,5vw,5rem)] font-extrabold leading-tight text-[#1A1A1A] mb-16 max-w-3xl"
          style={{ fontFamily: "var(--font-bricolage)" }}
        >
          Turn passive data into
          <span className="text-[#9B8FC7]"> active intelligence.</span>
        </motion.h2>

        {/* Value grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-[#1A1A1A] rounded-2xl border-2 border-[#1A1A1A] shadow-[5px_5px_0_#1A1A1A] p-7 flex flex-col"
              style={{ transform: `rotate(${i === 1 ? "1deg" : i === 2 ? "-1deg" : "0deg"})` }}
            >
              <div className="text-4xl mb-4">{v.icon}</div>
              <div
                className="text-3xl font-extrabold text-[#F5C840] mb-1 leading-tight"
                style={{ fontFamily: "var(--font-bricolage)" }}
              >
                {v.stat}
              </div>
              <div
                className="text-[#F5EFE6] font-bold text-sm uppercase tracking-wide mb-3"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {v.label}
              </div>
              <p
                className="text-[#F5EFE6]/60 text-sm leading-relaxed flex-1"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Floating stickers */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-wrap gap-4 justify-center"
        >
          {[
            { text: "🌱 Self-sustaining", rotate: "-6deg", bg: "#7DC8A4" },
            { text: "🎯 Precision-first", rotate: "4deg", bg: "#F28C5E" },
            { text: "🔄 Real-time", rotate: "-3deg", bg: "#9B8FC7", textColor: "#F5EFE6" },
          ].map((s) => (
            <div
              key={s.text}
              className="sticker-badge"
              style={{ backgroundColor: s.bg, transform: `rotate(${s.rotate})`, color: s.textColor || "#1A1A1A" }}
            >
              {s.text}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
