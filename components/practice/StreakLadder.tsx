
"use client";

import { useEffect, useState } from "react";
import {
  initialStreakState,
  recordLoss,
  recordWin,
  streakLevels,
} from "@/lib/streak";
import type { StreakState } from "@/lib/streak";
import { readStorage, writeStorage } from "@/lib/storage";

const STORAGE_KEY = "interactup-streak-demo";

export default function StreakLadder() {
  const [state, setState] = useState<StreakState>(initialStreakState);
  const [loaded, setLoaded] = useState(false);
  const [activity, setActivity] = useState<string[]>([]);

  useEffect(() => {
    const saved = readStorage<StreakState>(
      STORAGE_KEY,
      initialStreakState
    );
    setState(saved);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) writeStorage(STORAGE_KEY, state);
  }, [state, loaded]);

  function handleWin() {
    if (state.completed) return;
    setState((previous) => recordWin(previous));
    setActivity((previous) => [
      "You recorded a win. Your ladder moved forward.",
      ...previous,
    ]);
  }

  function handleLoss() {
    setState((previous) => recordLoss(previous));
    setActivity((previous) => [
      "A loss was recorded. Your current level is saved.",
      ...previous,
    ]);
  }

  function handleReset() {
    setState(initialStreakState);
    setActivity(["Your demo progress has been reset."]);
  }

  const currentLevel = streakLevels[state.levelIndex];

  return (
    <section className="mx-auto max-w-5xl px-5 py-16 text-ink sm:px-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
          Streak Ladder
        </p>

        <h1 className="mt-4 text-4xl font-black text-ink sm:text-5xl">
          Progress is built one step at a time.
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">
          Try the progress simulator. Record wins and losses to see
          how your demo ladder changes.
        </p>
      </div>

      <div className="mt-9 rounded-3xl bg-[#19152b] p-7 text-white sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-white/60">
          Current level
        </p>

        <h2 className="mt-3 text-4xl font-black sm:text-5xl">
          {currentLevel}
        </h2>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            ["Current streak", state.streak],
            ["Wins", state.wins],
            ["Losses", state.losses],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-white/60">{label}</p>
              <p className="mt-2 text-3xl font-black">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-9">
          <p className="mb-4 text-sm font-semibold text-white/70">
            Your ladder
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {streakLevels.map((level, index) => {
              const isCompleted = index < state.levelIndex;
              const isCurrent = index === state.levelIndex;

              return (
                <div
                  key={level}
                  className={`rounded-2xl border p-4 ${
                    isCompleted
                      ? "border-teal-300 bg-teal-300/15"
                      : isCurrent
                        ? "border-yellow-300 bg-yellow-300/15"
                        : "border-white/15 bg-white/5"
                  }`}
                >
                  <p className="text-xs text-white/60">
                    LEVEL {index + 1}
                  </p>
                  <p className="mt-2 font-bold">{level}</p>
                  <p className="mt-2 text-xs text-white/60">
                    {isCompleted
                      ? "Completed"
                      : isCurrent
                        ? "Current level"
                        : "Locked"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {state.completed && (
          <p className="mt-6 rounded-xl bg-teal-300/15 p-4 font-semibold text-teal-200">
            You have reached the final demo level!
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleWin}
          disabled={state.completed}
          className="rounded-full bg-blue-700 px-7 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-40"
        >
          Record a win
        </button>

        <button
          type="button"
          onClick={handleLoss}
          className="rounded-full border border-[var(--border-subtle)] px-7 py-3 font-semibold text-ink hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
        >
          Record a loss
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-full border border-[var(--border-subtle)] px-7 py-3 font-semibold text-ink hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
        >
          Reset demo
        </button>
      </div>

      <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-surface p-6">
        <h3 className="font-bold text-ink">Recent activity</h3>

        {activity.length === 0 ? (
          <p className="mt-3 text-sm text-[var(--muted)]">
            Your demo activity will appear here.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {activity.slice(0, 5).map((item, index) => (
              <li
                key={`${item}-${index}`}
                className="text-sm text-[var(--muted)]"
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-5 text-xs leading-6 text-[var(--muted)]">
        Demonstration only. Progress is stored locally in this browser
        and is not connected to an official InteractUp account or
        certification system.
      </p>
    </section>
  );
}
