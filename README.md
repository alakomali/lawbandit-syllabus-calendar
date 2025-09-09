# Syllabus → Calendar (TypeScript + Next.js)

Upload a law-school syllabus PDF → parse dates/tasks → show events → download `.ics` for calendar import.

## Tech
Next.js (TypeScript), pdfjs-dist, chrono-node, ics

## Run locally
npm i
npm run dev
# open http://localhost:3000

## Deploy
Deploy with Vercel. No env vars needed.

## How it works
Client-only PDF parsing (pdfjs). Dates extracted with chrono-node. Events exported to `.ics`.
