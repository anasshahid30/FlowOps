"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-[var(--radius-xl)] border border-emerald/30 bg-emerald-bg/60 text-ink">
        <div className="flex items-center gap-3 text-emerald font-bold text-[18px]">
          <CheckCircle2 className="w-6 h-6" />
          Inquiry Received
        </div>
        <p className="text-[14.5px] text-ink/80 mt-3 leading-relaxed">
          Thank you, <strong>{name}</strong>. Your message has been validated in the UI.
        </p>
        <p className="text-[13px] text-slate mt-2">
          Note: A dedicated backend `/api/v1/contact` submission endpoint is not yet connected, so
          no external email or database record was transmitted.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setCompany("");
            setMessage("");
          }}
          className="mt-5 px-4 py-2 rounded-[var(--radius-md)] bg-ink text-white text-[13.5px] font-semibold cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="p-6 sm:p-8 rounded-[var(--radius-xl)] border border-border bg-white shadow-[var(--shadow-card)] space-y-5"
    >
      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-[var(--radius-md)] bg-coral-bg border border-coral/30 text-coral text-[13.5px] font-medium"
        >
          {error}
        </div>
      )}

      <div>
        <label htmlFor="contact-name" className="block text-[13.5px] font-semibold text-ink mb-1.5">
          Full Name *
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Tariq Mahmood"
          className="w-full px-3.5 py-2.5 rounded-[var(--radius-md)] border border-border bg-ivory/40 text-ink focus:bg-white focus:border-indigo outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-[13.5px] font-semibold text-ink mb-1.5">
          Work Email *
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="w-full px-3.5 py-2.5 rounded-[var(--radius-md)] border border-border bg-ivory/40 text-ink focus:bg-white focus:border-indigo outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="contact-company" className="block text-[13.5px] font-semibold text-ink mb-1.5">
          Company / Service Trade
        </label>
        <input
          id="contact-company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="e.g., Apex HVAC & Cooling"
          className="w-full px-3.5 py-2.5 rounded-[var(--radius-md)] border border-border bg-ivory/40 text-ink focus:bg-white focus:border-indigo outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-[13.5px] font-semibold text-ink mb-1.5">
          How can FlowOps help your team? *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your team size, industry, or what you'd like to see in a demo..."
          className="w-full px-3.5 py-2.5 rounded-[var(--radius-md)] border border-border bg-ivory/40 text-ink focus:bg-white focus:border-indigo outline-none transition-colors resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-[var(--radius-md)] bg-indigo hover:bg-indigo-hover text-white font-semibold text-[15px] transition-colors flex items-center justify-center gap-2 cursor-pointer"
      >
        <Send className="w-4 h-4" />
        Request Demo / Send Message
      </button>
    </form>
  );
}
