"use client";

import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import DemoModal from "@/components/ui/DemoModal";

export default function DashboardWelcome() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [greeting, setGreeting] = useState("Good morning");
  const [formattedDate, setFormattedDate] = useState("Wednesday, October 21, 2026");

  useEffect(() => {
    const timer = setTimeout(() => {
      const now = new Date();
      const hour = now.getHours();
      if (hour < 12) setGreeting("Good morning");
      else if (hour < 17) setGreeting("Good afternoon");
      else setGreeting("Good evening");

      setFormattedDate(
        now.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h2
            className="text-ink text-2xl md:text-[28px] font-bold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {greeting}, Adeel
          </h2>
          <p className="text-slate text-sm mt-1">
            Here&apos;s what&apos;s happening across your business today.
          </p>
          <p className="text-slate-light text-[12.5px] mt-1">{formattedDate}</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="
            inline-flex items-center gap-2 px-5 py-2.5 bg-indigo text-white
            text-sm font-semibold rounded-[var(--radius-md)]
            hover:bg-indigo-hover active:scale-[0.98] transition-all duration-200
            shadow-sm hover:shadow-md
            self-start sm:self-auto cursor-pointer
          "
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Plus size={18} strokeWidth={2.5} />
          New Booking
        </button>
      </div>

      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
