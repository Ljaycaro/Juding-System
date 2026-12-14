# Judging System

A full-stack web app that runs scoring and tabulation for school competitions: academic contests, socio-cultural events, pageants and similar. It replaces paper score sheets and spreadsheets with role-based dashboards for **admins**, **judges** and **tabulators**. Results are computed live and can be exported as signed PDF reports.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Laravel](https://img.shields.io/badge/Laravel-12-FF2D20?logo=laravel&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-8.2-777BB4?logo=php&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)

---

## The problem

At school-wide events, judges score many teams against weighted criteria. The organisers then work out per-judge rankings, combine them across judges, convert placements into points, subtract penalties, and print signed results. Done by hand, this is slow and easy to get wrong, and nobody can see results until it's finished.

**Judging System** handles the whole flow:

1. **Admins** set up teams, events, weighted criteria, judges and the list of possible violations.
2. **Judges** log in with a 6-character access code, see only their assigned events, and submit scores. Submitted scores are locked.
3. **Tabulators** see each judge's results and the combined standings, apply violations, and export PDF reports with signature lines.

## Features

### Admin
- Secure login (Laravel Sanctum bearer tokens)
- Dashboard with live counts of teams, events, judges and violations
- **Team management**: create, rename, delete
- **Event management**: create events typed as *Academic* or *Socio-Cultural* and levelled as *Major* or *Minor*, each with weighted criteria (name, percentage, description). An event can't be deleted once a judge has submitted scores for it.
- **Judge management**: create judges, assign them to one or more events; a unique 6-character judge code is generated automatically
- **Violation management**: define penalties with point deductions, optionally scoped to an event

### Judge
- Passwordless login with the judge code
- Dashboard that splits assigned events into *to judge* and *submitted*, with progress counts
- Score sheet per event: one row per team, one input per weighted criterion, and a collapsible panel describing each criterion
- **Finalize and submit**: scores are locked once submitted, and later edits are refused

### Tabulator
- Dashboard of every event and how far judging has progressed
- **Per-judge view** of each judge's scores and rankings
- **Combined view**: rankings consolidated across all judges, using a different method for each event type (see below)
- Apply violations to teams. Penalties already applied are greyed out so they can't be applied twice.
- **PDF export** (jsPDF and html2canvas) of per-judge sheets and the consolidated report, with signature lines for judges and tabulators

## Scoring model

| | Academic events | Socio-Cultural events |
|---|---|---|
| Per-judge result | Each judge ranks teams by total criteria score | Each judge's percentage score |
| Combined standing | **Sum of ranks** across judges (lowest wins) | **Average score** across judges (highest wins) |
| Placement points | Rank 1–5 → Major: 1000 / 875 / 750 / 625 / 500 · Minor: 500 / 425 / 350 / 275 / 200 | Same table |
| Violations | Deducted from placement points; teams are then re-ranked | — |

Ties share a rank (dense ranking). A team only appears in the combined standings after **every** assigned judge has submitted.

## Architecture

```
┌──────────────────────────┐         HTTPS / JSON          ┌──────────────────────────────┐
│  React 19 + TypeScript   │  ───────────────────────────▶ │  Laravel 12 REST API         │
│  (Vite SPA)              │   Bearer token (Sanctum)      │  /api/*                      │
│                          │ ◀───────────────────────────  │                              │
│  • Admin / Judge /       │                               │  Controllers → Eloquent      │
│    Tabulator interfaces  │                               │  models → SQLite / MySQL     │
│  • Ranking + PDF export  │                               │                              │
└──────────────────────────┘                               └──────────────────────────────┘
        In production the built SPA is served from Laravel's public/ folder (single origin).
```

**Data model:** `users` (admin and tabulator roles) · `teams` · `events` → `criterias` · `judges` ↔ `events` via `judge_event_assocs` (holds the submitted flag and the team scores as JSON) · `violations` · `applied_violations` (team × event × violation).

## Tech stack

| Layer | Tools |
|---|---|
| Front end | React 19, TypeScript, Vite 7, React Router 7, React-Bootstrap, CSS Modules, Framer Motion, Axios, jsPDF, html2canvas |
| Back end | Laravel 12, PHP 8.2, Laravel Sanctum (token auth), Eloquent ORM, PHP enums |
| Database | SQLite by default; MySQL or PostgreSQL work through Laravel config |
| Tooling | ESLint (typescript-eslint), Composer, npm |

## Repository layout

```
Juding-System/
├── back-end/                 Laravel API
│   ├── app/Enums/            UserRoleEnum, ScoringStatus
│   ├── app/Http/Controllers/ Admin/, Judge/, Tabulator/
│   ├── app/Models/           Team, Event, Criteria, Judge, Violation, JudgeEventAssoc, AppliedViolation
│   ├── database/migrations/  Schema
│   ├── database/seeders/     Default admin and tabulator accounts
│   └── routes/api.php        REST endpoints
└── front-end/                React SPA (see front-end/README.md)
```

## Getting started

### Prerequisites
- PHP 8.2+ and Composer
- Node.js 20+ and npm

### 1. Back end

```bash
cd back-end
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite          # default DB_CONNECTION=sqlite
php artisan migrate --seed              # creates the tables and the demo accounts
php artisan serve                       # http://localhost:8000
```

The seeder creates a demo **admin** and a demo **tabulator**. Their usernames and passwords are in `back-end/database/seeders/DatabaseSeeder.php`. Change them before deploying anywhere.

### 2. Front end (development)

```bash
cd front-end
npm install
cp .env.example .env.local              # sets VITE_API_URL=http://localhost:8000
npm run dev                             # http://localhost:5173
```

### 3. Production build

```bash
cd front-end
npm run build
cp -r dist/* ../back-end/public/        # Laravel serves the SPA; web.php falls back to index.html
```

Leave `VITE_API_URL` empty for this build, so the app calls the API on its own origin.

## Main API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/login` · `/api/tabulator/login` · `/api/judge/login` | Log in as each role; returns a Sanctum token |
| GET/POST/PUT/DELETE | `/api/teams` | Team CRUD |
| GET/POST/PUT/DELETE | `/api/events` | Event CRUD with criteria |
| GET/POST/PUT/DELETE | `/api/judges` | Judge CRUD and event assignment |
| GET | `/api/judges/events/{judge}` | A judge's assigned events |
| POST | `/api/judges/event/finalize` | Submit and lock a judge's scores |
| GET/POST/PUT/DELETE | `/api/violations` | Violation CRUD |
| POST | `/api/violations/apply` | Apply a violation to a team in an event |

## Roadmap / known limitations

- Move ranking calculations from the browser to the API, so reports always come from a single source of truth.
- Add per-role authorization middleware. Today every authenticated route only checks that a valid token exists, not which role it belongs to.
- Protect or remove the public `/api/register` endpoint, and restrict CORS to the production origin.
- Add feature tests for the scoring rules and the submission lock.

## Contributors

Built as a team project (Sept – Oct 2025):

- **Louis Jay Caro** ([@LouisJay21](https://github.com/LouisJay21))
- [@mongzera](https://github.com/mongzera)
- Derick Maquilang
- JayCoderz
