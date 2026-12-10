
export const streakLevels = [
  "Bronze 2",
  "Bronze 1",
  "Silver 2",
  "Silver 1",
  "Gold 2",
  "Gold 1",
];

export type StreakState = {
  levelIndex: number;
  streak: number;
  wins: number;
  losses: number;
  completed: boolean;
};

export const initialStreakState: StreakState = {
  levelIndex: 0,
  streak: 0,
  wins: 0,
  losses: 0,
  completed: false,
};

export function recordWin(state: StreakState): StreakState {
  if (state.completed) return state;

  const nextIndex = Math.min(
    state.levelIndex + 1,
    streakLevels.length - 1
  );

  return {
    ...state,
    levelIndex: nextIndex,
    streak: state.streak + 1,
    wins: state.wins + 1,
    completed: nextIndex === streakLevels.length - 1,
  };
}

export function recordLoss(state: StreakState): StreakState {
  return {
    ...state,
    streak: 0,
    losses: state.losses + 1,
  };
}
