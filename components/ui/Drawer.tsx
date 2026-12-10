"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title: string;
  side?: "left" | "right";
}

export function Drawer({ open, onClose, children, title, side = "right" }: DrawerProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";

    const getFocusable = () => Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? []
    );

    window.requestAnimationFrame(() => getFocusable()[0]?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[100]">
      <button aria-label="Close menu overlay" className="absolute inset-0 bg-ink/55 backdrop-blur-sm" onClick={onClose} />
      <section
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`absolute top-0 flex h-dvh w-[min(88vw,390px)] flex-col bg-cream p-6 text-ink shadow-2xl ${side === "right" ? "right-0" : "left-0"}`}
      >
        <div className="mb-8 flex items-center justify-between">
          <h2 id={titleId} className="text-lg font-extrabold">{title}</h2>
          <button onClick={onClose} aria-label="Close drawer" className="rounded-full p-2 transition hover:bg-ink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue">
            <X aria-hidden="true" />
          </button>
        </div>
        {children}
      </section>
    </div>,
    document.body
  );
}