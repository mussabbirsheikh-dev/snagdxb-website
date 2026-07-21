"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { motion } from "framer-motion";
import {
  PaintBucket,
  Zap,
  Droplets,
  Wind,
  Layers,
  PanelTop,
  Tablet,
  Camera,
} from "lucide-react";

const checkpoints = [
  { icon: PaintBucket, label: "Walls & Finishes", pos: "left-[0%] top-[6%]" },
  { icon: Zap, label: "Electrical Systems", pos: "right-[-4%] top-[16%]" },
  { icon: Droplets, label: "Plumbing", pos: "left-[-4%] top-[60%]" },
  { icon: Wind, label: "HVAC & Ventilation", pos: "right-[0%] top-[58%]" },
  { icon: Layers, label: "Flooring", pos: "left-[12%] top-[90%]" },
  { icon: PanelTop, label: "Ceilings", pos: "right-[14%] top-[88%]" },
];

export default function InspectionProcess() {
  return (
    <section className="relative overflow-hidden bg-offwhite py-36 lg:py-44">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2 lg:gap-28">
          <Reveal direction="right">
            <div>
              <span className="section-label text-xs font-semibold uppercase text-gold">
                Our Methodology
              </span>
              <h2 className="mt-5 font-display text-h2 font-medium text-navy">
                <SplitText text="Every surface, system and seam" />
                <br />
                <span className="italic text-navy/40">
                  <SplitText text="examined" delay={0.4} />
                </span>
              </h2>
              <Reveal delay={0.2}>
                <p className="mt-7 max-w-lg text-balance text-lg font-light leading-relaxed text-navy/55">
                  Our inspectors work through a structured,
                  technology-assisted process &mdash; combining trained eyes
                  with thermal cameras and digital tablets to log every
                  finding in real time.
                </p>
              </Reveal>

              <ul className="mt-12 space-y-6">
                {[
                  "Systematic room-by-room walkthrough",
                  "Live photo and video documentation on tablet",
                  "Thermal imaging for hidden moisture and insulation gaps",
                  "Cross-checked against 500+ point developer-grade checklist",
                ].map((t, i) => (
                  <Reveal key={t} delay={0.1 + i * 0.08} direction="left" distance={16}>
                    <li className="flex items-start gap-4">
                      <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      </span>
                      <span className="text-[15px] leading-relaxed text-navy/70">{t}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.15}>
            <div className="relative mx-auto aspect-square max-w-lg">
              <div className="absolute inset-[6%] rounded-[3rem] border border-navy/[0.08]" />
              <div className="absolute inset-[13%] overflow-hidden rounded-[2.5rem] shadow-premium-lg">
                <img
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200&auto=format&fit=crop"
                  alt="Certified inspector reviewing a property with a tablet"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" />
              </div>

              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-2xl glass-light px-5 py-3.5 shadow-premium"
              >
                <Camera size={16} className="text-gold" />
                <span className="text-[11px] font-semibold text-navy">Thermal Imaging Active</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-2 right-0 flex items-center gap-2.5 rounded-2xl glass-light px-5 py-3.5 shadow-premium"
              >
                <Tablet size={16} className="text-gold" />
                <span className="text-[11px] font-semibold text-navy">Live Digital Logging</span>
              </motion.div>

              {checkpoints.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute ${c.pos} hidden items-center gap-2 rounded-full glass-light px-4 py-2.5 sm:flex`}
                >
                  <c.icon size={13} className="text-navy" strokeWidth={1.8} />
                  <span className="text-[9.5px] font-semibold uppercase tracking-wide text-navy/70">
                    {c.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
