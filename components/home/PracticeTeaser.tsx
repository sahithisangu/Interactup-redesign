import { AudioLines, ArrowUpRight, Mic2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function PracticeTeaser() {
  return (
    <section aria-labelledby="practice-heading" className="section-wrap">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#24243A] text-white md:grid-cols-[1fr_.9fr]">
        <div className="p-7 sm:p-10 lg:p-14">
          <Badge tone="yellow">Find your voice</Badge>
          <h2 id="practice-heading" className="mt-6 font-display text-4xl font-extrabold uppercase leading-[.98] tracking-tight sm:text-5xl">Say it loud.<br /><span className="text-pink">Say it proud.</span></h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/65">Step into Speak Booth, a space to practise expressing your ideas and build confidence one conversation at a time.</p>
          <Button href="/practice" variant="secondary" className="mt-8">Explore Speak Booth <ArrowUpRight size={17} /></Button>
        </div>
        <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-teal p-8 text-ink">
          <div className="absolute -right-14 -top-16 h-64 w-64 rounded-full border-[32px] border-white/20" />
          <div className="absolute -bottom-16 -left-12 h-52 w-52 rounded-full bg-yellow" />
          <div className="relative z-10 w-full max-w-sm -rotate-3 rounded-[2rem] bg-cream p-7 text-ink shadow-[0_15px_0_rgba(0,0,0,.12)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-[.15em]">Speak Booth</span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-pink"><Mic2 size={19} /></span>
            </div>
            <div className="my-7 flex h-16 items-center justify-center gap-1">
              {Array.from({ length: 25 }, (_, i) => <span key={i} className="w-1.5 rounded-full bg-purple" style={{ height: `${12 + Math.abs(Math.sin(i * .8)) * 50}px` }} />)}
            </div>
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-extrabold">Your turn.</span>
              <AudioLines size={24} className="text-blue" />
            </div>
          </div>
          <Sparkles className="absolute right-8 top-8 text-white" size={28} />
        </div>
      </div>
    </section>
  );
}