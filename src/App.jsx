import React from "react";
import { useFatigueCalculator } from "./hooks/useFatigueCalculator";
import { SliderInput } from "./components/SliderInput/SliderInput";
import { BrainMeter } from "./components/BrainMeter/BrainMeter";
import { ScoreBreakdown } from "./components/ScoreBreakdown/ScoreBreakdown";
import { FatigueGauge } from "./components/FatigueGauge/FatigueGauge";
import { INPUT_RANGES } from "./constants/fatigueConfig";
import "./styles/global.css";
import "./styles/layout.css";

export default function App() {
  const {
    inputs,
    displayScore,
    displayLevel,
    displayBreakdown,
    hasCalculated,
    updateInput,
    calculate,
    reset,
  } = useFatigueCalculator();

  return (
    <div className="app">
      <div className="noise-overlay" />

      <header className="app-header">
        <h1 className="app-title hero-title">
          Decision Fatigue<br />
          <span className="title-accent">Calculator</span>
        </h1>
        <p className="app-subtitle">
          Quantify your mental overload. Understand your brain's daily burden.
        </p>
      </header>

      <main className="app-main">
        <section className="panel input-panel">
          <h2 className="panel-title">
            <span className="panel-icon">📊</span>
            Daily Inputs
          </h2>

          <div className="inputs-grid">
            <SliderInput
              label="Work Decisions"
              icon="💼"
              value={inputs.workDecisions}
              min={INPUT_RANGES.workDecisions.min}
              max={INPUT_RANGES.workDecisions.max}
              step={INPUT_RANGES.workDecisions.step}
              unit="decisions"
              description="Meetings, approvals, task choices"
              onChange={(v) => updateInput("workDecisions", v)}
            />
            <SliderInput
              label="Personal Decisions"
              icon="🏠"
              value={inputs.personalDecisions}
              min={INPUT_RANGES.personalDecisions.min}
              max={INPUT_RANGES.personalDecisions.max}
              step={INPUT_RANGES.personalDecisions.step}
              unit="decisions"
              description="Food, finances, social choices"
              onChange={(v) => updateInput("personalDecisions", v)}
            />
            <SliderInput
              label="Screen Time"
              icon="📱"
              value={inputs.screenTime}
              min={INPUT_RANGES.screenTime.min}
              max={INPUT_RANGES.screenTime.max}
              step={INPUT_RANGES.screenTime.step}
              unit="hours"
              description="Phone, laptop, and TV combined"
              onChange={(v) => updateInput("screenTime", v)}
            />
            <SliderInput
              label="Sleep Hours"
              icon="😴"
              value={inputs.sleepHours}
              min={INPUT_RANGES.sleepHours.min}
              max={INPUT_RANGES.sleepHours.max}
              step={INPUT_RANGES.sleepHours.step}
              unit="hours"
              description="More sleep = lower fatigue score"
              onChange={(v) => updateInput("sleepHours", v)}
            />
          </div>

          <div className="action-buttons">
            <button className="btn-calculate" onClick={calculate}>
              <span>⚡</span> Calculate Fatigue
            </button>
            <button className="btn-reset" onClick={reset}>
              ↺ Reset
            </button>
          </div>
        </section>

        <section className={`panel output-panel ${hasCalculated ? "revealed" : ""}`}>
          <h2 className="panel-title">
            <span className="panel-icon">🧠</span>
            Mental Load Report
          </h2>

          {hasCalculated ? (
            <>
              <BrainMeter score={displayScore} level={displayLevel} />
              <FatigueGauge score={displayScore} />
              <ScoreBreakdown breakdown={displayBreakdown} />
            </>
          ) : (
            <div className="output-placeholder">
              <div className="placeholder-copy">
                <p>Adjust inputs to see your fatigue score.</p>
                <span>Hit “Calculate Fatigue” to activate your report.</span>
              </div>
              <div className="placeholder-pulse" />
            </div>
          )}

          <div className="report-footer">
            <p className="report-note">
              Scores update in real-time as you adjust inputs above.
            </p>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        Built for mental clarity · Not a medical device
      </footer>
    </div>
  );
}
