
import LiveProjects from "@/components/partnerships/LiveProjects";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Corporate Partnerships | InteractUp",
  description:
    "Explore corporate collaborations and live project tracks with InteractUp.",
};

export default function PartnersPage() {
  return (
    <main>
      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">For organisations</p>
          <h1 className="display-heading max-w-5xl">
            Connect industry <span className="text-purple">with young talent.</span>
          </h1>
          <p className="section-copy">
            Explore collaboration areas across audits, research,
            campus activation and competitions.
          </p>
        </div>
      </section>

      <LiveProjects />

      <section className="section-wrap bg-teal">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Interested in collaborating?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-ink/75">
            Explore official InteractUp channels for current
            corporate partnership enquiries.
          </p>
          <Button
            href="https://interactup.in/"
            className="mt-7"
            target="_blank"
            rel="noreferrer"
          >
            Visit official website
          </Button>
        </div>
      </section>
    </main>
  );
}
