
"use client";

import { useEffect, useState } from "react";

const prompts = [
  "If you could change one thing about your college, what would it be?",
  "Does confidence matter more than knowledge?",
  "Describe a skill every student should learn.",
  "What does leadership mean to you?",
  "Should failure be celebrated?",
  "If you could start a community, what would it focus on?",
  "Is social media helping young people communicate?",
  "Describe a moment when you stepped outside your comfort zone.",
];

const DURATION = 30;

export default function SpeakBooth() {
  const [prompt, setPrompt] = useState(prompts[0]);
  const [secondsLeft, setSecondsLeft] = useState(DURATION);
  const [active, setActive] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!active) return;

    if (secondsLeft <= 0) {
      setActive(false);
      setCompleted(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((previous) => previous - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [active, secondsLeft]);

  function startChallenge() {
    setSecondsLeft(DURATION);
    setCompleted(false);
    setActive(true);
  }

  function finishChallenge() {
    setActive(false);
    setCompleted(true);
  }

  function newPrompt() {
    const choices = prompts.filter((item) => item !== prompt);
    const nextPrompt = choices[Math.floor(Math.random() * choices.length)];

    setPrompt(nextPrompt);
    setSecondsLeft(DURATION);
    setActive(false);
    setCompleted(false);
  }

  const progress = ((DURATION - secondsLeft) / DURATION) * 100;

  return (
    <section className="bg-[#19152b] px-5 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a99aff]">
          Speak Booth
        </p>

        <h2 className="mt-4 text-4xl font-black sm:text-5xl">
          Your voice deserves to be heard.
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-white/65">
          Pick a prompt, prepare your thoughts and speak for
          30 seconds. No pressure. Just practice.
        </p>

        <div className="mt-9 grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#a99aff]">
              Your speaking prompt
            </p>

            <h3 className="mt-5 text-2xl font-bold leading-relaxed sm:text-3xl">
              {prompt}
            </h3>

            <button
              type="button"
              onClick={newPrompt}
              disabled={active}
              className="mt-7 text-sm font-semibold text-[#a99aff] underline underline-offset-4 disabled:opacity-40"
            >
              Generate another prompt
            </button>
          </div>

          <div className="flex flex-col items-center justify-center rounded-3xl bg-[#27213f] p-7 text-center">
            <p className="text-sm font-semibold text-white/60">
              Time remaining
            </p>

            <div
              className="mt-5 flex size-40 items-center justify-center rounded-full border-[7px] border-[#a99aff]"
              aria-live="polite"
              aria-label={`${secondsLeft} seconds remaining`}
            >
              <span className="text-5xl font-black tabular-nums">
                {secondsLeft}
              </span>
            </div>

            <p className="mt-5 text-sm text-white/60">
              {active
                ? "Your speaking challenge is running."
                : completed
                  ? "Challenge completed."
                  : "Ready when you are."}
            </p>

            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#a99aff] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            {!active && !completed && (
              <button
                type="button"
                onClick={startChallenge}
                className="mt-7 w-full rounded-full bg-[#a99aff] px-6 py-3 font-bold text-[#19152b] hover:bg-white"
              >
                Start 30-second challenge
              </button>
            )}

            {active && (
              <button
                type="button"
                onClick={finishChallenge}
                className="mt-7 w-full rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white/10"
              >
                Finish challenge
              </button>
            )}

            {completed && (
              <button
                type="button"
                onClick={startChallenge}
                className="mt-7 w-full rounded-full bg-[#a99aff] px-6 py-3 font-bold text-[#19152b] hover:bg-white"
              >
                Try again
              </button>
            )}
          </div>
        </div>

        <p className="mt-5 text-xs leading-6 text-white/45">
          Timer-based practice demo. It does not record audio,
          evaluate speech or generate an official performance score.
        </p>
      </div>
    </section>
  );
}
