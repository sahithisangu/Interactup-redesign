
"use client";

import { useState } from "react";
import {
  getQuizRecommendations,
  quizQuestions,
} from "@/lib/quiz";
import type { QuizAnswers } from "@/lib/quiz";
import type { Program } from "@/data/programs";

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
      <section className="mx-auto max-w-4xl px-5 py-16 text-ink sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
          Your Circle Quiz results
        </p>

        <h1 className="mt-4 text-4xl font-black text-ink sm:text-5xl">
          Your next chapter starts here.
        </h1>

        <p className="mt-4 text-[var(--muted)]">
          Based on your answers, these initiatives may be a good place to start.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {results.map((program, index) => (
            <article
              key={program.id}
              className="rounded-3xl border border-[var(--border-subtle)] bg-surface p-6 text-ink"
            >
              <span className="text-xs font-bold uppercase text-blue-700 dark:text-blue-400">
                Match {index + 1}
              </span>
              <h2 className="mt-4 text-xl font-black text-ink">
                {program.name}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {program.description}
              </p>
              <p className="mt-4 text-xs font-semibold text-[var(--muted)]">
                {program.category}
              </p>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={resetQuiz}
          className="mt-8 rounded-full bg-black px-7 py-3 font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          Retake quiz
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 text-ink sm:px-8">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
          Circle Quiz
        </p>
        <p className="text-sm text-[var(--muted)]">
          Question {step + 1} of {quizQuestions.length}
        </p>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
        <div
          className="h-full rounded-full bg-blue-600 transition-all"
          style={{
            width: `${((step + 1) / quizQuestions.length) * 100}%`,
          }}
        />
      </div>

      <h1 className="mt-10 text-3xl font-black text-ink sm:text-5xl">
        {question.title}
      </h1>

      <p className="mt-4 text-[var(--muted)]">
        {question.subtitle}
      </p>

      <div className="mt-8 grid gap-3">
        {question.options.map((option) => (
          <button
            key={`${option.label}-${option.value}`}
            type="button"
            onClick={() => chooseAnswer(option.value)}
            aria-pressed={currentValue === option.value}
            className={`rounded-2xl border p-5 text-left font-medium text-ink transition ${
              currentValue === option.value
                ? "border-blue-600 bg-blue-50 dark:border-blue-400 dark:bg-blue-950/40"
                : "border-[var(--border-subtle)] bg-surface hover:border-blue-500 dark:hover:border-blue-400"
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
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((previous) => previous - 1)}
          className="rounded-full border border-[var(--border-subtle)] px-6 py-3 font-semibold text-ink disabled:opacity-30"
        >
          Previous
        </button>

        <button
          type="button"
          disabled={!currentValue}
          onClick={nextStep}
          className="rounded-full bg-black px-7 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-30 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          {step === quizQuestions.length - 1 ? "See my results" : "Next"}
        </button>
      </div>
    </section>
  );
}
