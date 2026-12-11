
import { collegeBenefits } from "@/data/partnerships";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function CollegeBenefits() {
  const tones = ["blue", "yellow", "teal", "pink", "purple", "cream", "white"] as const;

  return (
    <section className="section-wrap">
      <div className="mx-auto max-w-7xl">
        <div className="section-heading">
          <p className="eyebrow">Institutional partnerships</p>
          <h2 className="display-heading">
            Bring opportunities <span className="text-blue">to your campus.</span>
          </h2>
          <p className="section-copy">
            Explore collaboration areas designed to connect students,
            institutions and practical experiences.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {collegeBenefits.map((benefit, index) => (
            <Card
              key={benefit.id}
              tone={tones[index]}
              hoverable
              className="min-h-[230px]"
            >
              <Badge tone="neutral">0{benefit.id}</Badge>
              <h3 className="mt-7 font-display text-2xl font-extrabold">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-7 opacity-75">
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
