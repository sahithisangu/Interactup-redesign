
"use client";

import { useMemo, useState } from "react";
import { programs } from "@/data/programs";
import type { Program } from "@/data/programs";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import FilterBar from "./FilterBar";
import ProgramDrawer from "./ProgramDrawer";

export default function ProgramGrid() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const filteredPrograms = useMemo(() => {
    const query = search.trim().toLowerCase();

    return programs.filter((program) => {
      const matchesCategory = category === "All" || program.category === category;
      const searchableText = [
        program.name,
        program.description,
        program.category,
        ...program.highlights,
        ...program.audience,
      ].join(" ").toLowerCase();

      return matchesCategory && searchableText.includes(query);
    });
  }, [search, category]);

  return (
    <section className="section-wrap">
      <div className="mx-auto max-w-7xl">
        <div className="section-heading">
          <p className="eyebrow">The InteractUp ecosystem</p>
          <h1 className="display-heading">
            Find your space.
            <br />
            <span className="text-blue">Find your people.</span>
          </h1>
          <p className="section-copy">
            Explore communities, learning experiences and opportunities
            across the InteractUp ecosystem.
          </p>
        </div>

        <FilterBar
          search={search}
          category={category}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
        />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink/60">
            Showing {filteredPrograms.length} of {programs.length} initiatives
          </p>

          {(search || category !== "All") && (
            <Button
              variant="ghost"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear filters
            </Button>
          )}
        </div>

        {filteredPrograms.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPrograms.map((program, index) => (
              <Card
                key={program.id}
                hoverable
                className="flex min-h-[310px] flex-col"
              >
                <div className="flex items-center justify-between gap-3">
                  <Badge tone="blue">{program.category}</Badge>
                  <span className="font-display text-sm font-bold text-ink/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h2 className="mt-7 font-display text-2xl font-extrabold leading-tight">
                  {program.name}
                </h2>

                <p className="mt-3 flex-1 text-sm leading-7 text-ink/65">
                  {program.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {program.audience.slice(0, 2).map((audience) => (
                    <Badge key={audience} tone="neutral">
                      {audience}
                    </Badge>
                  ))}
                </div>

                <Button
                  className="mt-6 w-full"
                  onClick={() => setSelectedProgram(program)}
                >
                  Explore initiative
                </Button>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="mt-8 py-16 text-center">
            <h2 className="font-display text-2xl font-extrabold">
              No initiatives found
            </h2>
            <p className="mt-3 text-sm text-ink/60">
              Try another search term or choose a different category.
            </p>
            <Button
              className="mt-6"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Show all initiatives
            </Button>
          </Card>
        )}

        <ProgramDrawer
          program={selectedProgram}
          onClose={() => setSelectedProgram(null)}
        />
      </div>
    </section>
  );
}
