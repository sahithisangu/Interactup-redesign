
import CollegeBenefits from "@/components/partnerships/CollegeBenefits";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "College Partnerships | InteractUp",
  description:
    "Explore institutional collaboration opportunities with InteractUp.",
};

export default function CollegesPage() {
  return (
    <main>
      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">For institutions</p>
          <h1 className="display-heading max-w-5xl">
            Make your campus{" "}
            <span className="text-blue">a place of possibilities.</span>
          </h1>
          <p className="section-copy">
            Explore opportunities for campus competitions, research
            integration, internships and collaborative experiences.
          </p>
        </div>
      </section>

      <CollegeBenefits />

      <section className="section-wrap bg-yellow">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Let&apos;s build campus opportunities together.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-ink/75">
            Visit the official InteractUp website to find its current
            partnership and contact information.
          </p>
          <Button
            href="https://interactup.in/"
            variant="primary"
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
