/* eslint-disable react/no-unescaped-entities */
import { projectTracks } from "@/data/partnerships";

export default function LiveProjects() {
  return (
    <section className="bg-[#f3efe5] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          Corporate collaboration
        </p>

        <h2 className="mt-4 max-w-3xl text-3xl font-black sm:text-5xl">
          Learn by working on real-world challenges.
        </h2>

        <p className="mt-5 max-w-2xl leading-7 text-black/65">
          InteractUp's live project ecosystem includes audit,
          research, campus activation and corporate collaboration tracks.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projectTracks.map((track) => (
            <article
              key={track.id}
              className="rounded-3xl bg-white p-6"
            >
              <span className="text-sm font-bold text-blue-700">
                TRACK 0{track.id}
              </span>

              <h3 className="mt-5 text-xl font-black">
                {track.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-black/65">
                {track.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
