
import EventGallery from "@/components/community/EventGallery";
import Announcements from "@/components/community/Announcements";

export const metadata = {
  title: "Community | InteractUp",
  description:
    "Explore InteractUp community events, speaking experiences and updates.",
};

export default function CommunityPage() {
  return (
    <main>
      <section className="bg-[#f5f1e7] px-5 py-16 text-center sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          The people make the movement
        </p>

        <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-black leading-tight sm:text-7xl">
          One community.
          <br />
          A thousand possibilities.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-black/65">
          From speaking battles to professional meetups, discover
          experiences that bring the InteractUp community together.
        </p>
      </section>

      <EventGallery />
      <Announcements />
    </main>
  );
}
