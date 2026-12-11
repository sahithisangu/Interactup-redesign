
import CircleQuiz from "@/components/practice/CircleQuiz";
import StreakLadder from "@/components/practice/StreakLadder";
import SpeakBooth from "@/components/practice/SpeakBooth";

export const metadata = {
  title: "Practice & Discover | InteractUp",
  description:
    "Practise speaking, discover initiatives and track your demo progress.",
};

export default function PracticePage() {
  return (
    <main>
      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">Discover your direction</p>
          <h1 className="display-heading">
            Practice your <span className="text-purple">voice.</span>
          </h1>
          <p className="section-copy">
            Explore your interests, practise expressing yourself
            and track your demo progress.
          </p>
        </div>
      </section>

      <SpeakBooth />
      <CircleQuiz />
      <StreakLadder />
    </main>
  );
}
