"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" as const },
  }),
};

const floatAnim = {
  animate: {
    y: [0, -10, 0],
    rotate: [-3, 3, -3],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#F5EFE6] flex flex-col justify-center overflow-hidden px-6 pt-28 pb-20">
      {/* Background decorative cards peeking from right */}
      <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 hidden lg:block">
        <div
          className="w-64 h-80 rounded-2xl border-2 border-[#1A1A1A] shadow-[6px_6px_0_#1A1A1A] mb-4"
          style={{ backgroundColor: "#9B8FC7", transform: "rotate(8deg) translateX(40px)" }}
        >
          <div className="p-5">
            <div className="text-[#F5EFE6] text-xs font-bold uppercase tracking-wider mb-3">Intelligence Layer</div>
            <div className="space-y-2">
              {[85, 67, 92, 54].map((v, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-[#F5EFE6]/20 rounded-full overflow-hidden">
                    <div className="h-full bg-[#F5C840] rounded-full" style={{ width: `${v}%` }} />
                  </div>
                  <span className="text-[#F5EFE6] text-xs font-mono">{v}%</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#F5EFE6]/20">
              <div className="text-[#F5C840] text-2xl font-bold" style={{ fontFamily: "var(--font-bricolage)" }}>4.2×</div>
              <div className="text-[#F5EFE6]/70 text-xs">Insight generation speed</div>
            </div>
          </div>
        </div>
        <div
          className="w-56 h-40 rounded-2xl border-2 border-[#1A1A1A] shadow-[6px_6px_0_#1A1A1A]"
          style={{ backgroundColor: "#F28C5E", transform: "rotate(-5deg) translateX(20px)" }}
        >
          <div className="p-4">
            <div className="text-[#1A1A1A] text-xs font-bold uppercase tracking-wider mb-3">Data Sources</div>
            <div className="flex flex-wrap gap-1.5">
              {["APIs", "Sensors", "DBs", "Streams", "Events"].map((s) => (
                <span key={s} className="text-[0.65rem] font-bold px-2 py-0.5 rounded-full bg-[#1A1A1A]/10 text-[#1A1A1A]">{s}</span>
              ))}
            </div>
            <div className="mt-3 text-[#1A1A1A] text-xl font-bold" style={{ fontFamily: "var(--font-bricolage)" }}>∞</div>
            <div className="text-[#1A1A1A]/60 text-xs">sources connected</div>
          </div>
        </div>
      </div>

      {/* Floating stickers */}
      <motion.div
        className="absolute top-28 right-10 hidden md:block"
        animate={{ y: [0, -8, 0], rotate: [-6, -4, -6] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="sticker-badge text-sm" style={{ backgroundColor: "#F5C840", transform: "rotate(-8deg)" }}>
          ✦ NEW v1.0
        </div>
      </motion.div>

      <motion.div
        className="absolute top-40 left-10 hidden lg:block text-5xl"
        animate={{ y: [0, -12, 0], rotate: [10, 14, 10] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        ⚡
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-16 hidden lg:block text-4xl"
        animate={{ y: [0, -8, 0], rotate: [-12, -8, -12] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      >
        🧬
      </motion.div>

      <motion.div
        className="absolute bottom-24 right-32 hidden lg:block"
        animate={{ y: [0, -10, 0], rotate: [6, 10, 6] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <div className="sticker-badge text-xs" style={{ backgroundColor: "#7DC8A4", transform: "rotate(6deg)" }}>
          🌱 Self-sustaining
        </div>
      </motion.div>

      <motion.div
        className="absolute top-48 right-1/3 hidden lg:block text-3xl"
        animate={{ y: [0, -6, 0], rotate: [-5, 5, -5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        ✦
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Label pill */}
        <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp} className="mb-8">
          <span className="section-label" style={{ backgroundColor: "#F28C5E", color: "#1A1A1A" }}>
            ⬡ Data Infrastructure Platform
          </span>
        </motion.div>

        {/* Hero headline */}
        <div className="max-w-4xl">
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-[clamp(3.5rem,10vw,9rem)] font-extrabold leading-[0.92] tracking-tight text-[#1A1A1A] mb-6"
            style={{ fontFamily: "var(--font-bricolage)" }}
          >
            Data is the
            <br />
            <span className="text-[#9B8FC7]">Power Source.</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-lg md:text-xl text-[#1A1A1A]/70 max-w-xl leading-relaxed mb-10"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Datachondria transforms raw data into actionable intelligence — just as mitochondria convert nutrients into cellular energy. Powering your next generation systems.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap gap-4 items-center"
          >
            <a
              href="#pipeline"
              className="sticker-badge text-base px-6 py-3 transition-transform hover:-translate-y-1"
              style={{ backgroundColor: "#F5C840", color: "#1A1A1A", fontSize: "0.9375rem" }}
            >
              Explore the Pipeline →
            </a>
            <a
              href="#concept"
              className="sticker-badge text-base px-6 py-3 transition-transform hover:-translate-y-1"
              style={{ backgroundColor: "transparent", color: "#1A1A1A", fontSize: "0.9375rem" }}
            >
              The Concept
            </a>
          </motion.div>
        </div>

        {/* Bottom stats strip */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-20 flex flex-wrap gap-8 md:gap-16"
        >
          {[
            { value: "10×", label: "Faster decision-making" },
            { value: "∞", label: "Scalable data sources" },
            { value: "4", label: "Core system layers" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                className="text-4xl font-extrabold text-[#1A1A1A]"
                style={{ fontFamily: "var(--font-bricolage)" }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-[#1A1A1A]/60 mt-1" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
