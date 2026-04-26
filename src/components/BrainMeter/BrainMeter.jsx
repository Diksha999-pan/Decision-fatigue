/* src/components/BrainMeter/BrainMeter.jsx */
import React, { useEffect, useState } from "react";
import "./BrainMeter.css";

export function BrainMeter({ score, level }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const start = animatedScore;
    const end = score;
    const duration = 800;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(start + (end - start) * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [score]);

  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="brain-meter" data-level={level.label.toLowerCase()}>
      <div className="meter-ring-container">
        <svg className="meter-svg" viewBox="0 0 120 120">
          {/* Background ring */}
          <circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke="var(--ring-bg)"
            strokeWidth="8"
          />
          {/* Animated score ring */}
          <circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke={level.color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 60 60)"
            className="score-ring"
            style={{ "--level-color": level.color }}
          />
        </svg>

        <div className="meter-center">
          <div className="brain-emoji" style={{ filter: `drop-shadow(0 0 12px ${level.color})` }}>
            🧠
          </div>
          <div className="score-number" style={{ color: level.color }}>
            {animatedScore}
          </div>
          <div className="score-label">/ 100</div>
        </div>
      </div>

      <div className="fatigue-badge" style={{ background: level.color + "22", borderColor: level.color }}>
        <span className="badge-emoji">{level.emoji}</span>
        <span className="badge-label" style={{ color: level.color }}>{level.label} Fatigue</span>
      </div>

      <p className="fatigue-description">{level.description}</p>
      <p className="fatigue-advice">{level.advice}</p>
    </div>
  );
}
