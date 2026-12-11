
"use client";

import { programCategories } from "@/data/programs";

type FilterBarProps = {
  search: string;
  category: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
};

export default function FilterBar({
  search,
  category,
  onSearchChange,
  onCategoryChange,
}: FilterBarProps) {
  const categories = ["All", ...programCategories];

  return (
    <div className="space-y-5">
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search initiatives..."
        aria-label="Search programmes"
        className="w-full rounded-2xl border border-ink/15 bg-surface px-5 py-4 text-ink outline-none transition placeholder:text-ink/40 focus:border-blue"
      />

      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onCategoryChange(item)}
            aria-pressed={category === item}
            className={`rounded-full border px-4 py-2.5 text-sm font-bold transition ${
              category === item
                ? "border-blue bg-blue text-white"
                : "border-ink/15 bg-surface text-ink hover:border-blue hover:text-blue"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
