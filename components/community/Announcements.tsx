
import { announcements } from "@/data/announcements";

export default function Announcements() {
  return (
    <section className="bg-[#f3efe5] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          From the community
        </p>

        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-black sm:text-5xl">
            Updates & announcements.
          </h2>
          <p className="max-w-md text-sm leading-6 text-black/60">
            Previously published community updates. Check official
            InteractUp channels for current announcements.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {announcements.map((announcement) => (
            <article
              key={announcement.id}
              className="rounded-3xl bg-white p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                  {announcement.tag}
                </span>
                <span className="text-xs text-black/50">
                  {announcement.date}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-black">
                {announcement.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-black/65">
                {announcement.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
