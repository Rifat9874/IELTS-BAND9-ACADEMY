# IELTS Band 9 Academy

**From Absolute Beginner to IELTS Band 9.** A free, bilingual (English / বাংলা) IELTS Academic learning platform. No accounts, no paywalls, no tracking — progress is saved in the learner's own browser.

> This is an independent IELTS preparation platform and is not affiliated with or endorsed by the official IELTS test owners.

---

## Contents

- [Features](#features)
- [Technology stack](#technology-stack)
- [Quick start (local)](#quick-start-local)
- [Commands](#commands)
- [Folder structure](#folder-structure)
- [How to add a new IELTS lesson or practice question without changing application code](#how-to-add-a-new-ielts-lesson-or-practice-question-without-changing-application-code)
- [Deploy: GitHub → Vercel (step by step)](#deploy-github--vercel-step-by-step)
- [Updating the production site](#updating-the-production-site)
- [Common errors and fixes](#common-errors-and-fixes)
- [Testing](#testing)
- [Privacy](#privacy) · [Disclaimers](#educational-disclaimers) · [Licensing](#licensing)
- [Known limitations](#known-limitations) · [Roadmap](#future-development-roadmap)

---

## Features

| Area | What works today |
| --- | --- |
| **Onboarding & level check** | 5-step learner setup (level, target band, exam date, daily time, study days, weak skills) and a 15-question placement check that suggests a starting stage. |
| **Roadmap** | Six stages (Absolute Beginner → Expert / Band 9 preparation) with approximate CEFR labels and an explicit note that CEFR and IELTS are different scales. |
| **Courses & lessons** | 3 courses, 19 lessons. Each lesson: objectives, prerequisites, English explanation with optional Bangla, examples, common mistakes, exercises with explanations, completion tracking (≥60%), next lesson. |
| **Quiz engine** | 9 question types: multiple choice, true/false, True/False/Not Given, Yes/No/Not Given, gap fill (with IELTS word limits), short answer, sentence correction, matching (partial credit), ordering. Deterministic, unit-tested scoring. |
| **Grammar Academy** | Full 22-topic syllabus; topics with lessons link to them, the rest are clearly marked *Coming soon*. |
| **Vocabulary Academy** | 65 entries across 14 topics with Bangla meanings, examples, collocations, word forms, pronunciation (speech synthesis), favourites, spaced-repetition flashcards, quick quiz. |
| **Listening Lab** | 2 original exercises (Part 1 form completion, Part 2 monologue) played with browser speech synthesis — clearly labelled as synthesized. Practice mode (speed, pause, transcript) and exam mode (plays once). |
| **Reading Lab** | 2 original Academic passages, split-screen on desktop / tabbed on mobile, timer, highlighting, notes, question navigator, autosaved answers, evidence-based explanations. |
| **Writing Studio** | 5 Task 1 (line, bar, pie, table, process) with original data and charts, 5 Task 2 (all five essay types). Timer, live word count, plan, useful language, autosaved drafts, self-assessment checklist, 2 model answers, export-for-teacher. **No fake AI scores.** |
| **Speaking Studio** | 12 prompts (Part 1/2/3), Part 2 preparation + speaking countdowns, microphone recording kept in memory, playback, download, checklist, teaching examples, graceful fallback when recording is unavailable. |
| **Mock Test Center** | 5 clearly labelled mini-mocks (timed reading, listening, writing) with auto-submit on time-up. |
| **Band calculator** | Official overall-band rounding (.25 ↑ half band, .75 ↑ whole band) with explanation; approximate raw-score converter for Listening/Academic Reading. |
| **Study planner** | 7/30/60/90/custom-day plans generated from the learner's actual inputs; respects study days, daily minutes, weak skills and exam date; regeneration keeps completed history. |
| **Dashboard & progress** | Today's tasks, streak and daily goal (optional), recommended next lesson, weekly minutes chart, accuracy by skill, mistakes, recently viewed — all from real local data with honest empty states. |
| **Mistake notebook, bookmarks, history** | Wrong answers are collected automatically and resolved when answered correctly later. |
| **Search** | Global search (press `/` or `Ctrl/⌘ K`) across lessons, vocabulary (English or Bangla), practice and resources. |
| **Settings & data** | Language, theme, motivation features, JSON export/import (schema-validated, versioned), erase all local data. |
| **Bilingual** | Every interface string has a Bangla translation; lesson explanations, instructions and feedback are bilingual. Exam questions stay in English. Missing Bangla falls back to English (see [`src/i18n/index.tsx`](src/i18n/index.tsx)). |
| **Resources** | 14 external resources (IELTS.org, British Council, IDP, Cambridge, BBC, Purdue OWL…), each opened and checked on 22 Nov 2026 with access notes. |

## Technology stack

React 19 · TypeScript (strict) · Vite 8 · React Router 7 · Tailwind CSS 4 · shadcn/ui-style components on Radix primitives · Lucide icons · Recharts · Zod · Dexie (IndexedDB) · Vitest + React Testing Library · Playwright + axe-core · ESLint · Vercel.

Fonts (Bricolage Grotesque, Onest, Anek Bangla) are bundled via Fontsource — no third-party font requests.

> **Note on shadcn/ui:** the components in `src/components/ui` follow shadcn/ui's pattern (Radix + `cva` + `tailwind-merge`, copied into the repo) and were written by hand rather than with the shadcn CLI. You can add more with `npx shadcn@latest add <component>` if you want.

## Quick start (local)

1. **Install Node.js 20.19+ (22 LTS recommended)** from <https://nodejs.org> and **Git** from <https://git-scm.com>. Check: `node -v` and `git --version`.
2. **Open the project in VS Code:** unzip the folder, then *File → Open Folder… → `ielts-band9-academy`*. Open a terminal with *Terminal → New Terminal*.
3. **Install dependencies:** `npm install`
4. **Run the dev server:** `npm run dev` → open the printed URL (usually <http://localhost:5173>).
5. **Check the production build:** `npm run build` then `npm run preview` → <http://localhost:4173>. Try a deep link such as <http://localhost:4173/lessons/f-greetings> and refresh it.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server with hot reload |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript only |
| `npm run lint` | ESLint |
| `npm test` | Unit, content-validation and component tests (Vitest) |
| `npm run validate:content` | Only the content validator — run after editing content |
| `npm run test:e2e` | Playwright journeys, mobile, accessibility and deployment checks (first run: `npx playwright install chromium`) |
| `npm run check` | typecheck + lint + test + build — run before every push |

## Folder structure

```
ielts-band9-academy/
├── public/                 static files served as-is (icons, OG image, audio/)
├── src/
│   ├── app/App.tsx         routes (lazy-loaded pages) and router selection
│   ├── components/
│   │   ├── ui/             button, card, badge, tabs, sheet, form controls…
│   │   ├── layout/         header, footer, navigation, search, app shell
│   │   └── common/         page header, notices, timers, bookmarks, error boundary
│   ├── content/            ALL learning content + Zod schemas (edit here to add lessons)
│   │   ├── schema.ts       the shape every lesson/question/passage must follow
│   │   ├── lessons/        foundation.ts, grammar.ts, strategy.ts
│   │   ├── courses.ts      which lessons belong to which course, in order
│   │   ├── vocabulary.ts · reading.ts · listening.ts · writing.ts · speaking.ts
│   │   ├── resources.ts · mockTests.ts · diagnostic.ts · stages.ts · guide.ts
│   │   └── index.ts        lookups and search index
│   ├── features/           quiz engine, listening/reading views, planner, writing charts
│   ├── hooks/              timer, speech synthesis, recorder, data hooks
│   ├── i18n/               en.ts (source of truth), bn.ts, provider with fallback
│   ├── lib/                scoring, band rounding, planner, SRS, IndexedDB, backup
│   ├── pages/              one file per page (some files export two related pages)
│   └── styles/index.css    design tokens (colours, fonts) for light and dark themes
├── tests/unit/             Vitest: scoring, band, planner, storage, content, components
├── tests/e2e/              Playwright: journeys, mobile, a11y, deployment + Vercel simulator
├── vercel.json             SPA rewrite + caching/security headers
└── .github/workflows/ci.yml  lint/test/build on every push (no deploy step)
```

## How to Add a New IELTS Lesson or Practice Question Without Changing Application Code

All content lives in `src/content/` as typed data. Pages, routes, search, the planner and progress tracking pick new items up automatically. You only edit data files.

### Add a lesson

1. Open the right file in `src/content/lessons/` (or create a new one and add it to the `lessons` array in `src/content/index.ts`).
2. Copy an existing lesson object and change it. Required fields:

```ts
{
  id: 'g-modals',                      // lowercase-with-dashes, unique
  courseId: 'grammar-essentials',      // must match a course in courses.ts
  stage: 2,                            // 0–5 (roadmap stage)
  cefr: 'B1',
  title: { en: 'Modal verbs', bn: 'Modal ক্রিয়া' },
  summary: { en: '…', bn: '…' },
  minutes: 20,
  objectives: [{ en: '…', bn: '…' }],
  prerequisites: ['g-present-perfect'],  // ids of earlier lessons (can be [])
  sections: [{ heading: { en: '…', bn: '…' }, body: { en: 'Paragraph 1\n\nParagraph 2', bn: '…' }, examples: [{ en: '…', bn: '…' }] }],
  mistakes: [{ wrong: '…', right: '…', note: { en: '…', bn: '…' } }],
  exercises: [ /* at least 3 questions — see below */ ],
  next: 'g-passive',                   // optional: the lesson to recommend afterwards
  tags: ['grammar', 'intermediate'],
}
```

3. Add the lesson id to the course's `lessonIds` in `src/content/courses.ts` (order = course order).
4. If it covers a Grammar Academy topic, set `lessonId` on that topic in `src/content/grammarTopics.ts` — it will switch from *Coming soon* to *Lesson ready*.
5. Run `npm run validate:content`. It fails with a clear message if anything is wrong.

### Add a question (to a lesson, reading passage or listening exercise)

Every question needs a globally unique `id` and an `explanation` (Bangla `bn` recommended).

```ts
{ id: 'g8-q1', type: 'mcq', prompt: 'You ___ wear a seatbelt. It is the law.', options: ['must', 'might', 'could'], answer: 0, explanation: { en: '…', bn: '…' } }
{ id: 'g8-q2', type: 'tf', prompt: '…', answer: true, explanation: { en: '…' } }
{ id: 'r3-q1', type: 'tfng', prompt: '…', answer: 'NOT GIVEN', explanation: { en: 'Paragraph C …' } }   // ynng: 'YES' | 'NO' | 'NOT GIVEN'
{ id: 'r3-q2', type: 'fill', prompt: 'The raft is made of ___.', answers: ['water hyacinth'], maxWords: 2, explanation: { en: '…' } }
{ id: 'r3-q3', type: 'short', prompt: '…?', answers: ['REM sleep', 'REM'], maxWords: 3, explanation: { en: '…' } }
{ id: 'g8-q3', type: 'correction', prompt: 'Correct the sentence: He must to go.', answers: ['He must go.'], explanation: { en: '…' } }
{ id: 'g8-q4', type: 'matching', prompt: 'Match…', pairs: [{ left: 'must', right: 'obligation' }, { left: 'might', right: 'possibility' }], explanation: { en: '…' } }
{ id: 'g8-q5', type: 'ordering', prompt: 'Put the words in order.', items: ['You', 'should', 'rest'], explanation: { en: '…' } }   // items in the CORRECT order
```

Rules the validator enforces: unique ids; MCQ `answer` is a valid index; no duplicate options; every accepted `fill`/`short` answer fits `maxWords`; matching right-hand values are unique; a perfect answer must score 100%; every lesson/course/mock reference resolves; Task 1 writing tasks have a chart or process steps; model answers meet the word minimum; resource URLs use https.

Answer matching ignores case, extra spaces, curly quotes and trailing punctuation. List every acceptable spelling (`fertiliser`, `fertilizer`) in `answers`.

### Add other content

- **Reading passage** → `reading.ts`: `paragraphs` (labelled A, B, C… automatically) and `groups` of questions. Write evidence (“Paragraph B: …”) in each explanation.
- **Listening exercise** → `listening.ts`: a `script` of lines with `speaker` and `voice: 'a' | 'b'`, plus question `groups`. Spell names letter by letter in the script (“R, A, H…”) so speech synthesis reads them clearly.
- **Writing task** → `writing.ts`: Task 1 needs `chart` (categories + series) or `steps`; `modelAnswer` is optional.
- **Speaking prompt** → `speaking.ts`: Part 2 prompts need a `cueCard`.
- **Vocabulary** → `vocabulary.ts`: use the `v(word, pos, level, topic, meaning, bn, example, extras)` helper. Only list synonyms that are genuinely interchangeable.
- **Resource** → `resources.ts`: open the link yourself first, record the date in `verified`, and describe access honestly (`free`, `free-registration`, `mixed`).
- **Mini-mock** → `mockTests.ts`: point `ref` at an existing reading, listening or writing id.

Then run `npm run check` and commit. See [CONTRIBUTING.md](CONTRIBUTING.md) for the content quality checklist.

## Deploy: GitHub → Vercel (step by step)

This project is configured for **Vercel** (not GitHub Pages). `vercel.json` rewrites every non-file URL to `index.html` so deep links work, and the Vite base path is `/`.

### 1. Create the GitHub repository

1. Sign in at <https://github.com> → **New repository** → name it `ielts-band9-academy` → *Public* or *Private* → **do not** add a README/licence (the project has them) → **Create repository**.

### 2. Commit and push the code

In the VS Code terminal, inside the project folder:

```bash
git init -b main
git add .
git commit -m "Initial release of IELTS Band 9 Academy"
git remote add origin https://github.com/<your-username>/ielts-band9-academy.git
git push -u origin main
```

(If Git asks who you are: `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`.)

### 3. Connect GitHub to Vercel and import

1. Go to <https://vercel.com/signup> and **Continue with GitHub** (choose the free **Hobby** plan).
2. Click **Add New… → Project**, then **Import** next to `ielts-band9-academy` (grant Vercel access to the repo if asked).
3. **Framework preset:** *Vite* (detected automatically).
4. **Confirm build settings:** Root directory `./` · Build command `npm run build` · Output directory `dist` · Install command `npm install`. (These are also set in `vercel.json`.)
5. Optional: no environment variables are required. To force a specific sitemap domain, add `SITE_URL` (e.g. `https://ielts-band9-academy.vercel.app`); otherwise Vercel's own production URL is used automatically.
6. Click **Deploy** and wait about a minute.

### 4. Verify the live site

1. Open the generated `https://<project>.vercel.app` URL.
2. **Test a nested route directly:** open `https://<project>.vercel.app/lessons/f-greetings` in a new tab, then refresh. It must load the lesson, not a 404.
3. **Test on mobile:** open the URL on your phone, open the menu, complete a lesson question, switch to বাংলা.
4. Optional automated check against production:
   `E2E_BASE_URL=https://<project>.vercel.app npx playwright test --project=deployment`

Vercel provides HTTPS automatically. Every push to `main` deploys to production; pushes to other branches and pull requests get **Preview** URLs.

## Updating the production site

```bash
git add .
git commit -m "Add lesson: modal verbs"
git push
```

Vercel rebuilds and redeploys automatically. The GitHub Actions workflow (`.github/workflows/ci.yml`) runs type-check, lint, unit tests, build and Playwright on each push — it does not deploy.

## Common errors and fixes

| Problem | Fix |
| --- | --- |
| `npm install` fails / “Unsupported engine” | Install Node 20.19+ (22 LTS). With nvm: `nvm use` (reads `.nvmrc`). |
| Deep link shows Vercel 404 | Make sure `vercel.json` is in the repository root and contains the `rewrites` rule; redeploy. |
| Blank page after deploy | Check Vercel's build log; run `npm run build` locally and fix errors. Output directory must be `dist`. |
| Build fails on Vercel but works locally | Commit `package-lock.json`; make sure Node version in Vercel *Project Settings → General* is 20 or 22. |
| `validate:content` fails | Read the message: it names the question id and the problem (e.g. answer longer than `maxWords`). |
| No audio in Listening Lab | The browser lacks speech synthesis voices. Try Chrome/Edge/Safari; on Linux install voices. Transcript-only use is not recorded as listening practice. |
| Recording doesn't start | Allow microphone access for the site; recording needs HTTPS (Vercel provides it) or `localhost`. |
| Progress disappeared | Browser data was cleared or private mode was used. Use *Settings → Export backup* regularly. |
| `git push` rejected | Run `git pull --rebase origin main`, resolve conflicts, push again. |

## Testing

Results from the most recent local run (22 Nov 2026):

- **TypeScript** strict: pass · **ESLint**: pass · **Production build**: pass (main JS 281 kB / 87 kB gzip; pages are code-split)
- **Vitest** — 44 tests: scoring for all question types, band rounding incl. .25/.75 boundaries, raw-score conversion, planner rules, backup round-trip and rejection of malformed files, defensive reads, streaks, spaced repetition, content validation of the whole library, language/theme switching, quiz submission and retry, timer, search.
- **Playwright** — 48 tests: Journeys 1–4 from the brief, settings/export/erase in Bangla, mobile drawer + reading panes + no horizontal overflow, Journey 5 deployment checks (deep links, refresh, assets, 404) against a local server that applies `vercel.json`'s rewrites, and **axe-core WCAG 2.2 AA scans on 17 pages × light/dark with zero serious or critical violations**.

Run `E2E_BASE_URL=https://<your-site> npx playwright test --project=deployment` after deploying to repeat Journey 5 against the real Vercel site.

## Privacy

No accounts, analytics, ads or tracking scripts. All learner data is stored in IndexedDB on the learner's device; preferences in localStorage. Recordings stay in memory unless downloaded. Details: [PRIVACY.md](PRIVACY.md) and the in-app Privacy page.

## Educational disclaimers

All passages, scripts, questions and model answers are original practice material, not official IELTS content. Practice accuracy and estimated bands are not official scores, and no score is guaranteed. Writing and Speaking are **not** machine-scored.

## Licensing

- Application code: [MIT](LICENSE).
- Original learning content in `src/content/`: [CC BY-SA 4.0](CONTENT-LICENSE.md).
- Third-party resources are only linked, never copied, and keep their own terms. Fonts are under the SIL Open Font License via Fontsource.

## Hosting limits

Vercel **Hobby** is free for personal, non-commercial projects and has usage limits (bandwidth, build minutes and others — check Vercel's current pricing page). This site is fully static, so it uses no serverless functions. If you add advertising, sponsorships, paid services or expect heavy traffic, move to Vercel Pro or another host (e.g. Cloudflare Pages or Netlify, which also serve static SPAs; add their equivalent SPA rewrite).

## Known limitations

- **Listening audio** is browser speech synthesis: voices vary by device and are less natural than human recordings, and only two exercises exist so far. Map-labelling questions are not included yet.
- **Writing/Speaking feedback** is self-assessment plus model answers and teacher export; there is no automated scoring (by design). Only 2 of 10 writing tasks have model answers.
- **Mocks** are mini-mocks only; no full-length 40-question papers yet.
- **Grammar Academy:** 7 of 22 topics have dedicated lessons; several topics link to the lesson that covers them most directly.
- **Lesson content** reaches Stage 4 (Task 1 overview, Task 2 structure); Stage 5 currently relies on mocks and the mistake notebook.
- **General Training** Reading/Writing modules are not built yet.
- **Speaking “practised” marks** are stored in localStorage and are not included in the JSON backup.
- **SEO:** as a client-rendered SPA, every route serves the same initial HTML; page titles and descriptions are set at runtime. Google renders JavaScript, but social previews use the default Open Graph tags. Pre-rendering (e.g. Vite SSG or React Router pre-render) would improve this.
- **Single-device progress:** no sync between devices except via export/import.

## Future development roadmap

1. More content in reviewed batches toward the targets (30+ lessons, 200+ words, 10 passages, 8 listening sets with human-recorded audio, 30 writing tasks with models, 50 speaking prompts) and full-length mocks.
2. Map/diagram labelling for Listening; matching-headings UI with a heading bank.
3. Pre-rendered public pages for SEO.
4. Optional teacher-review workflow and, later, server-side AI feedback clearly labelled as an estimate (never in the client bundle, with consent and data-processing disclosure).
5. Optional multi-device sync with accounts — only if learners ask for it.
