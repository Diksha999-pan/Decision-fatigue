// src/constants/fatigueConfig.js

export const FATIGUE_LEVELS = {
  LOW: {
    label: "Low",
    range: [0, 33],
    color: "#4ade80",
    bgColor: "#052e16",
    emoji: "🌿",
    description: "Your mind is fresh. Decision-making capacity is strong.",
    advice: "Great mental hygiene! Keep up the balanced routine.",
  },
  MEDIUM: {
    label: "Medium",
    range: [34, 66],
    color: "#facc15",
    bgColor: "#1c1917",
    emoji: "⚡",
    description: "Moderate cognitive load. Some decisions may feel draining.",
    advice: "Take short breaks. Batch similar decisions together.",
  },
  HIGH: {
    label: "High",
    range: [67, 100],
    color: "#f87171",
    bgColor: "#1c0a0a",
    emoji: "🔥",
    description: "Decision fatigue is real. Your brain is running on fumes.",
    advice: "Defer non-urgent choices. Rest, hydrate, and limit inputs.",
  },
};

export const SCORING_WEIGHTS = {
  workDecisions: 0.35,
  personalDecisions: 0.25,
  screenTime: 0.20,
  sleepQuality: 0.20,
};

export const INPUT_RANGES = {
  workDecisions: { min: 0, max: 50, step: 1, default: 10 },
  personalDecisions: { min: 0, max: 50, step: 1, default: 5 },
  screenTime: { min: 0, max: 16, step: 0.5, default: 4 },
  sleepHours: { min: 0, max: 12, step: 0.5, default: 7 },
};

export const SLEEP_THRESHOLDS = {
  optimal: 8,
  minimum: 6,
  critical: 4,
};
