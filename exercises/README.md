# FinTrack - Angular 21 Training Exercises

Welcome to Finaxys! This repository contains hands-on exercises for learning Angular 21 by building **FinTrack**, a stock portfolio tracker.

## Getting Started

```bash
# Install dependencies
npm install

# Run tests for a specific exercise
npm test -- exercises/chapter-01-prerequisites

# Run all tests
npm test
```

## Structure

Each exercise folder contains:
- `README.md` - Instructions and learning objectives
- `exercise.ts` - Your working file (edit this!)
- `exercise.spec.ts` - Tests to validate your solution
- `solution.ts` - Reference solution (no peeking!)

## Chapters

| # | Chapter | Duration | Topics |
|---|---------|----------|--------|
| 1 | [Prerequisites](./chapter-01-prerequisites/) | 45 min | TypeScript basics: types, functions, classes |
| 2 | [Components](./chapter-02-components/) | 1 hr | Angular components, inputs, outputs |
| 3 | [Control Flow](./chapter-03-control-flow/) | 45 min | @if, @for, @switch directives |
| 4 | [Signals](./chapter-04-signals/) | 1 hr | signal(), computed(), effect() |
| 5 | [Services & DI](./chapter-05-services/) | 1 hr | Injectable services, dependency injection |
| 6 | [HTTP](./chapter-06-http/) | 1 hr | httpResource(), API calls |
| 7 | [Routing](./chapter-07-routing/) | 30 min | Routes, params, guards |

## The App We're Building

**FinTrack** - A stock portfolio tracker where users can:
- View real-time stock prices
- Add/remove stocks from their watchlist
- Track portfolio performance
- See detailed stock information

## Running the App

```bash
npm start
```

Then open http://localhost:4200

Good luck!
