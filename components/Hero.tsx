"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ClipboardCheck, ChevronDown } from "lucide-react";
import SplitText from "./SplitText";
import Magnetic from "./Magnetic";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2600&auto=format&fit=crop"
          alt="Luxury Dubai skyline apartment towers"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/90 via-navy/78 to-navy" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/70 via-transparent to-navy/50" />
      <div className="absolute inset-0 -z-10 bg-radial-fade" />

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-[20%] h-1.5 w-1.5 animate-float-slow rounded-full bg-gold/60" />
        <div className="absolute left-[82%] top-[32%] h-1 w-1 animate-float rounded-full bg-gold/50" />
        <div className="absolute left-[68%] top-[68%] h-2 w-2 animate-float-delayed rounded-full bg-gold/40" />
        <div className="absolute left-[22%] top-[78%] h-1 w-1 animate-float-slow rounded-full bg-white/40" />
      </div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto w-full max-w-[90rem] px-6 pt-32 lg:px-12">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-9 inline-flex items-center gap-2.5 rounded-full glass px-5 py-2.5"
          >
            <ClipboardCheck size={14} className="text-gold" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-white/85">
              RERA-Aligned Snagging Specialists
            </span>
          </motion.div>

          <h1 className="font-display text-hero text-balance font-medium tracking-tightest text-white">
            <SplitText text="Dubai's Trusted" delay={0.15} />
            <br />
            <SplitText text="Property Inspection" delay={0.4} />
            <br />
            <span className="italic text-gold">
              <SplitText text="Experts" delay={0.65} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 max-w-xl text-balance text-lg font-light leading-relaxed text-white/65 sm:text-xl"
          >
            Professional snagging inspections with comprehensive digital
            reports delivered within 24 hours &mdash; so you take handover
            with total confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 flex flex-wrap items-center gap-5"
          >
            <Magnetic strength={0.25}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-9 py-[1.15rem] text-sm font-semibold uppercase tracking-wide text-navy shadow-gold transition-shadow duration-500 ease-premium hover:shadow-[0_30px_70px_-12px_rgba(244,180,0,0.7)]"
              >
                Book Inspection
                <ArrowRight size={16} className="transition-transform duration-500 ease-premium group-hover:translate-x-1.5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full glass px-9 py-[1.15rem] text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-500 ease-premium hover:bg-white/15"
              >
                Get Free Quote
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mt-20 inline-flex flex-wrap items-center gap-x-12 gap-y-5 rounded-2xl glass px-8 py-6"
          >
            {[
              ["500+", "Checkpoints"],
              ["24 Hrs", "Report Delivery"],
              ["1,200+", "Properties Inspected"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-2xl font-medium text-white">{n}</div>
                <div className="mt-0.5 text-[10.5px] uppercase tracking-wider text-white/45">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2.5 text-white/45"
        >
          <span className="text-[9.5px] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
