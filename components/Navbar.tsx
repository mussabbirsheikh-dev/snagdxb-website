"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShieldCheck } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reports", href: "#reports" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-premium ${
          scrolled ? "py-4" : "py-7"
        }`}
      >
        <div className={`mx-auto max-w-[90rem] px-6 lg:px-12 transition-all duration-700 ease-premium`}>
          <nav
            className={`mx-auto flex items-center justify-between rounded-full transition-all duration-700 ease-premium ${
              scrolled ? "glass-navy px-6 py-3 shadow-premium" : "px-2 py-2"
            }`}
          >
            <a href="#home" className="flex items-center gap-2.5 group">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40 transition-transform duration-500 ease-premium group-hover:scale-110 group-hover:rotate-6">
                <ShieldCheck className="text-gold" size={17} strokeWidth={2.2} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[17px] font-medium tracking-tight text-white">
                  SNAG <span className="text-gold italic">DXB</span>
                </span>
                <span className="text-[8.5px] uppercase tracking-[0.3em] text-white/45">
                  Property Inspections
                </span>
              </span>
            </a>

            <ul className="hidden items-center gap-10 lg:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="underline-grow text-[12.5px] font-medium uppercase tracking-[0.12em] text-white/75 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden lg:block">
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gold px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-navy shadow-gold transition-all duration-500 ease-premium hover:-translate-y-0.5 hover:shadow-[0_25px_60px_-10px_rgba(244,180,0,0.65)]"
              >
                Book Inspection
              </a>
            </div>

            <button
              className="text-white lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-40 overflow-hidden bg-navy pt-28 shadow-premium-lg lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-8 pb-10">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/10 py-5 text-lg font-medium text-white/90"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-7">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-gold px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide text-navy"
                >
                  Book Inspection
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
