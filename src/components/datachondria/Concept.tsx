"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const ComparisonRow = ({
  bio,
  data,
  bioIcon,
  dataIcon,
  delay = 0,
}: {
  bio: string;
  data: string;
  bioIcon: string;
  dataIcon: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex items-center gap-3"
  >
    <div className="flex items-center gap-2 flex-1 px-4 py-3 rounded-xl border-2 border-[#1A1A1A] bg-[#F5EFE6]">
      <span className="text-xl">{bioIcon}</span>
      <span className="font-semibold text-[#1A1A1A] text-sm" style={{ fontFamily: "var(--font-space-grotesk)" }}>{bio}</span>
    </div>
    <div className="text-2xl font-bold text-[#1A1A1A]">→</div>
    <div
      className="flex items-center gap-2 flex-1 px-4 py-3 rounded-xl border-2 border-[#1A1A1A] shadow-[3px_3px_0_#1A1A1A]"
      style={{ backgroundColor: "#9B8FC7" }}
    >
      <span className="text-xl">{dataIcon}</span>
      <span className="font-semibold text-[#F5EFE6] text-sm" style={{ fontFamily: "var(--font-space-grotesk)" }}>{data}</span>
    </div>
  </motion.div>
);

export default function Concept() {
  return (
    <section id="concept" className="bg-[#F5EFE6] py-28 px-6 border-t-2 border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mb-6"
            >
              <span className="section-label" style={{ backgroundColor: "#7DC8A4" }}>
                🔬 The Concept
              </span>
            </motion.div>

            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-tight text-[#1A1A1A] mb-6"
              style={{ fontFamily: "var(--font-bricolage)" }}
            >
              Built on
              <br />
              <span className="text-[#9B8FC7]">biology.</span>
            </motion.h2>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              variants={fadeUp}
              className="text-[#1A1A1A]/70 text-lg leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Mitochondria are the powerhouses of biological cells — they take in raw nutrients and produce ATP, the universal energy currency that powers every cellular process.
              <br /><br />
              Datachondria mirrors this: we take in raw, fragmented data and produce actionable intelligence — the energy that powers your digital systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-3 px-5 py-4 rounded-2xl border-2 border-[#1A1A1A] shadow-[4px_4px_0_#1A1A1A]"
              style={{ backgroundColor: "#F5C840" }}
            >
              <span className="text-3xl">⚡</span>
              <div>
                <div className="font-extrabold text-[#1A1A1A] text-sm uppercase tracking-wide">The Core Thesis</div>
                <div className="font-medium text-[#1A1A1A]/80 text-sm mt-0.5" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  Raw Data → Structured Signals → Actionable Intelligence
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Comparison */}
          <div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mb-6 flex items-center gap-4"
            >
              <div className="flex-1 text-center">
                <div className="sticker-badge w-fit mx-auto mb-3" style={{ backgroundColor: "#F28C5E", color: "#1A1A1A" }}>
                  🦠 Biology
                </div>
              </div>
              <div className="text-[#1A1A1A]/30 font-bold text-lg">vs</div>
              <div className="flex-1 text-center">
                <div className="sticker-badge w-fit mx-auto mb-3" style={{ backgroundColor: "#9B8FC7", color: "#F5EFE6" }}>
                  ⬡ Datachondria
                </div>
              </div>
            </motion.div>

            <div className="space-y-4">
              <ComparisonRow bio="Mitochondria" data="Datachondria" bioIcon="🦠" dataIcon="⬡" delay={0} />
              <ComparisonRow bio="Nutrients / Fuel" data="Raw Data" bioIcon="🌱" dataIcon="📊" delay={0.1} />
              <ComparisonRow bio="ATP (Energy)" data="Actionable Insights" bioIcon="⚡" dataIcon="💡" delay={0.2} />
              <ComparisonRow bio="Cell Functions" data="Digital Systems" bioIcon="🔬" dataIcon="🖥️" delay={0.3} />
              <ComparisonRow bio="Metabolism" data="Data Pipeline" bioIcon="♾️" dataIcon="🔄" delay={0.4} />
              <ComparisonRow bio="Living Organism" data="Intelligent Platform" bioIcon="🧬" dataIcon="🤖" delay={0.5} />
            </div>

            {/* Floating sticker decoration */}
            <motion.div
              className="mt-6 flex justify-end"
              initial={{ opacity: 0, rotate: -10 }}
              whileInView={{ opacity: 1, rotate: 5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="sticker-badge text-xs" style={{ backgroundColor: "#F5C840", transform: "rotate(5deg)" }}>
                ✌️ Nature-inspired design
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
