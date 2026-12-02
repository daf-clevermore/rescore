<p align="center">
  <img src="./public/og-image.jpg" alt="Rescore — Rewrite the score, reshape the script" width="100%" />
</p>

# Rescore

> **Rewrite the score, reshape the script.**

**Play Live:** https://playrescore.vercel.app

**Rescore** is a web-based football strategy and logic puzzle game (100% client-side, zero backend required). Every scenario starts from **real-life historical scores** of an international tournament. Your mission is to rewrite group-stage and knockout match scores to satisfy every objective while keeping your **Reality Cost** within budget.

---

## Key Features

- **16 International Scenarios + 1-Minute Interactive Tutorial:** Spans 6 difficulty tiers (*Beginner*, *Rookie*, *Skilled*, *Pro*, *Expert*, and *Reality-Changer*) across WC 2026 Asian Qualifiers (6 teams, 30 matches), World Cup 2022, World Cup 2018, Euro 2024, AFC Asian Cup 2023, Copa America 2024, AFCON 2023, and CONCACAF Gold Cup 2023.
- **Dynamic Reality Cost System:** Unaltered real-life scores cost `0`. Edited matches calculate cost from:
  - **Upset / Draw Cost** based on FIFA ranking gaps (including knockout penalty shootouts).
  - **Margin Tax** for extreme goal counts (> 3 goals) and underdog margin multipliers.
  - **History Shift Cost** based on total goal deviation from the real score ($\Delta\text{Goals} \times 3$).
- **5-Tier Constraint Engine (65 Objective Types):** Supports **Basic**, **Intermediate**, and **Advanced** rules (plus **Insane** & **Extreme** stubs for future updates) with consistent `(B, I, A)` recipes across playable groups.
- **Official FIFA Tie-Breakers:** `Points → Goal Difference (GD) → Goals For (GF) → Head-to-Head (2 & 3+ teams) → FIFA Rank`.
- **Progress Coins, Auto-Resolve & Surrender:**
  - Earn **Rescore Coins** when clearing levels or upgrading your star rating (`1★ → 2★ → 3★`).
  - Spend coins on **Auto-Resolve** to apply a verified 3★ solution (score reset locks once used).
  - Use **Surrender** for free to reveal the solution immediately with `0` coins and no star progress.
- **Spoiler-Free Share Card & Deep-Links (`?s=<scenarioId>`):** Share a compact Wordle-style summary via Web Share API or Clipboard with a direct link to the exact scenario.
- **Bilingual (`EN` / `ID`) & Dual Theme (*Dark Pitch* & *Light Mode*):** Styled with the custom Rescore palette (`#101615` Dark Pitch, `#c5f65c` Electric Lime, `#ffc36b` Upset Amber, `#ff8e83` Danger Red) and persistent `localStorage` saves.

---

## Difficulty Tiers & Scenarios

| Difficulty | Tournament Format | Levels |
| :--- | :--- | :---: |
| **Tutorial** | 1 Group · 1 Editable Match (1-Minute Guided Intro) | `1` |
| **Beginner** | 1 Group (`2–3 Basic`) | `4` |
| **Rookie** | 1–2 Groups (`Basic + Intermediate`) | `4` |
| **Skilled** | 2–4 Groups (`Multi Basic + Intermediate`) | `3` |
| **Pro** | Full 8-Group Tournament (`3–5 Playable + Locked`) + Knockout | `2` |
| **Expert** | Full 8-Group Tournament (All Playable) + Knockout | `2` |
| **Reality-Changer** | Full 8-Group Tournament (`1B+3I+2A` per Group & KO, 54 Objectives) | `1` |

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling & Motion:** Tailwind CSS v4 + Framer Motion + Lucide React + `flag-icons`
- **State & Audio:** Zustand + Immer + Howler.js
- **Testing & Linting:** Vitest + Oxlint

---

## Project Structure

```text
src/
├── components/        # Home screen, live standings, match cards, knockout bracket, modals
├── config/            # 6 difficulty pool definitions & coin economy rules
├── data/              # 61 national teams, WC 2018 & WC 2022 datasets, 16 scenarios + tutorial
├── engine/            # FIFA standings, knockout resolver, Reality Cost, objective engine, solver
├── i18n/              # EN/ID translations & dynamic objective label formatter
├── store/             # Zustand + Immer store with localStorage persistence
├── types/             # Core TypeScript interfaces (camelCase)
└── utils/             # Audio SFX manager
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

## Testing, Linting & Production Build

```bash
npm test        # Run all 22 unit & integration tests (Vitest)
npm run lint    # Run static lint checks (Oxlint)
npm run build   # Type-check & build production bundle into dist/
npm run preview # Preview the production build locally
```

---

## Deployment

Rescore is a **static SPA** with no backend or environment variables. It includes [`vercel.json`](./vercel.json) for zero-config deployment on Vercel (or Cloudflare Pages / Netlify):

- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## Post-MVP Roadmap

- [ ] User authentication & cross-device cloud sync
- [ ] **Daily Rescore** mode & daily login streaks
- [ ] **Leaderboards** (*Lowest Reality Cost* & *Speedrun Timer Mode*)
- [ ] Activate **Insane** & **Extreme** trivia constraint tiers (population, area, flag colors, GDP, etc.)

---

## Documentation

- [Game Design Document (GDD)](./docs/GDD.md)
- [Full Scenarios & Constraints Catalog](./docs/SCENARIOS_AND_CONSTRAINTS.md)
