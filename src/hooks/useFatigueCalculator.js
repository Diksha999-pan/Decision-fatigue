// src/hooks/useFatigueCalculator.js

import { useState, useMemo } from "react";
import { calculateFatigueScore, getFatigueLevel, getScoreBreakdown } from "../utils/calculateFatigue";
import { INPUT_RANGES } from "../constants/fatigueConfig";

const DEFAULT_VALUES = {
  workDecisions: INPUT_RANGES.workDecisions.default,
  personalDecisions: INPUT_RANGES.personalDecisions.default,
  screenTime: INPUT_RANGES.screenTime.default,
  sleepHours: INPUT_RANGES.sleepHours.default,
};

export function useFatigueCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_VALUES);
  const [confirmedScore, setConfirmedScore] = useState(0);
  const [confirmedLevel, setConfirmedLevel] = useState(getFatigueLevel(0));
  const [confirmedBreakdown, setConfirmedBreakdown] = useState(getScoreBreakdown(DEFAULT_VALUES));
  const [hasCalculated, setHasCalculated] = useState(false);

  const score = useMemo(() => calculateFatigueScore(inputs), [inputs]);
  const level = useMemo(() => getFatigueLevel(score), [score]);
  const breakdown = useMemo(() => getScoreBreakdown(inputs), [inputs]);

  const updateInput = (field, value) => {
    setInputs((prev) => ({ ...prev, [field]: Number(value) }));
  };

  const calculate = () => {
    setConfirmedScore(score);
    setConfirmedLevel(level);
    setConfirmedBreakdown(breakdown);
    setHasCalculated(true);
  };

  const reset = () => {
    setInputs(DEFAULT_VALUES);
    setHasCalculated(false);
    setConfirmedScore(0);
    setConfirmedLevel(getFatigueLevel(0));
    setConfirmedBreakdown(getScoreBreakdown(DEFAULT_VALUES));
  };

  return {
    inputs,
    score,
    level,
    breakdown,
    displayScore: confirmedScore,
    displayLevel: confirmedLevel,
    displayBreakdown: confirmedBreakdown,
    hasCalculated,
    updateInput,
    calculate,
    reset,
  };
}
