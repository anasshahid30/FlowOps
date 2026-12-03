"use client";

import React from "react";
import { motion } from "framer-motion";

export default function WelcomeBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
      className="relative overflow-hidden rounded-[var(--radius-xl)] flowops-gradient p-6 md:p-8 mb-6"
    >
      {/* Abstract SVG visual — connected nodes suggesting workflows */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-[0.12] pointer-events-none">
        <svg
          viewBox="0 0 400 200"
          fill="none"
          className="w-full h-full"
          preserveAspectRatio="xMaxYMid slice"
        >
          {/* Connection lines */}
          <line x1="80" y1="60" x2="180" y2="40" stroke="white" strokeWidth="1.5" />
          <line x1="180" y1="40" x2="280" y2="80" stroke="white" strokeWidth="1.5" />
          <line x1="280" y1="80" x2="350" y2="50" stroke="white" strokeWidth="1.5" />
          <line x1="80" y1="60" x2="140" y2="120" stroke="white" strokeWidth="1.5" />
          <line x1="140" y1="120" x2="280" y2="80" stroke="white" strokeWidth="1.5" />
          <line x1="140" y1="120" x2="220" y2="160" stroke="white" strokeWidth="1.5" />
          <line x1="220" y1="160" x2="340" y2="140" stroke="white" strokeWidth="1.5" />
          <line x1="280" y1="80" x2="340" y2="140" stroke="white" strokeWidth="1.5" />
          {/* Nodes */}
          <circle cx="80" cy="60" r="6" fill="white" opacity="0.9" />
          <circle cx="180" cy="40" r="8" fill="white" opacity="0.7" />
          <circle cx="280" cy="80" r="10" fill="white" opacity="0.8" />
          <circle cx="350" cy="50" r="5" fill="white" opacity="0.6" />
          <circle cx="140" cy="120" r="7" fill="white" opacity="0.75" />
          <circle cx="220" cy="160" r="6" fill="white" opacity="0.65" />
          <circle cx="340" cy="140" r="8" fill="white" opacity="0.7" />
          {/* Subtle rings */}
          <circle cx="280" cy="80" r="18" stroke="white" strokeWidth="1" opacity="0.3" fill="none" />
          <circle cx="180" cy="40" r="14" stroke="white" strokeWidth="1" opacity="0.25" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-lg">
        <h3
          className="text-white text-xl md:text-2xl font-bold tracking-[-0.01em] mb-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Your operations, all in one place.
        </h3>
        <p className="text-white/75 text-sm md:text-[15px] leading-relaxed">
          Keep bookings organized, teams coordinated, and every service on track.
        </p>
      </div>
    </motion.div>
  );
}
