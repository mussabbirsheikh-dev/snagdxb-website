"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";
import {
  ListChecks,
  FileClock,
  BadgeCheck,
  Thermometer,
  CalendarClock,
  Wallet,
  ArrowUpRight,
} from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-offwhite py-36 lg:py-44">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="mx-auto mb-24 max-w-2xl text-center">
          <Reveal>
            <span className="section-label text-xs font-semibold uppercase text-gold">
              Why Snag DXB
            </span>
          </Reveal>
          <h2 className="mt-5 font-display text-h2 font-medium text-navy">
            <SplitText text="Precision inspections, built on trust" />
          </h2>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-lg text-balance text-lg font-light text-navy/55">
              We combine certified expertise with advanced technology to give
              you total clarity before you sign off on your property.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Featured large card */}
          <Reveal direction="up" className="lg:col-span-2">
            <div className="group relative h-full min-h-[22rem] overflow-hidden rounded-[2rem] shadow-premium">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
                alt="Certified inspector examining a luxury Dubai apartment interior"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-premium group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-navy/10" />
              <div className="relative flex h-full flex-col justify-end p-9 lg:p-11">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl glass text-gold">
                  <ListChecks size={24} strokeWidth={1.6} />
                </div>
                <h3 className="font-display text-2xl font-medium text-white lg:text-3xl">
                  500+ Inspection Points
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
                  A meticulous checklist covering structural, mechanical,
                  electrical and cosmetic elements &mdash; nothing is
                  overlooked, nothing is assumed.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Secondary navy card */}
          <Reveal direction="up" delay={0.1}>
            <div className="group relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-navy-gradient p-9 lg:p-11">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/[0.08] blur-2xl transition-transform duration-700 ease-premium group-hover:scale-125" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 text-gold ring-1 ring-gold/25">
                <BadgeCheck size={24} strokeWidth={1.6} />
              </div>
              <div className="relative">
                <h3 className="font-display text-2xl font-medium text-white">
                  Certified Inspectors
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  Trained, certified professionals with deep knowledge of
                  Dubai&rsquo;s building codes and RERA standards.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Standard row */}
          {[
            {
              icon: FileClock,
              title: "Reports Within 24 Hours",
              desc: "A fully documented, photo-rich digital report ready to hand to your developer.",
            },
            {
              icon: Thermometer,
              title: "Thermal Imaging",
              desc: "Advanced cameras detect hidden moisture and insulation gaps invisible to the eye.",
            },
            {
              icon: CalendarClock,
              title: "Fast Scheduling",
              desc: "Book in minutes and get an inspector on-site within 24&ndash;48 hours.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1} direction="up">
              <div className="group relative h-full overflow-hidden rounded-[2rem] border border-navy/[0.06] bg-white p-9 shadow-premium transition-all duration-500 ease-premium hover:-translate-y-1.5 hover:shadow-premium-lg">
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold transition-colors duration-500 ease-premium group-hover:bg-gold group-hover:text-navy">
                  <item.icon size={22} strokeWidth={1.7} />
                </div>
                <h3 className="font-display text-xl font-medium text-navy">
                  {item.title}
                </h3>
                <p
                  className="mt-3 text-sm leading-relaxed text-navy/55"
                  dangerouslySetInnerHTML={{ __html: item.desc }}
                />
              </div>
            </Reveal>
          ))}

          {/* Full-width closing banner */}
          <Reveal direction="up" className="lg:col-span-3">
            <div className="group flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-navy/[0.06] bg-white p-9 shadow-premium transition-all duration-500 ease-premium hover:shadow-premium-lg sm:flex-row sm:items-center lg:p-11">
              <div className="flex items-center gap-6">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold">
                  <Wallet size={26} strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-navy lg:text-2xl">
                    Competitive Pricing
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-navy/55">
                    Transparent, fixed-fee pricing with no hidden costs &mdash;
                    premium quality without the premium markup.
                  </p>
                </div>
              </div>
              <a
                href="#contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-wide text-white transition-all duration-500 ease-premium hover:bg-gold hover:text-navy"
              >
                Get a Quote
                <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
