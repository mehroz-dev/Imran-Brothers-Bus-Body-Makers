"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

/** Simple accessible tab set; panel content is rendered on the server. */
export function InfoTabs({
  tabs,
}: {
  tabs: { label: string; content: React.ReactNode }[];
}) {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <div>
      <div
        role="tablist"
        aria-label="Product information"
        className="flex gap-1 overflow-x-auto rounded-full border border-line bg-white/[0.02] p-1"
        onKeyDown={(event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          const step = event.key === "ArrowRight" ? 1 : -1;
          const next = (active + step + tabs.length) % tabs.length;
          setActive(next);
          document.getElementById(`${id}-tab-${next}`)?.focus();
        }}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className={cn(
              "flex-1 rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap transition",
              index === active
                ? "bg-brand text-white shadow-[0_8px_24px_-10px_rgb(166_0_2/0.9)]"
                : "text-muted hover:text-ink",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== active}
          className="mt-5"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
