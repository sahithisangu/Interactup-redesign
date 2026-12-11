import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Zap } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Practice", href: "/practice" },
  { label: "Community", href: "/community" },
  { label: "Students", href: "/students" },
  { label: "Colleges", href: "/colleges" },
  { label: "Builders", href: "/builders" },
  { label: "Immersion", href: "/immersion" },
  { label: "Partners", href: "/partners" }
];

export function Footer() {
  return (
    <footer className="bg-[#24243A] px-4 pb-8 pt-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 font-display text-2xl font-extrabold">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-yellow text-ink"><Zap fill="currentColor" size={21} /></span>
              interactup<span className="text-pink">.</span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
              A community-first space for people to connect, explore opportunities and make their voices heard.
            </p>
            <p className="mt-3 max-w-md text-xs leading-5 text-white/45">
              Independent concept redesign for the InteractUp Nexus National Hackathon. Official information and destinations will be added only after verification.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-[1fr_auto]">
            <div>
              <h2 className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-yellow">Explore</h2>
              <ul aria-label="Explore pages" className="grid gap-3 text-sm text-white/70">
                {footerLinks.map((link) => <li key={link.href}><Link href={link.href} className="transition hover:text-yellow">{link.label}</Link></li>)}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-yellow">Connect</h2>
              <p className="max-w-[180px] text-sm leading-6 text-white/55">Official social and contact destinations will be linked after verification.</p>
              <div className="mt-4 flex gap-2">
                <span aria-label="LinkedIn link not yet verified" title="Link pending verification" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white/40"><Linkedin size={17} /></span>
                <span aria-label="Instagram link not yet verified" title="Link pending verification" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white/40"><Instagram size={17} /></span>
              </div>
              <Link href="/partners" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-yellow hover:underline">Contact / partner <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} InteractUp redesign concept.</span>
          <span>Built with curiosity, creativity & community.</span>
        </div>
      </div>
    </footer>
  );
}