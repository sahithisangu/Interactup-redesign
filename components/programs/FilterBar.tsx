
"use client";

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
  const categories = [
    "All",
    "Soft Skills & Stage",
    "Hard Skills & Careers",
    "Execution & Startups",
    "Wellness & Global",
  ];

  return (
    <div className="flex flex-col gap-4">
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search initiatives..."
        aria-label="Search programmes"
        className="w-full rounded-2xl border border-[color:var(--border-subtle)] bg-[color:var(--surface)] px-5 py-4 text-base text-[color:var(--ink)] outline-none transition placeholder:text-[color:var(--muted)] focus:border-blue-600"
      />

      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onCategoryChange(item)}
            aria-pressed={category === item}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              category === item
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-[color:var(--border-subtle)] bg-[color:var(--surface)] text-[color:var(--ink)] hover:border-blue-600"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
