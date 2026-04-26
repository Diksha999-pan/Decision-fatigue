import React from "react";
import "./FatigueGauge.css";

export function FatigueGauge({ score }) {
  return (
    <div className="fatigue-gauge">
      <div className="gauge-header">
        <span className="gauge-label">Mental Load Gauge</span>
        <span className="gauge-score">{score}%</span>
      </div>
      <div className="gauge-track">
        <div
          className="gauge-fill"
          style={{ width: `${score}%` }}
        />
        <div className="gauge-zones">
          <div className="zone zone-low" />
          <div className="zone zone-medium" />
          <div className="zone zone-high" />
        </div>
        <div
          className="gauge-needle"
          style={{ left: `${score}%` }}
        />
      </div>
      <div className="gauge-markers">
        <span>Low</span>
        <span>Medium</span>
        <span>High</span>
      </div>
    </div>
  );
}
