"use client";

import { useId, useState, type ReactNode } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultTab?: string;
  label?: string;
}

export function Tabs({ items, defaultTab, label = "Content tabs" }: TabsProps) {
  const [active, setActive] = useState(
  items.some((item) => item.id === defaultTab)
    ? defaultTab!
    : items[0]?.id ?? ""
);
  const baseId = useId();
  const selectedIndex = Math.max(0, items.findIndex((item) => item.id === active));

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
  if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;

  event.preventDefault();

  const next =
    event.key === "Home"
      ? 0
      : event.key === "End"
        ? items.length - 1
        : (selectedIndex + (event.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;

  setActive(items[next].id);
  document.getElementById(`${baseId}-tab-${items[next].id}`)?.focus();
}

  if (!items.length) return null;

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={handleKeyDown} className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.id}
            id={`${baseId}-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={active === item.id}
            aria-controls={`${baseId}-panel-${item.id}`}
            tabIndex={active === item.id ? 0 : -1}
            onClick={() => setActive(item.id)}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue/25 ${active === item.id ? "bg-ink text-white" : "bg-ink/5 text-ink hover:bg-ink/10"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => active === item.id && (
        <div key={item.id} id={`${baseId}-panel-${item.id}`} role="tabpanel" aria-labelledby={`${baseId}-tab-${item.id}`} className="pt-6">
          {item.content}
        </div>
      ))}
    </div>
  );
}