# Contributing to IELTS Band 9 Academy

Thank you for helping learners. The most valuable contributions are **accurate, original learning content**. You do not need to change application code to add content — see *How to Add a New IELTS Lesson or Practice Question* in the [README](README.md).

## Content quality checklist

Before opening a pull request, check every item:

**Accuracy**
- [ ] Every explanation is correct. If you are unsure about a grammar point, check a reliable reference (e.g. British Council LearnEnglish, Cambridge Dictionary).
- [ ] IELTS facts (timings, word counts, scoring) match current official sources (ielts.org, British Council, IDP, Cambridge English).
- [ ] Each auto-marked question has exactly one defensible answer, and every acceptable spelling is listed in `answers`.
- [ ] Reading explanations cite evidence: “Paragraph C: …”. TFNG/YNNG answers were checked against the passage sentence by sentence.
- [ ] Listening answers appear clearly in the script; distractors (e.g. a changed day) are resolved in the script.

**Originality and licensing**
- [ ] Passages, scripts, questions and model answers are your own writing. **Never copy** from Cambridge IELTS books, official sample tests, or other websites.
- [ ] Chart data for Writing Task 1 is invented and labelled with fictional names (Country A, B, C) unless it comes from an openly licensed source that you credit.
- [ ] You agree that your content is released under CC BY-SA 4.0.

**Learner experience**
- [ ] Bangla (`bn`) is provided for titles, summaries, section bodies, objectives and explanations, written naturally (not machine-literal). Keep IELTS terms (Task 1, band, True/False/Not Given) in English.
- [ ] Language level matches the lesson's stage and CEFR label.
- [ ] Vocabulary synonyms are genuinely interchangeable in context; avoid unnatural “fancy” words.
- [ ] No promises of a score, no invented statistics, no fictional testimonials.

**Technical**
- [ ] `npm run validate:content` passes.
- [ ] `npm run check` passes.
- [ ] New external links were opened and checked; `verified` date updated.

## Code contributions

- TypeScript strict mode; keep components small and accessible (labels, keyboard support, focus states, `lang` attributes on mixed-language text).
- Add or update tests for logic changes (`tests/unit`) and user journeys (`tests/e2e`).
- New interface text goes in `src/i18n/en.ts` **and** `src/i18n/bn.ts`. Missing Bangla falls back to English, but please translate.
- Do not add analytics, trackers, paid APIs, or secrets to the client bundle.

## Pull requests

1. Create a branch: `git checkout -b content/modal-verbs`.
2. Commit with a clear message.
3. Push and open a pull request. Vercel will post a Preview URL — check your changes there on desktop and mobile.
