
"use client";

import type { Program } from "@/data/programs";

type ProgramDrawerProps = {
  program: Program | null;
  onClose: () => void;
};

export default function ProgramDrawer({
  program,
  onClose,
}: ProgramDrawerProps) {
  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      onMouseDown={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="program-drawer-title"
        onMouseDown={(event) => event.stopPropagation()}
        className="h-full w-full max-w-xl overflow-y-auto bg-[#fffdf7] p-6 shadow-2xl sm:p-10"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-blue-800">
            {program.category}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close programme details"
            className="rounded-full border border-black/20 px-4 py-2 text-sm hover:bg-black hover:text-white"
          >
            Close
          </button>
        </div>

        <div className="mt-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-black/50">
            Explore the ecosystem
          </p>

          <h2
            id="program-drawer-title"
            className="mt-4 text-4xl font-black leading-tight sm:text-5xl"
          >
            {program.name}
          </h2>

          <p className="mt-6 text-lg leading-8 text-black/70">
            {program.description}
          </p>
        </div>

        <div className="mt-10">
          <h3 className="text-xl font-bold">What you can explore</h3>

          <ul className="mt-4 space-y-3">
            {program.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-black/75">
                <span className="font-bold text-blue-700">→</span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <h3 className="text-xl font-bold">Who is it for?</h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {program.audience.map((audience) => (
              <span
                key={audience}
                className="rounded-full border border-black/15 px-4 py-2 text-sm"
              >
                {audience}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-black p-6 text-white">
          <p className="text-sm text-white/60">Programme format</p>
          <p className="mt-2 text-xl font-bold">{program.format}</p>
        </div>
      </section>
    </div>
  );
}
