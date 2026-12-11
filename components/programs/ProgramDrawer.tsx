
"use client";

import type { Program } from "@/data/programs";
import { Drawer } from "@/components/ui/Drawer";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

type ProgramDrawerProps = {
  program: Program | null;
  onClose: () => void;
};

export default function ProgramDrawer({
  program,
  onClose,
}: ProgramDrawerProps) {
  return (
    <Drawer
      open={!!program}
      onClose={onClose}
      title={program?.name ?? "Programme details"}
    >
      {program && (
        <div className="overflow-y-auto pb-6">
          <Badge tone="blue">{program.category}</Badge>

          <h3 className="mt-6 font-display text-3xl font-extrabold leading-tight">
            {program.name}
          </h3>

          <p className="mt-5 text-sm leading-7 text-ink/70">
            {program.description}
          </p>

          <div className="mt-9">
            <h4 className="font-display text-lg font-extrabold">
              What you can explore
            </h4>

            <ul className="mt-4 space-y-3">
              {program.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm leading-6">
                  <span className="font-bold text-blue">→</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h4 className="font-display text-lg font-extrabold">
              Who is it for?
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {program.audience.map((audience) => (
                <Badge key={audience} tone="neutral">
                  {audience}
                </Badge>
              ))}
            </div>
          </div>

          <Card tone="yellow" className="mt-8">
            <p className="text-xs font-bold uppercase tracking-wider">
              Programme format
            </p>
            <p className="mt-2 font-display text-xl font-extrabold">
              {program.format}
            </p>
          </Card>
        </div>
      )}
    </Drawer>
  );
}
