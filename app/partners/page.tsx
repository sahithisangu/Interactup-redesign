
import LiveProjects from "@/components/partnerships/LiveProjects";

export const metadata = {
  title: "Corporate Partnerships | InteractUp",
  description:
    "Explore corporate collaborations and live project tracks with InteractUp.",
};

export default function PartnersPage() {
  return (
    <main>
      <section className="bg-[#f5f1e7] px-5 py-16 text-center sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          For organisations
        </p>

        <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-black leading-tight sm:text-7xl">
          Connect industry with young talent.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-black/65">
          Explore collaboration areas across audits, research,
          campus activation and competitions.
        </p>
      </section>

      <LiveProjects />

      <section className="bg-black px-5 py-14 text-center text-white">
        <h2 className="text-3xl font-black sm:text-4xl">
          Interested in collaborating?
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-white/65">
          Explore official InteractUp channels for current
          corporate partnership enquiries.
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
