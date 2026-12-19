# AttendAI – Smart Attendance Risk Predictor

**Tagline:** *Stay Present. Stay Ahead.*

AttendAI is a responsive, SaaS-style student attendance tracking and risk prediction web application built with **React**, **Vite**, **Tailwind CSS**, and **Recharts**. It is designed as a clean, transparent B.Tech Artificial Intelligence & Data Science academic project with zero paid API dependencies.

## Features

- **Landing Page**: Project overview, live risk snapshot preview, feature highlights, and transparent explanation of mathematical vs. algorithmic scoring.
- **Student Dashboard**: Displays student name, department, total subjects, overall attendance percentage (circular gauge), conducted/attended/missed totals, status badge, priority alerts, charts, and 1-click `+1 Attended` / `+1 Missed` logging.
- **Attendance Management**: Add, edit, delete, and search subjects with full input validation and automatic percentage computation. Includes a clean empty state.
- **AI-Based Risk Prediction & Smart Recommendations**:
  - Categorizes subjects into **Safe (Green)**, **Warning (Orange)**, and **Critical (Red)**.
  - Computes exact consecutive classes required to reach the target requirement (default `75%`, customizable), safe skip buffers, and next-class miss/attend deltas.
  - Evaluates recent attendance trend velocity (`Improving`, `Stable`, `Declining`) and computes a client-side heuristic logistic risk probability (`0–99%`), clearly distinguished from server-trained ML models.
  - Interactive **What-If Attendance Simulator** for testing future attendance scenarios.
- **Smart Notification Center**: Filterable alerts ranked by urgency.
- **Attendance Analytics**: Subject-wise bar chart, overall attendance progress area chart, attended vs. missed stacked bar chart, risk distribution donut chart, and prioritized improvement suggestions.
- **Extras**: Editable student profile, dark/light mode toggle, reset demo data, clear all subjects, `localStorage` persistence, and downloadable CSV & printable HTML reports.

## Mathematical Formulas

- **Current Attendance**: `(Attended / Total) × 100`
- **Consecutive Classes Needed**: `ceil((Target × Total - 100 × Attended) / (100 - Target))`
- **Safe Skip Buffer**: `floor((100 × Attended - Target × Total) / Target)`

## Local Development

```bash
npm install
npm test
npm run dev
```

## Deploying to GitHub Pages

This project is pre-configured for GitHub Pages (`base: './'` in `vite.config.js` and an automated workflow at `.github/workflows/deploy.yml`).

1. Create a new repository on GitHub and push all project files (excluding `node_modules` and `dist`, which are listed in `.gitignore`):

```bash
git init
git add .
git commit -m "Initial commit: AttendAI"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow automatically runs `npm ci`, `npm test`, `npm run build`, and deploys `dist/` to `https://<your-username>.github.io/<your-repo>/`.
