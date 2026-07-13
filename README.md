# 📓 Daily Journal

A clean, focused journaling app built with **Next.js 16**, **Tailwind CSS**, **Prisma**, and **SQLite**. Write fast, keep mood history, and leave everything else behind.

**Author:** Henry Samuel  
**Contact:** henry.samuel@proton.me  
**License:** MIT

---

## About

**Daily Journal** is a personal writing space designed for speed and simplicity. It keeps your thoughts private, stores them locally, and makes daily reflection feel lightweight. Instead of fighting heavy interfaces or internet dependencies, it gives you one stable pattern: capture your entry, tag your mood, and move on.

This repo includes:
- local-first SQLite storage via Prisma
- minimal Next.js app shell with Tailwind styling
- a small, predictable schema for journal entries
- clean UI focused on readability and low friction

## Features

- 🚀 Fast local dev with Next.js 16 App Router
- 🧠 Mood tracking alongside entries
- 💾 Local persistence using SQLite + Prisma
- 🎨 Clean Tailwind-based UI
- 🔄 Type-safe stack with TypeScript
- 🧹 Lint, build, and restart in a single folder

## Tech Stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | SQLite via Prisma |
| Runtime | Node.js |

## Project Structure

```
dailyjournal/
├── prisma/
│   └── schema.prisma
├── public/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── lib/
│       ├── db.ts
│       └── prisma.ts
├── .gitignore
├── .env
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
# install dependencies
npm install

# start dev server
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`

## Notes

- Environment setup and SQLite file path are handled via `.env`.
- This is intended as a Week-2 daily project: small scope, usable output, and straightforward state model.

## Author

Henry Samuel
- GitHub: https://github.com/Henry-Samuel
- LinkedIn: https://www.linkedin.com/in/samuel-henry-372b71b5/
- Email: henry.samuel@proton.me
