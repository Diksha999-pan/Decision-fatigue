/* src/components/SliderInput/SliderInput.jsx */
import React from "react";
import "./SliderInput.css";

export function SliderInput({ label, icon, value, min, max, step, unit, onChange, description }) {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className="slider-input">
      <div className="slider-header">
        <div className="slider-label-group">
          <span className="slider-icon">{icon}</span>
          <div>
            <label className="slider-label">{label}</label>
            {description && <p className="slider-description">{description}</p>}
          </div>
        </div>
        <div className="slider-value-badge">
          <span className="slider-value">{value}</span>
          <span className="slider-unit">{unit}</span>
        </div>
      </div>

      <div className="slider-track-wrapper">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="slider-range"
          style={{ "--fill-percent": `${percent}%` }}
        />
        <div className="slider-ticks">
          <span>{min}</span>
          <span>{Math.round((max - min) / 2 + min)}</span>
          <span>{max}</span>
        </div>
      </div>
    </div>
  );
}
