# 🧠 Decision Fatigue Calculator

> Quantify your mental overload. Understand your brain's daily burden.

A production-grade React application that estimates cognitive fatigue based on daily decision volume, sleep quality, and screen exposure. Built with a fully modular architecture, dark aesthetic UI, and animated visualizations.

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation
cd decision-fatigue-calculator

# Install dependencies
npm install

# Start development server
npm start

App runs at `http://localhost:3000`

## 🧮 Scoring Algorithm

The fatigue score (0–100) is a weighted sum of four normalized component scores:

| Factor | Weight | Logic |
|---|---|---|
| Work Decisions | 35% | Linear scale: 0–50 decisions → 0–100 |
| Personal Decisions | 25% | Linear scale: 0–50 decisions → 0–100 |
| Screen Time | 20% | Non-linear: fatigue accelerates >6 hours |
| Sleep Hours | 20% | Inverse: 8h optimal → score 5; <4h → score ~100 |

**Formula:**

score = (workScore × 0.35) + (personalScore × 0.25) + (screenScore × 0.20) + (sleepScore × 0.20)


