"use client";

import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { Star, Quote } from "lucide-react";

const featured = {
  name: "Ahmed Al Mansoori",
  role: "Apartment Owner, Downtown Dubai",
  photo: "https://i.pravatar.cc/150?img=12",
  text: "SNAG DXB found six issues our developer had missed entirely, including a wiring fault behind the kitchen unit. The report arrived exactly within 24 hours as promised — genuinely the most thorough service we've used in Dubai.",
};

const reviews = [
  {
    name: "Priya Nair",
    role: "Villa Owner, Arabian Ranches",
    photo: "https://i.pravatar.cc/150?img=32",
    text: "The thermal imaging picked up a moisture problem near the master bathroom that would have been a nightmare after moving in.",
  },
  {
    name: "James Whitfield",
    role: "Investor, Business Bay",
    photo: "https://i.pravatar.cc/150?img=51",
    text: "Booked in minutes, inspector arrived on time, and the digital report was the most professional document I've received in Dubai.",
  },
  {
    name: "Fatima Al Suwaidi",
    role: "Secondary Market Buyer, JVC",
    photo: "https://i.pravatar.cc/150?img=45",
    text: "Their findings gave me real negotiating power on price before I purchased. Worth every dirham.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-offwhite py-36 lg:py-44">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
        <div className="mx-auto mb-20 max-w-2xl text-center">
          <Reveal>
            <span className="section-label text-xs font-semibold uppercase text-gold">
              Client Stories
            </span>
          </Reveal>
          <h2 className="mt-5 font-display text-h2 font-medium text-navy">
            <SplitText text="Trusted by Dubai property owners" />
          </h2>
          <Reveal delay={0.2}>
            <div className="mt-7 flex items-center justify-center gap-2.5">
              <div className="flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <span className="text-sm font-medium text-navy/60">
                4.9 out of 5 &middot; 240+ Google Reviews
              </span>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Reveal direction="up" className="lg:col-span-1">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-navy-gradient p-9 lg:p-11">
              <Quote className="mb-6 text-gold/40" size={34} strokeWidth={1.2} />
              <p className="font-display text-xl font-light italic leading-snug text-white/90 lg:text-2xl">
                &ldquo;{featured.text}&rdquo;
              </p>
              <div className="mt-9 flex items-center gap-3.5 border-t border-white/10 pt-6">
                <img
                  src={featured.photo}
                  alt={featured.name}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-gold/30"
                />
                <div>
                  <div className="text-sm font-semibold text-white">{featured.name}</div>
                  <div className="text-[11px] text-white/45">{featured.role}</div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-2">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={0.1 + i * 0.1} direction="up" className={i === 2 ? "sm:col-span-2" : ""}>
                <div className="flex h-full flex-col rounded-[2rem] border border-navy/[0.06] bg-white p-8 shadow-premium">
                  <div className="mb-4 flex text-gold">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={13} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <p className="flex-1 text-[15px] leading-relaxed text-navy/65">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-navy/5 pt-5">
                    <img
                      src={r.photo}
                      alt={r.name}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-gold/20"
                    />
                    <div>
                      <div className="text-sm font-semibold text-navy">{r.name}</div>
                      <div className="text-[11px] text-navy/45">{r.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
