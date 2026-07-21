"use client";

import Reveal from "./Reveal";
import Counter from "./Counter";
import { Target, Clock3, BadgeCheck, MapPinned } from "lucide-react";

const stats = [
  { icon: Target, value: 500, suffix: "+", label: "Inspection Points", isNumeric: true },
  { icon: Clock3, value: 24, suffix: " Hrs", label: "Report Delivery", isNumeric: true },
  { icon: BadgeCheck, value: 100, suffix: "%", label: "Professional Inspection", isNumeric: true },
  { icon: MapPinned, value: 0, suffix: "", label: "Dubai Coverage", isNumeric: false },
];

export default function TrustStats() {
  return (
    <section className="relative bg-navy pb-32 pt-6">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="hairline-light mb-16" />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} direction="up" distance={24}>
              <div className="group relative flex flex-col items-center gap-5 rounded-[1.75rem] glass px-6 py-12 text-center transition-all duration-500 ease-premium hover:bg-white/[0.09]">
                <s.icon size={22} className="text-gold" strokeWidth={1.5} />
                <div>
                  <div className="font-display text-4xl font-medium text-white sm:text-[2.75rem]">
                    {s.isNumeric ? (
                      <Counter value={s.value} suffix={s.suffix} />
                    ) : (
                      "Dubai"
                    )}
                  </div>
                  <div className="mt-2.5 text-[10.5px] uppercase tracking-[0.2em] text-white/40">
                    {s.label}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
