# SkillForge AI

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-SQLite-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**SkillForge AI** is a full-stack learning platform that generates personalized skill roadmaps with gamification — XP, badges, progress tracking, and rich animations. Everything runs **locally**: SQLite database, mock AI (no API keys), and browser-based user sessions.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Routes](#api-routes)
- [Gamification](#gamification)
- [Scripts](#scripts)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Features

| Module | Description |
|--------|-------------|
| **Landing Page** | Animated hero with typewriter text, floating shapes, pulse CTA, scroll-triggered feature cards |
| **Path Builder** | Multi-select skill chips, level toggle, goal input with counter, mock AI path generation |
| **Dashboard** | XP progress bar, saved paths grid, badges, recent activity, floating action button |
| **Path Detail** | Interactive timeline, step checkboxes, auto-save to SQLite, confetti on completion |

### Highlights

- Zero external API dependencies — mock AI generates realistic 5–7 step learning paths
- Framer Motion animations on every interaction (hover, tap, page transitions, stagger)
- Glassmorphism UI with neon accents (cyan / purple) on a dark theme
- Persistent progress via Prisma + SQLite

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion, canvas-confetti |
| Database | SQLite + [Prisma ORM](https://www.prisma.io/) |
| Forms | React Hook Form + Zod |
| Auth / Identity | Browser `localStorage` (no login required) |

---

## Project Structure

```
skillforge-ai/
├── app/
│   ├── api/          # generate, paths, progress
│   ├── builder/      # Path builder page
│   ├── dashboard/    # User dashboard
│   ├── path/[id]/    # Path detail timeline
│   └── page.tsx      # Landing page
├── components/
│   ├── animations/   # AnimatedButton, GlowCard, Confetti, etc.
│   ├── builder/      # SkillSelector, LevelSelector, GoalInput
│   ├── dashboard/    # PathCard, StatsWidget, RecentActivity
│   └── shared/       # Navbar, LoadingSpinner, PageTransition
├── hooks/            # useLocalStorage, useUser, useAnimation
├── lib/              # prisma, mockAI, utils
├── prisma/           # schema.prisma
└── types/            # Shared TypeScript types
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- Git (optional, for cloning)

### Installation

```bash
# Clone the repository
git clone https://github.com/GitwithHaseeb/SkillForge-AI.git
cd SkillForge-AI

# Install dependencies
npm install

# Copy environment template
cp .env.example .env
cp .env.example .env.local

# Set up the database
npx prisma db push
npx prisma generate

# Start the development server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Environment Variables

Create `.env` and `.env.local` from `.env.example`:

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | SQLite file path for Prisma | `file:./prisma/dev.db` |
| `NEXTAUTH_SECRET` | Placeholder (auth not used) | Any random string |

> **Note:** Prisma CLI reads `.env`; Next.js reads `.env.local` at runtime. Keep both in sync for local development.

---

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/generate` | Generate learning path from skills, level, goal |
| `GET` | `/api/paths?userId=` | List all paths for a user |
| `POST` | `/api/paths` | Save a new learning path |
| `DELETE` | `/api/paths?id=&userId=` | Delete a path |
| `GET` | `/api/paths/[id]?userId=` | Get single path details |
| `GET` | `/api/progress?userId=` | Get user XP, badges, path count |
| `PUT` | `/api/progress` | Update step progress and award XP |

### Example: Generate Path

```json
POST /api/generate
{
  "skills": ["React", "AI"],
  "level": "Intermediate",
  "goal": "Build a full-stack AI-powered dashboard"
}
```

---

## Gamification

- **XP** — Earned when completing learning steps (scaled by difficulty level)
- **Badges** — `Rising Star` (100 XP), `Path Pioneer` (300 XP), `Skill Master` (500 XP), `Path Completer`
- **Progress** — Auto-calculated percentage stored in SQLite
- **Celebrations** — Confetti + floating XP popup on milestones

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint |
| `npx prisma db push` | Sync schema to SQLite |
| `npx prisma generate` | Regenerate Prisma Client |
| `npx prisma studio` | Open database GUI |

---

## Troubleshooting

**404 on `/builder` or black screen**

Stop the dev server, delete the cache, and restart:

```bash
# Stop npm run dev first (Ctrl+C)
Remove-Item -Recurse -Force .next   # Windows PowerShell
rm -rf .next                        # macOS / Linux
npm run dev
```

Do not run `npm run build` while `npm run dev` is active — it can corrupt the `.next` cache.

**Dashboard stuck loading**

Hard-refresh the browser (`Ctrl+Shift+R`). Clear `localStorage` key `skillforge_user` if needed.

**Prisma: `DATABASE_URL` not found**

Ensure `.env` exists in the project root (see `.env.example`).

---

## Contributing

Contributions are welcome. Please open an issue or submit a pull request on [GitHub](https://github.com/GitwithHaseeb/SkillForge-AI).

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with Next.js, Prisma, and Framer Motion · No API keys required
</p>
