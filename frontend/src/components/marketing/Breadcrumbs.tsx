import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-[13px] text-slate mb-6">
      <Link href="/" className="hover:text-indigo transition-colors">
        Home
      </Link>
      {items.map((item) => (
        <React.Fragment key={item.label}>
          <ChevronRight className="w-3.5 h-3.5 text-slate-light" />
          {item.href ? (
            <Link href={item.href} className="hover:text-indigo transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink font-medium">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
