"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { Flame, Droplets, Ruler, PlugZap, Gauge } from "lucide-react";

const tools = [
  {
    icon: Flame,
    title: "Thermal Imaging Camera",
    desc: "Reveals hidden heat leaks, poor insulation and moisture behind walls and ceilings.",
    anim: "animate-float",
  },
  {
    icon: Droplets,
    title: "Moisture Meter",
    desc: "Pinpoints dampness in walls, floors and ceilings before it becomes costly.",
    anim: "animate-float-slow",
  },
  {
    icon: Ruler,
    title: "Laser Distance Meter",
    desc: "Verifies room dimensions precisely match approved architectural plans.",
    anim: "animate-float-delayed",
  },
  {
    icon: PlugZap,
    title: "Electrical Tester",
    desc: "Checks sockets and circuits meet UAE electrical safety standards.",
    anim: "animate-float",
  },
  {
    icon: Gauge,
    title: "Digital Measurement Tools",
    desc: "Calibrated instruments log precise, tamper-proof readings.",
    anim: "animate-float-slow",
  },
];

export default function Technology() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient py-36 lg:py-44">
      <div className="pointer-events-none absolute inset-0 noise-overlay" />
      <div className="relative mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="mx-auto mb-24 max-w-2xl text-center">
          <Reveal>
            <span className="section-label text-xs font-semibold uppercase text-gold">
              Advanced Technology
            </span>
          </Reveal>
          <h2 className="mt-5 font-display text-h2 font-medium text-white">
            <SplitText text="Precision instruments, not guesswork" />
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {tools.map((tool, i) => (
            <Reveal key={tool.title} delay={i * 0.1} direction="up">
              <div className={`h-full rounded-[1.75rem] glass p-8 text-center transition-all duration-500 ease-premium hover:bg-white/[0.1] ${tool.anim}`}>
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/10 text-gold ring-1 ring-gold/20">
                  <tool.icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-base font-medium text-white">
                  {tool.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-white/45">
                  {tool.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
