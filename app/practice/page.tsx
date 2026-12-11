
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
      <section className="bg-[color:var(--page-bg)] px-5 py-12 text-center text-[color:var(--ink)] sm:py-16">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          Discover your direction
        </p>

        <h1 className="mt-4 text-4xl font-black sm:text-6xl">
          Practice your voice.
        </h1>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-[color:var(--muted)]">
          Explore your interests, practise expressing yourself
          and track your demo progress.
        </p>
      </section>

      <SpeakBooth />
      <CircleQuiz />
      <StreakLadder />
    </main>
  );
}
