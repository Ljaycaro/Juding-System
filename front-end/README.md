# Judging System: Front End

The React + TypeScript single-page app for the [Judging System](../README.md). It contains three role-based interfaces in one app: **Admin**, **Judge** and **Tabulator**. They talk to a Laravel REST API.

## Tech stack

- **React 19** with **TypeScript** (strict mode)
- **Vite 7** with SWC for fast HMR and builds
- **React Router 7** for client-side routing
- **React-Bootstrap / Bootstrap 5** with **CSS Modules** for scoped styling
- **Axios** for HTTP, with bearer tokens kept in `sessionStorage`
- **jsPDF + html2canvas** to export score sheets and consolidated reports as PDFs
- **Framer Motion** for UI transitions, **iconsax-reactjs** for icons

## Scripts

```bash
npm install          # install dependencies
npm run dev          # start the dev server on http://localhost:5173
npm run build        # type-check (tsc -b) and build to dist/
npm run preview      # serve the production build locally
npm run lint         # run ESLint
```

## Configuration

| Variable | Purpose | Default |
|---|---|---|
| `VITE_API_URL` | Base URL of the Laravel API | the page's own origin (`window.location.origin`) |

For local development, copy `.env.example` to `.env.local`. It points the app at `php artisan serve` on port 8000.
In production, leave the variable empty and copy `dist/` into `back-end/public/`, so the SPA and the API share one origin.

## Routes

| Path | Screen |
|---|---|
| `/` | Landing page: choose your role |
| `/register` | Create an admin or tabulator account |
| `/admin/login`, `/admin/dashboard` | Admin login and overview |
| `/admin/team-management` | Team CRUD |
| `/admin/event-management` | Events with weighted criteria |
| `/admin/judge-management` | Judges, access codes and event assignment |
| `/admin/violation-management` | Penalty definitions |
| `/judge/login`, `/judge/dashboard` | Judge code login and assigned events |
| `/judge/event/:event_id` | Score sheet for one event |
| `/tabulator/login`, `/tabulator/dashboard` | Tabulator login and event overview |
| `/tabulator/event/:id` | Per-judge and combined results, violations, PDF export |

## Project structure

```
src/
├── api/          Service layer: one "ServiceProvider" per domain (Admin, Events, Teams, Judge,
│                 Tabulator, Violation, User) wrapping Axios calls; api.tsx holds the base URL and token
├── components/   Reusable UI: Card, Header, PopupModal, Select, MultiCheckboxSelect, RedButton, …
├── hooks/        Business logic as custom hooks
│   ├── useRankTeam.tsx                   per-judge ranking and the combined Academic / Socio-Cultural scoring
│   ├── useTabulateJudgesScores.tsx       gathers every judge's submitted scores for an event
│   ├── useViolationFunctions.tsx         adds up the violation deductions for each team
│   ├── useConsolidatedReportExport.tsx   builds the consolidated PDF report
│   └── useAutoRequest / useLogout / useGetJudgedEvent
├── models/       TypeScript interfaces for API payloads and the placement-points tables
└── views/        Pages grouped by role: AdminPage/, JudgeInterface/, TabulatorInterface/
```

## Design notes

- **Separation of concerns.** Components never call Axios directly. They go through the `api/*ServiceProvider` modules, and scoring logic lives in hooks, so the ranking rules can be read and changed in one place.
- **Scoring rules** (`hooks/useRankTeam.tsx`):
  - Each judge ranks teams by their total criteria score. Ties share a rank (dense ranking).
  - *Academic* events: teams are ordered by the **sum of ranks** across judges, ranks 1–5 are converted to placement points (Major or Minor table), violation deductions are subtracted, and teams are ranked again.
  - *Socio-Cultural* events: teams are ordered by their **average score** across judges.
  - A team appears in the combined results only after every assigned judge has submitted.
- **Session-scoped auth.** The token lives in `sessionStorage`, so closing the tab logs you out. This suits shared judging laptops.
