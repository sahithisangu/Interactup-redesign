import { ArrowUpRight, HeartHandshake, MessageCircle, Sparkles, Users } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { AudienceSelector } from "@/components/home/AudienceSelector";
import { FeaturedPrograms } from "@/components/home/FeaturedPrograms";
import { ImpactStrip } from "@/components/home/ImpactStrip";
import { PracticeTeaser } from "@/components/home/PracticeTeaser";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import OfficialHomeSections from "@/components/features/OfficialHomeSections";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <AudienceSelector />
      <FeaturedPrograms />
      <ImpactStrip />
      <PracticeTeaser />
      <OfficialHomeSections />

      <section className="section-wrap">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <div className="flex flex-col justify-center">
            <p className="eyebrow">Better together</p>
            <h2 className="display-heading">Your people are <span className="text-teal">out there.</span></h2>
            <p className="section-copy">Bring your curiosity, your questions and your ideas. Find a place to connect with people who want to make things happen.</p>
            <div className="mt-7"><Button href="/community">Discover the community <ArrowUpRight size={17} /></Button></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card tone="pink" className="min-h-[210px]">
              <Users size={28} />
              <h3 className="mt-8 font-display text-2xl font-extrabold">Find your circle</h3>
              <p className="mt-2 text-sm leading-6 opacity-75">Meet people who share your interests and energy.</p>
            </Card>
            <Card tone="yellow" className="min-h-[210px] sm:mt-10">
              <HeartHandshake size={28} />
              <h3 className="mt-8 font-display text-2xl font-extrabold">Make connections</h3>
              <p className="mt-2 text-sm leading-6 opacity-75">Discover ways to take part and collaborate.</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-yellow px-6 py-14 text-center text-ink sm:px-12 md:py-20">
          <div className="pointer-events-none absolute -left-10 -top-12 h-40 w-40 rounded-full border-[24px] border-white/25" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-pink/50" />
          <div className="relative mx-auto max-w-2xl">
            <Badge tone="purple"><Sparkles size={12} className="mr-1 inline" /> Your next chapter starts here</Badge>
            <h2 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[.98] tracking-[-.05em] sm:text-6xl">Ready to make<br />some <span className="text-blue">noise?</span></h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-ink/65 sm:text-base">Explore the community and discover the ways you can get involved with InteractUp.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/community">Explore community <MessageCircle size={17} /></Button>
              <Button href="/programs" variant="outline">Explore programs <ArrowUpRight size={17} /></Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}