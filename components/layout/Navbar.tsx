"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, Zap } from "lucide-react";
import { useCallback, useState } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/Button";

const links = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Practice", href: "/practice" },
  { label: "Community", href: "/community" },
  { label: "Partner With Us", href: "/partners" }
];

const audiences = [
  { label: "Students", href: "/students" },
  { label: "Colleges", href: "/colleges" },
  { label: "Builders", href: "/builders" },
  { label: "Immersion", href: "/immersion" }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeMenu = useCallback(() => setOpen(false), []);
  const active = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/8 bg-[var(--header-bg)] backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2" aria-label="InteractUp home">
          <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-2xl bg-blue text-white shadow-[0_4px_0_#203ac0] transition group-hover:-rotate-6"><Zap fill="currentColor" size={21} /></span>
          <span className="font-display text-[1.35rem] font-extrabold tracking-tight text-ink">interact<span className="text-blue">up</span><span className="ml-0.5 text-pink">.</span></span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined} className={`rounded-full px-3 py-2 text-[13px] font-bold transition hover:bg-ink/5 ${active(link.href) ? "text-blue" : "text-ink/75"}`}>
              {link.label}
            </Link>
          ))}
          <div aria-hidden="true" className="mx-2 h-6 w-px bg-ink/10" />
          <ThemeToggle />
          <Button href="/#join" className="ml-2 !min-h-10 !px-5 !py-2">Join <ArrowUpRight size={16} /></Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue/30"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <Drawer open={open} onClose={closeMenu} title="Explore InteractUp" id="mobile-navigation">
        <div className="flex flex-col gap-1">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={closeMenu} aria-current={active(link.href) ? "page" : undefined} className={`rounded-xl px-4 py-3 font-bold transition ${active(link.href) ? "bg-blue text-white" : "text-ink hover:bg-ink/5"}`}>
              {link.label}
            </Link>
          ))}
        </div>
        <p className="mb-3 mt-8 text-xs font-extrabold uppercase tracking-[0.16em] text-ink/45">Explore by audience</p>
        <div className="grid grid-cols-2 gap-2">
          {audiences.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              aria-current={active(item.href) ? "page" : undefined}
              className={`rounded-xl px-4 py-3 text-sm font-bold transition ${
                active(item.href)
        ? "bg-yellow text-ink"
        : "bg-yellow/50 text-ink hover:bg-yellow"
    }`}
  >
    {item.label}
  </Link>
))}
        </div>
        <Button href="/#join" className="mt-auto w-full" onClick={closeMenu}>Join the community <ArrowUpRight size={17} /></Button>
      </Drawer>
    </header>
  );
}