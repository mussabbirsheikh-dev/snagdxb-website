"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { motion } from "framer-motion";
import {
  Building2,
  Home,
  Store,
  KeyRound,
  RefreshCw,
  ShieldAlert,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Apartment Inspection",
    desc: "Comprehensive checks across every room, fixture and finish before you accept handover.",
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: Home,
    title: "Villa Inspection",
    desc: "Full-property assessment including facade, garden, pool and multi-level MEP systems.",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: Store,
    title: "Commercial Inspection",
    desc: "Detailed audits for offices, retail units and warehouses covering compliance and safety.",
    img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: KeyRound,
    title: "Handover Inspection",
    desc: "Independent snagging before you sign, giving you leverage to demand rectifications.",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: RefreshCw,
    title: "Secondary Market Inspection",
    desc: "Pre-purchase due diligence for resale properties, uncovering issues before you buy.",
    img: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: ShieldAlert,
    title: "DLP Inspection",
    desc: "Defects Liability Period review to catch issues developers are still obligated to fix.",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-36 lg:py-44">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="mb-20 flex flex-col items-end justify-between gap-8 lg:flex-row">
          <div className="max-w-xl">
            <Reveal>
              <span className="section-label text-xs font-semibold uppercase text-gold">
                Our Services
              </span>
            </Reveal>
            <h2 className="mt-5 font-display text-h2 font-medium text-navy">
              <SplitText text="Inspections for every property type" />
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-balance text-base font-light text-navy/50">
              From studio apartments to sprawling villas &mdash; our
              inspectors tailor every checklist to the property in front of
              them.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.1} direction="up">
              <motion.a
                href="#contact"
                whileHover="hover"
                className="group relative flex h-[26rem] flex-col justify-end overflow-hidden rounded-[2rem] shadow-premium"
              >
                <motion.img
                  src={s.img}
                  alt={s.title}
                  variants={{ hover: { scale: 1.08 } }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/55 to-navy/10 transition-opacity duration-500 group-hover:from-navy/97" />

                <div className="relative flex h-14 w-14 translate-y-0 items-center justify-center self-start rounded-2xl glass m-8 mb-0 text-gold">
                  <s.icon size={22} strokeWidth={1.7} />
                </div>

                <div className="relative p-8 pt-6">
                  <h3 className="font-display text-xl font-medium text-white lg:text-[1.4rem]">
                    {s.title}
                  </h3>
                  <motion.p
                    variants={{ hover: { height: "auto", opacity: 1, marginTop: 10 } }}
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden text-sm leading-relaxed text-white/65"
                  >
                    {s.desc}
                  </motion.p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gold">
                    Learn More
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-500 ease-premium group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
