import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export interface FeaturedProgram {
  id: string;
  title: string;
  category?: string;
  summary: string;
  href?: string;
  status?: string;
}

export interface FeaturedProgramsProps {
  programs?: FeaturedProgram[];
}

export function FeaturedPrograms({ programs = [] }: FeaturedProgramsProps) {
  return (
    <section aria-labelledby="featured-programs-heading" className="section-wrap bg-[#F0ECFF] dark:bg-[#211d38]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="section-heading !mb-0">
            <p className="eyebrow text-purple">Explore the possibilities</p>
            <h2 id="featured-programs-heading" className="display-heading">Find your <span className="text-purple">thing.</span></h2>
            <p className="section-copy">A snapshot of programmes and initiatives. Details appear here when verified source information is available.</p>
          </div>
          <Button href="/programs" variant="outline" className="self-start md:mb-2">All programs <ArrowUpRight size={16} /></Button>
        </div>

        {programs.length ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, index) => (
              <Card key={program.id} tone={index % 3 === 0 ? "white" : index % 3 === 1 ? "yellow" : "teal"} hoverable className="flex min-h-[260px] flex-col">
                <div className="flex items-center justify-between gap-2">
                  {program.category && <Badge tone="purple">{program.category}</Badge>}
                  {program.status && <span className="text-[11px] font-bold uppercase tracking-wider opacity-60">{program.status}</span>}
                </div>
                <h3 className="mt-7 font-display text-2xl font-extrabold">{program.title}</h3>
                <p className="mt-3 text-sm leading-6 opacity-70">{program.summary}</p>
                {program.href && <Link href={program.href} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-extrabold">Discover <ArrowRight size={16} /></Link>}
              </Card>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[2rem] border-2 border-dashed border-purple/25 bg-white/55 p-8 dark:bg-white/5 md:p-12">
            <div className="mx-auto max-w-lg text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-yellow text-ink"><Sparkles size={25} /></span>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-ink">The programme lineup is taking shape.</h3>
              <p className="mt-2 text-sm leading-6 text-ink/60">Verified programme entries will be connected here from the shared project data. No unconfirmed listings are displayed.</p>
              <Link href="/programs" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-blue">Visit programs <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}