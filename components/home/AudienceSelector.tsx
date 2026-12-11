/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { ArrowUpRight, GraduationCap, Handshake, Lightbulb, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";

const audiences = [
  { title: "Students", text: "Explore opportunities, practise your voice and connect with peers.", href: "/students", tone: "blue" as const, icon: GraduationCap, mark: "01" },
  { title: "Colleges", text: "Discover ways to bring community initiatives to your campus.", href: "/colleges", tone: "yellow" as const, icon: Users, mark: "02" },
  { title: "Partners", text: "Explore collaboration possibilities with the InteractUp community.", href: "/partners", tone: "pink" as const, icon: Handshake, mark: "03" },
  { title: "Builders", text: "Find a space to develop ideas, projects and meaningful connections.", href: "/builders", tone: "teal" as const, icon: Lightbulb, mark: "04" }
];

export function AudienceSelector() {
  return (
    <section aria-labelledby="audience-heading" className="section-wrap">
      <div className="mx-auto max-w-7xl">
        <div className="section-heading">
          <p className="eyebrow">There's a place for you</p>
          <h2 id="audience-heading" className="display-heading">What's your <span className="text-blue">next move?</span></h2>
          <p className="section-copy">Choose your path and find the part of the community that speaks to you.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {audiences.map(({ title, text, href, tone, icon: Icon, mark }) => (
            <Link key={title} href={href} className="group block rounded-[1.8rem] outline-none focus-visible:ring-4 focus-visible:ring-blue/30">
              <Card tone={tone} hoverable className="flex h-full min-h-[255px] flex-col border-transparent">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/70 text-ink"><Icon size={27} strokeWidth={2.2} /></span>
                  <span className="text-xs font-extrabold opacity-50">{mark} / 04</span>
                </div>
                <div className="mt-auto pt-9">
                  <h3 className="font-display text-2xl font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 opacity-75">{text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold">Explore <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}