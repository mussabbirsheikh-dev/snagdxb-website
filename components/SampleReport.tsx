"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { motion } from "framer-motion";
import { Download, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

function ReportUI() {
  return (
    <div className="flex h-full w-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-navy/10 bg-navy px-5 py-3">
        <span className="font-display text-[12px] font-medium text-white">
          SNAG <span className="text-gold italic">DXB</span> &middot; Inspection Report
        </span>
        <span className="rounded-full bg-gold/20 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-wide text-gold">
          Marina Gate &middot; Unit 2104
        </span>
      </div>
      <div className="grid flex-1 grid-cols-5 gap-4 p-5">
        <div className="col-span-2 flex flex-col items-center justify-center rounded-2xl bg-offwhite p-4 text-center">
          <div className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border-[3px] border-gold/70">
            <span className="font-display text-xl font-semibold text-navy">82</span>
          </div>
          <span className="mt-2.5 text-[8px] font-semibold uppercase tracking-wide text-navy/45">
            Overall Score
          </span>
        </div>
        <div className="col-span-3 space-y-2">
          {[
            { icon: CheckCircle2, label: "Electrical &mdash; Passed", tone: "text-emerald-500" },
            { icon: AlertTriangle, label: "Bathroom Tiling &mdash; Minor Defect", tone: "text-gold" },
            { icon: XCircle, label: "Kitchen Cabinet &mdash; Damaged", tone: "text-red-400" },
            { icon: CheckCircle2, label: "HVAC &mdash; Passed", tone: "text-emerald-500" },
          ].map((r) => (
            <div key={r.label} className="flex items-center gap-2.5 rounded-xl bg-offwhite px-3 py-2">
              <r.icon size={12} className={r.tone} />
              <span
                className="text-[8.5px] font-medium text-navy/70"
                dangerouslySetInnerHTML={{ __html: r.label }}
              />
            </div>
          ))}
        </div>
        <div className="col-span-5 grid grid-cols-4 gap-2.5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="aspect-video rounded-xl bg-gradient-to-br from-navy/10 to-navy/5" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SampleReport() {
  return (
    <section id="reports" className="relative overflow-hidden bg-white py-36 lg:py-44">
      <div className="pointer-events-none absolute left-1/2 top-10 h-[550px] w-[950px] -translate-x-1/2 rounded-full bg-navy/[0.03] blur-3xl" />
      <div className="relative mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="mx-auto mb-24 max-w-xl text-center">
          <Reveal>
            <span className="section-label text-xs font-semibold uppercase text-gold">
              Digital Reporting
            </span>
          </Reveal>
          <h2 className="mt-5 font-display text-h2 font-medium text-navy">
            <SplitText text="A report that reads like a professional audit" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-lg text-balance text-lg font-light text-navy/55">
              Every finding is photographed, categorized by severity and
              mapped to its exact location.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto max-w-4xl pb-16"
          >
            <div className="relative mx-auto w-full max-w-3xl">
              <div className="rounded-t-[1.25rem] border-[10px] border-b-0 border-navy bg-navy p-1 shadow-premium-xl">
                <div className="aspect-[16/10] overflow-hidden rounded-lg">
                  <ReportUI />
                </div>
              </div>
              <div className="relative mx-auto h-5 w-full max-w-3xl rounded-b-2xl bg-gradient-to-b from-navy-700 to-navy-900">
                <div className="absolute left-1/2 top-0 h-2 w-28 -translate-x-1/2 rounded-b-lg bg-navy-950" />
              </div>
            </div>

            <div className="absolute -bottom-2 -right-6 hidden w-52 rotate-[7deg] rounded-[1.5rem] border-[7px] border-navy bg-navy shadow-premium-xl sm:block lg:-right-20 lg:w-64">
              <div className="aspect-[3/4] overflow-hidden rounded-xl bg-white">
                <div className="flex h-full flex-col">
                  <div className="bg-navy px-3.5 py-2.5 text-center">
                    <span className="text-[8px] font-semibold text-gold">Findings &middot; Page 4</span>
                  </div>
                  <div className="flex-1 space-y-2.5 p-3.5">
                    <div className="aspect-video w-full rounded-lg bg-navy/10" />
                    <div className="h-1.5 w-4/5 rounded-full bg-navy/10" />
                    <div className="h-1.5 w-3/5 rounded-full bg-navy/10" />
                    <div className="mt-2.5 h-1.5 w-full rounded-full bg-gold/30" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 flex justify-center">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-navy px-9 py-[1.1rem] text-sm font-semibold uppercase tracking-wide text-white shadow-premium transition-all duration-500 ease-premium hover:-translate-y-0.5 hover:bg-navy-700"
            >
              <Download size={16} className="text-gold transition-transform duration-500 ease-premium group-hover:-translate-y-0.5" />
              Download Sample Report
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
