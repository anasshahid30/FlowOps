"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { INDUSTRIES_DATA } from "@/data/marketing/industries-data";

const SPOTLIGHT_SLUGS = [
  "hvac",
  "plumbing",
  "electrical",
  "cleaning",
  "landscaping",
  "roofing",
];

const TRADE_IMAGES: Record<string, { src: string; alt: string }> = {
  hvac: {
    src: "/images/marketing/hvac-tech.jpg",
    alt: "HVAC technician servicing a commercial and residential air conditioning unit",
  },
  plumbing: {
    src: "/images/marketing/plumber-pipe.jpg",
    alt: "Plumber adjusting a brass pipe fitting during an indoor repair",
  },
  electrical: {
    src: "/images/marketing/tools-pliers.jpg",
    alt: "Precision electrical and trade tools ready for service installation",
  },
  cleaning: {
    src: "/images/marketing/cleaning-pro.jpg",
    alt: "Cleaning specialist sanitizing a bright modern residential kitchen",
  },
  landscaping: {
    src: "/images/marketing/contractor-team.jpg",
    alt: "Outdoor service team coordinating property work on-site with tablet",
  },
  roofing: {
    src: "/images/marketing/hvac-repair.jpg",
    alt: "Rooftop service technician inspecting exterior mechanical equipment",
  },
};

export function IndustrySpotlight() {
  const [selectedSlug, setSelectedSlug] = useState("hvac");
  const prefersReduced = useReducedMotion();

  const spotlightIndustries = SPOTLIGHT_SLUGS.map((s) =>
    INDUSTRIES_DATA.find((i) => i.slug === s)
  ).filter((i): i is NonNullable<typeof i> => Boolean(i));

  const active =
    spotlightIndustries.find((i) => i.slug === selectedSlug) ??
    spotlightIndustries[0];

  if (!active) return null;

  const photo = TRADE_IMAGES[active.slug] ?? TRADE_IMAGES.hvac;

  return (
    <div className="space-y-8">
      {/* Interactive Trade Pills */}
      <div className="flex flex-wrap gap-2">
        {spotlightIndustries.map((ind) => {
          const isSelected = ind.slug === active.slug;
          return (
            <button
              key={ind.slug}
              type="button"
              onClick={() => setSelectedSlug(ind.slug)}
              className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                isSelected
                  ? "bg-navy-deep text-white shadow-sm"
                  : "bg-cream text-ink/80 hover:bg-sand border border-sand-dark"
              }`}
            >
              {ind.name}
            </button>
          );
        })}
        <Link
          href="/industries"
          className="px-4 py-2 rounded-full text-[13.5px] font-semibold text-cobalt hover:bg-cobalt/10 transition-colors inline-flex items-center gap-1"
        >
          View all 60+ niches <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Photo-Led Asymmetric Split Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.slug}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-sand-dark bg-cream overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left: Real Trade Photography */}
          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[420px]">
            <img
              src={photo.src}
              alt={photo.alt}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-navy-deep/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-marigold">
                {active.category}
              </span>
              <div className="text-[20px] font-bold mt-0.5" style={{ fontFamily: "var(--font-heading)" }}>
                {active.name}
              </div>
            </div>
          </div>

          {/* Right: Tailored Workflows & Sample Catalog */}
          <div className="lg:col-span-7 p-7 sm:p-10 space-y-6">
            <div>
              <h3
                className="text-2xl sm:text-3xl font-bold text-ink tracking-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {active.heroTitle}
              </h3>
              <p className="text-[15px] text-slate mt-2.5 leading-relaxed max-w-[50ch]">
                {active.heroSubtitle}
              </p>
            </div>

            <ul className="space-y-2 text-[14px] text-ink/85">
              {active.howFlowOpsHelps.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald mt-1 flex-shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {active.exampleServices.map((svc) => (
                <div
                  key={svc.name}
                  className="p-3.5 rounded-xl bg-white border border-border"
                >
                  <div className="text-[13.5px] font-bold text-ink leading-snug">
                    {svc.name}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-cobalt mt-2">
                    <Clock className="w-3 h-3" />
                    {svc.duration}
                  </div>
                </div>
              ))}
            </div>

            <Link
              href={`/industries/${active.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cobalt hover:bg-cobalt-hover text-white text-[14px] font-semibold transition-colors"
            >
              Explore {active.name} Playbook
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
