import React from "react";

export function FlowOpsLogo({
  theme = "light",
  showSubtext = false,
}: {
  theme?: "light" | "dark";
  showSubtext?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-[var(--radius-md)] flowops-gradient flex items-center justify-center flex-shrink-0 shadow-sm">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M3 5.5L9 2L15 5.5V12.5L9 16L3 12.5V5.5Z"
            stroke="white"
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="none"
          />
          <path d="M9 2V16" stroke="white" strokeWidth="1.2" opacity="0.55" />
          <path d="M3 5.5L15 12.5" stroke="white" strokeWidth="1.2" opacity="0.55" />
          <path d="M15 5.5L3 12.5" stroke="white" strokeWidth="1.2" opacity="0.55" />
        </svg>
      </div>
      <div>
        <span
          className={`text-[18px] font-bold tracking-[-0.02em] leading-none block ${
            theme === "dark" ? "text-white" : "text-ink"
          }`}
          style={{ fontFamily: "var(--font-heading)" }}
        >
          FlowOps
        </span>
        {showSubtext && (
          <span
            className={`text-[11px] block mt-0.5 ${
              theme === "dark" ? "text-slate-light" : "text-slate"
            }`}
          >
            Service Operations
          </span>
        )}
      </div>
    </div>
  );
}
