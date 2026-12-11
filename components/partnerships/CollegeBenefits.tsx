
import { collegeBenefits } from "@/data/partnerships";

export default function CollegeBenefits() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          Institutional partnerships
        </p>

        <h2 className="mt-4 text-3xl font-black sm:text-5xl">
          Bring opportunities to your campus.
        </h2>

        <p className="mt-5 text-lg leading-8 text-black/65">
          Explore collaboration areas designed to connect students,
          institutions and practical experiences.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {collegeBenefits.map((benefit) => (
          <article
            key={benefit.id}
            className="rounded-3xl border border-black/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="text-sm font-bold text-blue-700">
              0{benefit.id}
            </span>

            <h3 className="mt-5 text-xl font-black">
              {benefit.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-black/65">
              {benefit.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
