/* src/components/ScoreBreakdown/ScoreBreakdown.jsx */
import React from "react";
import "./ScoreBreakdown.css";

const COLORS = ["#4ade80", "#facc15", "#fb923c", "#f87171"];

export function ScoreBreakdown({ breakdown }) {
  return (
    <div className="score-breakdown">
      <h3 className="breakdown-title">Score Breakdown</h3>
      <div className="breakdown-bars">
        {breakdown.map((item, i) => (
          <div className="breakdown-row" key={item.label}>
            <div className="breakdown-meta">
              <span className="breakdown-label">{item.label}</span>
              <div className="breakdown-stats">
                <span className="breakdown-weight">{item.weight}</span>
                <span className="breakdown-value" style={{ color: COLORS[i] }}>
                  {item.value}
                </span>
              </div>
            </div>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: `${item.value}%`,
                  background: COLORS[i],
                  boxShadow: `0 0 8px ${COLORS[i]}66`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
