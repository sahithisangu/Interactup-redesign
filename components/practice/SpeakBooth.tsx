
"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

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
    <section className="section-wrap bg-purple text-white">
      <div className="mx-auto max-w-6xl">
        <Badge tone="yellow">Speak Booth</Badge>

        <h2 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">
          Your voice deserves to be heard.
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-white/75">
          Pick a prompt, prepare your thoughts and speak for
          30 seconds. No pressure. Just practice.
        </p>

        <div className="mt-9 grid gap-5 md:grid-cols-[1.3fr_0.7fr]">
          <Card tone="white" className="text-ink">
            <Badge tone="purple">Your speaking prompt</Badge>
            <h3 className="mt-7 font-display text-2xl font-extrabold leading-relaxed sm:text-3xl">
              {prompt}
            </h3>
            <Button
              variant="outline"
              className="mt-8"
              onClick={newPrompt}
              disabled={active}
            >
              Generate another prompt
            </Button>
          </Card>

          <Card tone="blue" className="flex flex-col items-center justify-center text-center">
            <p className="text-sm font-bold text-white/75">Time remaining</p>

            <div
              className="mt-5 flex size-40 items-center justify-center rounded-full border-[7px] border-yellow"
              aria-live="polite"
              aria-label={`${secondsLeft} seconds remaining`}
            >
              <span className="font-display text-5xl font-extrabold tabular-nums">
                {secondsLeft}
              </span>
            </div>

            <p className="mt-5 text-sm text-white/75">
              {active
                ? "Your speaking challenge is running."
                : completed
                  ? "Challenge completed."
                  : "Ready when you are."}
            </p>

            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-yellow transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            {!active && !completed && (
              <Button
                variant="secondary"
                className="mt-7 w-full"
                onClick={startChallenge}
              >
                Start 30-second challenge
              </Button>
            )}

            {active && (
              <Button
                variant="secondary"
                className="mt-7 w-full"
                onClick={finishChallenge}
              >
                Finish challenge
              </Button>
            )}

            {completed && (
              <Button
                variant="secondary"
                className="mt-7 w-full"
                onClick={startChallenge}
              >
                Try again
              </Button>
            )}
          </Card>
        </div>

        <p className="mt-5 text-xs leading-6 text-white/60">
          Timer-based practice demo. It does not record audio,
          evaluate speech or generate an official performance score.
        </p>
      </div>
    </section>
  );
}
