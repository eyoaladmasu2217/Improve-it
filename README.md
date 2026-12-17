# Improve-it

Improve-it is a holistic self-improvement web app that audits your dating profile and appearance, flags blind spots, and builds a tailored plan across fitness, fat loss/muscle gain, hairstyles, clothing style, hobbies, and personal growth.

Built with a calm, editorial Duna-inspired visual direction and a step-by-step audit flow that turns honest answers into a practical plan.

## What it does

- **Landing experience** - A clear product story explaining the audit, blind spots, and tailored plan.
- **Step-by-step audit** - A guided flow covering basics, dating profile, appearance/style, and lifestyle/growth.
- **Blind spot report** - Highlights the highest-leverage issues holding you back.
- **Tailored plan dashboard** - Personalized actions across:
  - Dating profile
  - Fitness & body composition (fat loss / muscle gain / recomposition)
  - Hair & grooming
  - Clothing & style
  - Hobbies & personal growth
- **Saved locally** - Audit answers and results are stored in your browser (no backend required).

## Tech stack

- React + TypeScript
- Vite
- Tailwind CSS (v4)
- Framer Motion
- React Router
- Lucide icons

## Getting started

### Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project structure

```text
src/
  components/
    layout/      # Navbar, footer, app layout
    ui/          # Reusable UI primitives (logo, buttons, reveal)
  context/       # Audit state + persistence
  lib/           # Scoring logic and localStorage helpers
  pages/         # Home, Audit, Dashboard routes
  types/         # Shared TypeScript types
```

## Notes

- This is a frontend-only demo: recommendations are generated from your inputs using local scoring logic.
- Your data stays in your browser's localStorage unless you reset it from the dashboard.
- The product and UI are original work inspired by clean editorial SaaS design patterns.
