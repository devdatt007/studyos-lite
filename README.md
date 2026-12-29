# StudyOS Lite

A lightweight, local-first Class 11 study dashboard built with Next.js App Router, TypeScript, Tailwind CSS, Lucide icons and Recharts.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build for Vercel
```bash
npm run build
```
Import this folder as a Next.js project in Vercel. No environment variables or backend services are required.

## Data
Study data is stored in the browser's LocalStorage under `studyos-lite-v1`. Use Backup / Restore in the sidebar to export or import JSON. Data is browser/device-specific; clearing browser storage removes it, so keep backups.

## Included
- Dashboard with exam countdown, topic progress, tasks and study totals
- Syllabus chapters/topics with completion tracking
- Daily task planner, carry-forward duplicate protection, restart-today confirmation
- 25/40/50-minute timer and completed session tracking
- Flashcards with Again/Hard/Good/Easy review intervals and history
- Weekly study analytics and subject progress
