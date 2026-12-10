
"use client";

import { useMemo, useState } from "react";
import { events, eventCategories } from "@/data/events";

export default function EventGallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredEvents = useMemo(() => {
    if (activeCategory === "All") return events;

    return events.filter((event) => event.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          Experiences and activities
        </p>
        <h2 className="mt-3 text-3xl font-black sm:text-5xl">
          Moments that bring us together.
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-black/60">
          Explore speaking challenges, leader interactions, workshops
          and community experiences.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {eventCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              activeCategory === category
                ? "border-black bg-black text-white"
                : "border-black/15 bg-white hover:border-black"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event, index) => (
          <article
            key={event.id}
            className="flex min-h-[230px] flex-col rounded-3xl border border-black/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-blue-700">
                {event.category}
              </span>
              <span className="text-sm text-black/35">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mt-8 text-2xl font-black">{event.title}</h3>

            <p className="mt-3 flex-1 text-sm leading-7 text-black/65">
              {event.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
