/* eslint-disable react/no-unescaped-entities */
import CollegeBenefits from "@/components/partnerships/CollegeBenefits";

export const metadata = {
  title: "College Partnerships | InteractUp",
  description:
    "Explore institutional collaboration opportunities with InteractUp.",
};

export default function CollegesPage() {
  return (
    <main>
      <section className="bg-[#f5f1e7] px-5 py-16 text-center sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          For institutions
        </p>

        <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-black leading-tight sm:text-7xl">
          Make your campus a place of possibilities.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-black/65">
          Explore opportunities for campus competitions, research
          integration, internships and collaborative experiences.
        </p>
      </section>

      <CollegeBenefits />

      <section className="bg-black px-5 py-14 text-center text-white">
        <h2 className="text-3xl font-black sm:text-4xl">
          Let's build campus opportunities together.
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-white/65">
          Visit the official InteractUp website to find its current
          partnership and contact information.
        </p>
        <a
          href="https://interactup.in/"
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex rounded-full bg-white px-7 py-3 font-semibold text-black transition hover:bg-blue-100"
        >
          Visit official website ↗
        </a>
      </section>
    </main>
  );
}
