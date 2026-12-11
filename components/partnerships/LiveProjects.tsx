
import { projectTracks } from "@/data/partnerships";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function LiveProjects() {
  const tones = ["purple", "blue", "teal", "yellow", "pink", "white"] as const;

  return (
    <section className="section-wrap bg-purple/5">
      <div className="mx-auto max-w-7xl">
        <div className="section-heading">
          <p className="eyebrow">Corporate collaboration</p>
          <h2 className="display-heading">
            Learn by working on{" "}
            <span className="text-purple">real challenges.</span>
          </h2>
          <p className="section-copy">
            InteractUp&apos;s live project ecosystem includes audit,
            research, campus activation and corporate collaboration tracks.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projectTracks.map((track, index) => (
            <Card
              key={track.id}
              tone={tones[index]}
              hoverable
              className="min-h-[230px]"
            >
              <Badge tone="neutral">Track 0{track.id}</Badge>
              <h3 className="mt-7 font-display text-2xl font-extrabold">
                {track.title}
              </h3>
              <p className="mt-3 text-sm leading-7 opacity-75">
                {track.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
