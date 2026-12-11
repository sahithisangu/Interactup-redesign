import { ArrowDown, ArrowUpRight, AudioLines, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute -right-20 top-16 h-64 w-64 rounded-full bg-pink/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-teal/20 blur-3xl" />
      <div className="mx-auto grid grid-cols-[minmax(0,1fr)] w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
        <div className="relative z-10">
          <Badge tone="purple"><Sparkles size={12} className="mr-1 inline" /> A space to find your people</Badge>
          <h1
          id="hero-heading"
          className="mt-7 max-w-3xl font-display text-[clamp(1.5rem,7.5vw,6.6rem)] sm:text-[clamp(2.2rem,10vw,6.6rem)] font-extrabold uppercase leading-[.91] tracking-[-.065em] text-ink"
          >
            Your voice.<br />
            <span className="text-blue">Your power.</span><br />
            <span className="relative">Your community<span className="absolute -right-5 -top-5 rotate-12 text-pink"><Zap size={28} fill="currentColor" /></span></span><span className="text-pink">.</span>
          </h1>
          <p className="mt-7 max-w-xl text-sm leading-7 text-ink/65 sm:text-lg sm:leading-8">
            Find your voice, discover opportunities and connect with a community built around ideas, expression and action.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/programs">Explore programs <ArrowUpRight size={17} /></Button>
            <Button href="/#join" variant="outline">Join the community</Button>
          </div>
          <div className="mt-10 flex items-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-ink/45">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-yellow text-ink"><ArrowDown size={15} /></span>
            Scroll to explore
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -left-4 top-10 z-10 grid h-20 w-20 -rotate-12 place-items-center rounded-[1.6rem] bg-yellow text-ink shadow-card sm:-left-7">
            <AudioLines size={34} strokeWidth={2.5} />
          </div>
          <div className="absolute -right-3 top-20 z-10 grid h-14 w-14 rotate-12 place-items-center rounded-full bg-pink text-ink shadow-card sm:-right-5">
            <Zap fill="currentColor" size={25} />
          </div>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-blue p-5 shadow-[0_18px_0_rgba(49,85,245,.12)] sm:p-7">
            <div className="absolute -right-10 -top-12 h-48 w-48 rounded-full border-[28px] border-white/10" />
            <div className="relative rounded-[2rem] bg-[#E8E8FF] p-5 text-ink sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-[.18em]">Make some noise</span>
                <span className="rounded-full bg-white px-3 py-1 text-[10px] font-extrabold uppercase text-blue">Speak up</span>
              </div>
              <div
              className="my-9 flex h-36 items-center justify-center gap-1.5"
              aria-hidden="true"
              >
                {Array.from({ length: 27 }, (_, i) => (
                  <span key={i} className="w-1.5 rounded-full bg-blue" style={{ height: `${18 + Math.abs(Math.sin(i * .72)) * (i % 4 === 0 ? 94 : 66)}px` }} />
                ))}
              </div>
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-3xl font-extrabold uppercase leading-none">Big ideas.<br />Real voices.</p>
                  <p className="mt-2 text-xs font-semibold text-ink/55">A community starts with you.</p>
                </div>
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-[1.3rem] bg-teal text-ink"><AudioLines size={31} /></div>
              </div>
            </div>
            <div className="relative mt-4 flex items-center justify-between px-2 text-white">
              <span className="text-xs font-bold uppercase tracking-[.17em]">Ideas into action</span>
              <span className="text-xl">✳</span>
            </div>
          </div>
          <div className="absolute -bottom-7 -left-3 -rotate-6 rounded-2xl bg-teal px-5 py-3 text-sm font-extrabold text-ink shadow-card sm:-left-8">Find your circle ✳</div>
          <div className="absolute -bottom-8 right-2 rotate-6 rounded-2xl bg-purple px-5 py-3 text-sm font-extrabold text-white shadow-card">Level up together ↗</div>
        </div>
      </div>
      <div className="h-3 bg-[linear-gradient(90deg,#3155F5_0_25%,#21B9A6_25%_50%,#FFD44F_50%_75%,#F47AA7_75%)]" />
    </section>
  );
}