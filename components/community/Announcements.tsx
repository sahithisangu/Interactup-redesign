
import { announcements } from "@/data/announcements";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function Announcements() {
  return (
    <section className="section-wrap bg-yellow/15">
      <div className="mx-auto max-w-7xl">
        <div className="section-heading">
          <p className="eyebrow">From the community</p>
          <h2 className="display-heading">
            Updates & <span className="text-blue">announcements.</span>
          </h2>
          <p className="section-copy">
            Previously published community updates. Check official
            InteractUp channels for current announcements.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {announcements.map((announcement, index) => (
            <Card
              key={announcement.id}
              tone={index === 0 ? "blue" : index === 1 ? "pink" : "white"}
              hoverable
            >
              <div className="flex items-center justify-between gap-3">
                <Badge tone={index === 0 ? "yellow" : "neutral"}>
                  {announcement.tag}
                </Badge>
                <span className="text-xs font-semibold opacity-65">
                  {announcement.date}
                </span>
              </div>

              <h3 className="mt-7 font-display text-2xl font-extrabold">
                {announcement.title}
              </h3>

              <p className="mt-3 text-sm leading-7 opacity-75">
                {announcement.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
