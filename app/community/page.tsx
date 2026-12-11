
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
      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">The people make the movement</p>
          <h1 className="display-heading max-w-5xl">
            One community.
            <br />
            <span className="text-purple">A thousand possibilities.</span>
          </h1>
          <p className="section-copy">
            From speaking battles to professional meetups, discover
            experiences that bring the InteractUp community together.
          </p>
        </div>
      </section>
      <EventGallery />
      <Announcements />
    </main>
  );
}
