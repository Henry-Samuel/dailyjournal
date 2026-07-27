# 📓 Daily Journal

![Next.js](https://img.shields.io/badge/Next.js-16-black)
[**Repository**](https://github.com/Henry-Samuel/dailyjournal)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)
![SQLite](https://img.shields.io/badge/SQLite-Local-003B57)
![License: MIT](https://img.shields.io/badge/License-MIT-green)

A clean, focused journaling app built with **Next.js 16**, **Tailwind CSS**, **Prisma**, and **SQLite**. Write fast, keep mood history, and leave everything else behind.

**Author:** Henry Samuel  
**Contact:** henry.samuel@proton.me  
**License:** MIT

---

## About

**Daily Journal** is a personal writing space designed for speed and simplicity. It keeps your thoughts private, stores them locally, and makes daily reflection feel lightweight. Instead of fighting heavy interfaces or internet dependencies, it gives you one stable pattern: capture your entry, tag your mood, and move on.

### Why local-first
Your journal entries stay on your machine. There is no account setup, no cloud sync, and no telemetry. SQLite handles persistence, Prisma keeps the schema explicit, and the Next.js shell stays small enough to understand quickly.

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
- 🧹 Simple lint/build toolchain with no extra build step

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
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm
- SQLite via Prisma CLI

### Install
```bash
npm install
```

### Setup
```bash
npx prisma migrate dev --name init
```

### Development
```bash
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

| Script | Purpose |
|---|---|
| npm run dev | Start local dev server |
| npm run build | Create production build |
| npm run start | Run production build |
| npm run lint | Lint the app |
| npm run migrate | Run Prisma migrations |

## Usage

Intended flow:
1. Create a new entry with a title and content
2. Optionally attach a mood tag
3. Review past entries from local storage
4. Edit or delete entries as needed

This is intended as a Week-2 daily project: small scope, usable output, and straightforward state model.

## Contributing

This is a personal maintenance repo. Useful contributions include schema refinements, UI polish, and bug fixes tied to the local journal flow.

1. Fork the repo
2. Create a feature branch
3. Make focused changes with clear commit messages
4. Open a pull request against `main`

## License

MIT

## Author

Henry Samuel
- GitHub: https://github.com/Henry-Samuel
- LinkedIn: https://www.linkedin.com/in/samuel-henry-372b71b5/
- Email: henry.samuel@proton.me
