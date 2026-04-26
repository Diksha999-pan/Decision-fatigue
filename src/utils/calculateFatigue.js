// src/utils/calculateFatigue.js

import { FATIGUE_LEVELS, SLEEP_THRESHOLDS } from "../constants/fatigueConfig";

/**
 * Normalizes work decisions to a 0–100 score.
 * Max meaningful threshold: 50 decisions/day
 */
export function scoreWorkDecisions(count) {
  return Math.min((count / 50) * 100, 100);
}

/**
 * Normalizes personal decisions to a 0–100 score.
 */
export function scorePersonalDecisions(count) {
  return Math.min((count / 50) * 100, 100);
}

/**
 * Screen time fatigue increases sharply after 6 hours.
 * Max: 16 hours
 */
export function scoreScreenTime(hours) {
  if (hours <= 2) return 10;
  if (hours <= 4) return 25 + ((hours - 2) / 2) * 15;
  if (hours <= 6) return 40 + ((hours - 4) / 2) * 20;
  return Math.min(60 + ((hours - 6) / 10) * 40, 100);
}

/**
 * Sleep score is inversely related to fatigue.
 * Optimal sleep = low fatigue. Poor sleep = high fatigue.
 */
export function scoreSleep(hours) {
  if (hours >= SLEEP_THRESHOLDS.optimal) return 5;
  if (hours >= SLEEP_THRESHOLDS.minimum) {
    const gap = SLEEP_THRESHOLDS.optimal - hours;
    return 5 + (gap / 2) * 25;
  }
  if (hours >= SLEEP_THRESHOLDS.critical) {
    return 55 + ((SLEEP_THRESHOLDS.minimum - hours) / 2) * 25;
  }
  return Math.min(80 + (SLEEP_THRESHOLDS.critical - hours) * 10, 100);
}

/**
 * Main fatigue calculation using weighted component scores.
 */
export function calculateFatigueScore({ workDecisions, personalDecisions, screenTime, sleepHours }) {
  const w = scoreWorkDecisions(workDecisions);
  const p = scorePersonalDecisions(personalDecisions);
  const s = scoreScreenTime(screenTime);
  const sl = scoreSleep(sleepHours);

  const score =
    w * 0.35 +
    p * 0.25 +
    s * 0.20 +
    sl * 0.20;

  return Math.round(Math.min(Math.max(score, 0), 100));
}

/**
 * Returns the fatigue level object based on score.
 */
export function getFatigueLevel(score) {
  if (score <= FATIGUE_LEVELS.LOW.range[1]) return FATIGUE_LEVELS.LOW;
  if (score <= FATIGUE_LEVELS.MEDIUM.range[1]) return FATIGUE_LEVELS.MEDIUM;
  return FATIGUE_LEVELS.HIGH;
}

/**
 * Returns a breakdown of individual component scores.
 */
export function getScoreBreakdown({ workDecisions, personalDecisions, screenTime, sleepHours }) {
  return [
    { label: "Work Decisions", value: Math.round(scoreWorkDecisions(workDecisions)), weight: "35%" },
    { label: "Personal Decisions", value: Math.round(scorePersonalDecisions(personalDecisions)), weight: "25%" },
    { label: "Screen Time", value: Math.round(scoreScreenTime(screenTime)), weight: "20%" },
    { label: "Sleep Quality", value: Math.round(scoreSleep(sleepHours)), weight: "20%" },
  ];
}
