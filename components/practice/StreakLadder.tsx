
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
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const STORAGE_KEY = "interactup-streak-demo";

export default function StreakLadder() {
  const [state, setState] = useState<StreakState>(initialStreakState);
  const [loaded, setLoaded] = useState(false);
  const [activity, setActivity] = useState<string[]>([]);

  useEffect(() => {
    const saved = readStorage<StreakState>(STORAGE_KEY, initialStreakState);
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
    <section className="section-wrap">
      <div className="mx-auto max-w-5xl">
        <p className="eyebrow">Streak Ladder</p>
        <h2 className="display-heading">
          Progress is built <span className="text-teal">one step at a time.</span>
        </h2>
        <p className="section-copy">
          Try the progress simulator. Record wins and losses to see
          how your demo ladder changes.
        </p>

        <Card tone="purple" className="mt-9">
          <Badge tone="yellow">Current level</Badge>
          <h3 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
            {currentLevel}
          </h3>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { label: "Current streak", value: state.streak },
              { label: "Wins", value: state.wins },
              { label: "Losses", value: state.losses },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/10 p-4">
                <p className="text-xs text-white/65">{item.label}</p>
                <p className="mt-2 font-display text-3xl font-extrabold">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9">
            <p className="mb-4 text-sm font-bold text-white/75">Your ladder</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {streakLevels.map((level, index) => {
                const isCompleted = index < state.levelIndex;
                const isCurrent = index === state.levelIndex;

                return (
                  <div
                    key={level}
                    className={`rounded-2xl border p-4 ${
                      isCompleted
                        ? "border-teal bg-teal/20"
                        : isCurrent
                          ? "border-yellow bg-yellow/20"
                          : "border-white/15 bg-white/5"
                    }`}
                  >
                    <p className="text-xs text-white/65">LEVEL {index + 1}</p>
                    <p className="mt-2 font-bold">{level}</p>
                    <p className="mt-2 text-xs text-white/65">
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
            <p className="mt-6 rounded-xl bg-teal/20 p-4 font-semibold text-white">
              You have reached the final demo level!
            </p>
          )}
        </Card>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={handleWin} disabled={state.completed}>
            Record a win
          </Button>
          <Button variant="outline" onClick={handleLoss}>
            Record a loss
          </Button>
          <Button variant="ghost" onClick={handleReset}>
            Reset demo
          </Button>
        </div>

        <Card className="mt-8">
          <h3 className="font-display text-xl font-extrabold">Recent activity</h3>

          {activity.length === 0 ? (
            <p className="mt-3 text-sm text-ink/55">
              Your demo activity will appear here.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {activity.slice(0, 5).map((item, index) => (
                <li key={`${item}-${index}`} className="text-sm text-ink/65">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </Card>

        <p className="mt-5 text-xs leading-6 text-ink/50">
          Demonstration only. Progress is stored locally in this browser
          and is not connected to an official InteractUp account or
          certification system.
        </p>
      </div>
    </section>
  );
}
