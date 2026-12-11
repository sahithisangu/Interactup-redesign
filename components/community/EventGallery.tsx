
"use client";

import { events, eventCategories } from "@/data/events";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";

export default function EventGallery() {
  const tabs = eventCategories.map((category) => ({
    id: category,
    label: category,
    content: (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {events
          .filter((event) => category === "All" || event.category === category)
          .map((event, index) => (
            <Card key={event.id} hoverable className="flex min-h-[240px] flex-col">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="purple">{event.category}</Badge>
                <span className="text-sm font-bold text-ink/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-7 font-display text-2xl font-extrabold">
                {event.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-ink/65">
                {event.description}
              </p>
            </Card>
          ))}
      </div>
    ),
  }));

  return (
    <section className="section-wrap">
      <div className="mx-auto max-w-7xl">
        <div className="section-heading">
          <p className="eyebrow">Experiences and activities</p>
          <h2 className="display-heading">
            Moments that <span className="text-purple">bring us together.</span>
          </h2>
          <p className="section-copy">
            Explore speaking challenges, leader interactions, workshops
            and community experiences.
          </p>
        </div>

        <Tabs items={tabs} defaultTab="All" label="Community event categories" />
      </div>
    </section>
  );
}
