"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import {
  CalendarCheck,
  ScanSearch,
  FileCheck2,
  Wrench,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    title: "Book Inspection",
    desc: "Schedule online or via WhatsApp in under two minutes.",
  },
  {
    icon: ScanSearch,
    title: "On-site Inspection",
    desc: "A certified professional inspects 500+ checkpoints.",
  },
  {
    icon: FileCheck2,
    title: "Detailed Report",
    desc: "Receive your digital report within 24 hours.",
  },
  {
    icon: Wrench,
    title: "Developer Rectifies",
    desc: "We help you present defects for rectification.",
  },
  {
    icon: Sparkles,
    title: "Move In With Confidence",
    desc: "Take handover knowing exactly what you own.",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="relative overflow-hidden bg-navy-gradient py-36 lg:py-48">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-gold/[0.05] blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-gold/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="mx-auto mb-24 max-w-xl text-center">
          <Reveal>
            <span className="section-label text-xs font-semibold uppercase text-gold">
              The Process
            </span>
          </Reveal>
          <h2 className="mt-5 font-display text-h2 font-medium text-white">
            <SplitText text="How it works" />
          </h2>
        </div>

        <div ref={ref} className="relative">
          <div className="absolute left-0 right-0 top-[38px] hidden h-px bg-white/10 lg:block" />
          <motion.div
            style={{ scaleX: lineScale }}
            className="absolute left-0 right-0 top-[38px] hidden h-px origin-left bg-gradient-to-r from-gold via-gold/70 to-transparent lg:block"
          />

          <div className="grid grid-cols-1 gap-y-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-8">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.12} direction="up">
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 mb-7 flex h-[80px] w-[80px] items-center justify-center rounded-full glass shadow-gold">
                    <step.icon size={28} className="text-gold" strokeWidth={1.5} />
                    <span className="absolute -top-2 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-navy">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-[15px] font-medium text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-[190px] text-xs leading-relaxed text-white/45">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
