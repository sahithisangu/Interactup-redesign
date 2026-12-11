/* eslint-disable react/no-unescaped-entities */
import { Mic2, Network, Users, Waypoints } from "lucide-react";
export interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  note?: string;
}

const icons = [Users, Network, Mic2, Waypoints];

export function ImpactStrip({ metrics = [] }: { metrics?: ImpactMetric[] }) {
  const labels = ["Community members", "Campus reach", "Speaking showcases", "Live project impact"];
  return (
    <section aria-labelledby="impact-heading" className="bg-blue px-4 py-16 text-white sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-yellow">More than a network</p>
            <h2 id="impact-heading" className="mt-4 font-display text-4xl font-extrabold uppercase leading-[.98] tracking-tight sm:text-5xl">Good things<br />happen when<br /><span className="text-yellow">we connect.</span></h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/75">A community's impact should be measured with real stories and verified numbers.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {labels.map((label, index) => {
              const Icon = icons[index];
              const metric = metrics.find((item) => item.label.toLowerCase() === label.toLowerCase());
              return (
                <div key={label} className="rounded-[1.5rem] border border-white/20 bg-white/10 p-5 sm:p-6">
                  <Icon size={22} className="text-yellow" />
                  <p className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">{metric?.value ?? "—"}</p>
                  <p className="mt-1 text-xs font-bold leading-5 text-white/75 sm:text-sm">{label}</p>
                  {metric?.note && <p className="mt-2 text-[11px] text-white/55">{metric.note}</p>}
                </div>
              );
            })}
          </div>
        </div>
        {!metrics.length && <p className="mt-5 text-right text-[11px] text-white/55">Impact figures pending official verification.</p>}
      </div>
    </section>
  );
}