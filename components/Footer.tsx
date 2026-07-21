import { ShieldCheck, Instagram, MessageCircle, Mail, Phone, MapPin } from "lucide-react";

const services = [
  "Apartment Inspection",
  "Villa Inspection",
  "Commercial Inspection",
  "Handover Inspection",
  "Secondary Market Inspection",
  "DLP Inspection",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050D1C] pt-28">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-14 border-b border-white/[0.08] pb-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40">
                <ShieldCheck size={18} className="text-gold" strokeWidth={2.2} />
              </span>
              <span className="font-display text-lg font-medium tracking-tight text-white">
                SNAG <span className="text-gold italic">DXB</span>
              </span>
            </a>
            <p className="mt-6 max-w-xs text-sm font-light leading-relaxed text-white/40">
              Dubai&rsquo;s trusted property inspection experts &mdash;
              certified snagging inspections with digital reports delivered
              within 24 hours.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/60 transition-colors duration-300 hover:bg-gold hover:text-navy"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://wa.me/971500000000"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/60 transition-colors duration-300 hover:bg-gold hover:text-navy"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">
              Services
            </h4>
            <ul className="mt-6 space-y-3.5">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm text-white/50 transition-colors duration-300 hover:text-gold">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">
              Company
            </h4>
            <ul className="mt-6 space-y-3.5">
              {[
                ["Why Us", "#why-us"],
                ["Sample Reports", "#reports"],
                ["FAQ", "#faq"],
                ["Book Inspection", "#contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-sm text-white/50 transition-colors duration-300 hover:text-gold">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">
              Contact
            </h4>
            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-3">
                <Phone size={15} className="mt-0.5 text-gold" />
                <a href="tel:+971500000000" className="text-sm text-white/50 hover:text-gold">
                  +971 50 000 0000
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="mt-0.5 text-gold" />
                <a href="mailto:hello@snagdxb.com" className="text-sm text-white/50 hover:text-gold">
                  hello@snagdxb.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 text-gold" />
                <span className="text-sm text-white/50">Dubai, United Arab Emirates</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-9 sm:flex-row">
          <p className="text-xs text-white/30">
            &copy; {year} SNAG DXB. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Property Inspection &amp; Snagging Services &middot; Dubai, UAE
          </p>
        </div>
      </div>
    </footer>
  );
}
