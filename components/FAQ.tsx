"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import SplitText from "./SplitText";

const faqs = [
  {
    q: "Why should I inspect before handover?",
    a: "Once you accept handover and sign off, it becomes significantly harder to hold the developer accountable for defects. An independent inspection gives you a documented list of issues while you still have full leverage to request rectifications before completion.",
  },
  {
    q: "How long does the inspection take?",
    a: "A typical apartment inspection takes 1.5&ndash;2.5 hours, while villas and larger units can take 3&ndash;5 hours depending on size. We never rush &mdash; every one of our 500+ checkpoints is checked thoroughly.",
  },
  {
    q: "When will I receive my report?",
    a: "Your comprehensive digital report is delivered within 24 hours of the inspection, complete with photos, severity ratings and location tags for every finding.",
  },
  {
    q: "Do you inspect villas?",
    a: "Yes. We inspect apartments, villas, townhouses, commercial units and secondary market properties across all areas of Dubai, with checklists tailored to each property type.",
  },
  {
    q: "What equipment do you use?",
    a: "Our inspectors carry thermal imaging cameras, moisture meters, laser distance meters, electrical testers and calibrated digital measurement tools to back every finding with objective data.",
  },
  {
    q: "Is the inspection RERA compliant?",
    a: "Our inspection methodology is aligned with RERA guidelines and Dubai Municipality building standards, and our reports are formatted to be accepted by developers during the snagging process.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-36 lg:py-44">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="mx-auto mb-20 max-w-xl text-center">
          <Reveal>
            <span className="section-label text-xs font-semibold uppercase text-gold">
              Common Questions
            </span>
          </Reveal>
          <h2 className="mt-5 font-display text-h2 font-medium text-navy">
            <SplitText text="Frequently asked questions" />
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.05} distance={16}>
                <div
                  className={`overflow-hidden rounded-[1.5rem] border transition-all duration-500 ease-premium ${
                    isOpen ? "border-gold/40 bg-offwhite shadow-premium" : "border-navy/[0.07] bg-white"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left sm:px-9"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-display text-xs italic text-gold/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-base font-medium text-navy sm:text-lg">
                        {item.q}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
                        isOpen ? "bg-gold text-navy" : "bg-navy/5 text-navy"
                      }`}
                    >
                      <Plus size={16} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p
                          className="px-7 pb-7 pl-[4.5rem] text-[15px] leading-relaxed text-navy/60 sm:px-9 sm:pl-[5.5rem]"
                          dangerouslySetInnerHTML={{ __html: item.a }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
