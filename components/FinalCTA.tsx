"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Magnetic from "./Magnetic";
import { MessageCircle, Phone, FileText } from "lucide-react";

export default function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-navy py-36 lg:py-48">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1622015663084-307d19eabbbf?q=80&w=2600&auto=format&fit=crop"
          alt="Dubai luxury residential skyline at night"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/96 to-navy" />
      </div>

      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
        <Reveal>
          <span className="section-label text-xs font-semibold uppercase text-gold">
            Book Your Inspection
          </span>
        </Reveal>
        <h2 className="mt-6 font-display text-h2 text-balance font-medium text-white">
          <SplitText text="Protect your investment before you take handover." />
        </h2>
        <Reveal delay={0.25}>
          <p className="mx-auto mt-7 max-w-lg text-balance text-lg font-light text-white/55">
            Book your inspection today and receive a comprehensive digital
            report within 24 hours.
          </p>
        </Reveal>

        <Reveal delay={0.35}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-5">
            <Magnetic strength={0.25}>
              <a
                href="https://wa.me/971500000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-8 py-[1.1rem] text-sm font-semibold uppercase tracking-wide text-white shadow-premium-lg transition-transform duration-500 ease-premium hover:-translate-y-0.5"
              >
                <MessageCircle size={17} />
                WhatsApp
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a
                href="tel:+971500000000"
                className="inline-flex items-center gap-2.5 rounded-full glass px-8 py-[1.1rem] text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-500 ease-premium hover:bg-white/15"
              >
                <Phone size={17} />
                Call Now
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-[1.1rem] text-sm font-semibold uppercase tracking-wide text-navy shadow-gold transition-transform duration-500 ease-premium hover:-translate-y-0.5"
              >
                <FileText size={17} />
                Get Free Quote
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
