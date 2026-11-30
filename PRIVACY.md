# Privacy

**Short version:** no accounts, no tracking, no ads. Your learning data never leaves your device.

## What is stored, and where

| Data | Where | Sent anywhere? |
| --- | --- | --- |
| Learner profile (optional name, level, target band, exam date, schedule, weak skills) | IndexedDB in your browser | No |
| Lesson progress, quiz/practice attempts, mistake notebook, bookmarks, recently viewed | IndexedDB | No |
| Writing drafts and self-assessment checklists | IndexedDB | No |
| Flashcard progress, study plans and completed tasks, activity minutes | IndexedDB | No |
| Theme, language, motivation settings, reading highlights/notes, in-progress answers, "practised" speaking marks | localStorage | No |
| Speaking recordings | Browser memory while the page is open | No — only saved if you click Download |

## What the site does not do

- No analytics, advertising, fingerprinting or third-party trackers.
- No third-party font or CDN requests — fonts are bundled.
- No AI or speech services: speech synthesis runs in your browser. (Some browsers may use their vendor's online voices; that is controlled by your browser, not by this site.)

## Your controls

- **Export** a JSON backup and **import** it on another device: *Settings → Your data*.
- **Erase** everything: *Settings → Erase all local data*, or clear site data in your browser.

## Hosting

The site is served by Vercel. Like any web host, Vercel processes standard request data (such as IP address and user agent) to deliver pages and protect its service. See Vercel's privacy policy.

## External links

Links in the Free Resource Library open other websites, which have their own privacy policies.

## Changes

If a future version adds optional features that process data on a server (for example teacher review or AI feedback), they will be opt-in, clearly disclosed, and this document will be updated first.
