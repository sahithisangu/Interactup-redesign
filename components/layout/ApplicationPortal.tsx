import { ArrowUpRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export interface ApplicationEntry {
  id: string;
  title: string;
  description: string;
  href: string;
  type?: "Free" | "Paid";
  status?: string;
}

export interface ApplicationPortalProps {
  entries: ApplicationEntry[];
  title?: string;
  description?: string;
}

export function ApplicationPortal({
  entries,
  title = "Find your next opportunity",
  description = "Explore application destinations shared by InteractUp."
}: ApplicationPortalProps) {
  return (
    <section className="rounded-[2rem] bg-purple p-6 text-white md:p-9">
      <div className="mb-7 flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-yellow text-ink"><Sparkles size={21} /></span>
        <div>
          <h2 className="font-display text-2xl font-bold">{title}</h2>
          <p className="mt-1 max-w-xl text-sm text-white/75">{description}</p>
        </div>
      </div>
      {entries.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {entries.map((entry) => (
            <article key={entry.id} className="rounded-2xl bg-white p-5 text-ink">
              <div className="mb-3 flex flex-wrap gap-2">
                {entry.type && <Badge tone={entry.type === "Paid" ? "pink" : "teal"}>{entry.type}</Badge>}
                {entry.status && <Badge>{entry.status}</Badge>}
              </div>
              <h3 className="text-lg font-extrabold">{entry.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/65">{entry.description}</p>
              <a
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View application for ${entry.title} (opens in a new tab)`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-blue hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
            >
              View application <ArrowUpRight size={16} />
            </a>
            </article>))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/40 p-6 text-sm text-white/80">
          Application listings will appear here when verified entries are supplied.
        </div>
      )}
      <div className="mt-6">
        <Button href="/programs" variant="secondary">
        Explore programs
        </Button>
      </div>
    </section>
  );
}