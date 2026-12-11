
"use client";

import { useState } from "react";
import { getQuizRecommendations, quizQuestions } from "@/lib/quiz";
import type { QuizAnswers } from "@/lib/quiz";
import type { Program } from "@/data/programs";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const initialAnswers: QuizAnswers = {
  audience: "",
  goal: "",
  preference: "",
};

export default function CircleQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(initialAnswers);
  const [results, setResults] = useState<Program[] | null>(null);

  const question = quizQuestions[step];
  const currentValue = answers[question.id as keyof QuizAnswers];

  function chooseAnswer(value: string) {
    setAnswers((previous) => ({
      ...previous,
      [question.id]: value,
    }));
  }

  function nextStep() {
    if (!currentValue) return;

    if (step < quizQuestions.length - 1) {
      setStep((previous) => previous + 1);
      return;
    }

    setResults(getQuizRecommendations(answers));
  }

  function resetQuiz() {
    setStep(0);
    setAnswers(initialAnswers);
    setResults(null);
  }

  if (results) {
    return (
      <section className="section-wrap">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow">Your Circle Quiz results</p>
          <h2 className="display-heading">
            Your next chapter <span className="text-blue">starts here.</span>
          </h2>
          <p className="section-copy">
            Based on your answers, these initiatives may be a good place to start.
          </p>

          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {results.map((program, index) => (
              <Card key={program.id} hoverable className="flex flex-col">
                <Badge tone="blue">Match {index + 1}</Badge>
                <h3 className="mt-5 font-display text-xl font-extrabold">
                  {program.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-ink/65">
                  {program.description}
                </p>
                <p className="mt-4 text-xs font-bold text-purple">
                  {program.category}
                </p>
              </Card>
            ))}
          </div>

          <Button className="mt-8" onClick={resetQuiz}>
            Retake quiz
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="section-wrap">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow">Circle Quiz</p>
          <Badge tone="purple">
            Question {step + 1} of {quizQuestions.length}
          </Badge>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full rounded-full bg-blue transition-all"
            style={{ width: `${((step + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>

        <h2 className="mt-10 font-display text-3xl font-extrabold sm:text-4xl">
          {question.title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-ink/60">
          {question.subtitle}
        </p>

        <div className="mt-8 grid gap-3">
          {question.options.map((option) => (
            <button
              key={`${option.label}-${option.value}`}
              type="button"
              onClick={() => chooseAnswer(option.value)}
              aria-pressed={currentValue === option.value}
              className={`rounded-2xl border p-5 text-left font-semibold transition ${
                currentValue === option.value
                  ? "border-blue bg-blue/10 text-blue"
                  : "border-ink/15 bg-surface text-ink hover:border-blue"
              }`}
            >
              <span className="flex items-center justify-between gap-4">
                {option.label}
                <span>{currentValue === option.value ? "✓" : "○"}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-3">
          <Button
            variant="outline"
            disabled={step === 0}
            onClick={() => setStep((previous) => previous - 1)}
          >
            Previous
          </Button>

          <Button disabled={!currentValue} onClick={nextStep}>
            {step === quizQuestions.length - 1 ? "See my results" : "Next"}
          </Button>
        </div>
      </div>
    </section>
  );
}
