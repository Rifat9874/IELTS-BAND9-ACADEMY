import type { MockTest } from './schema'

/**
 * Early-release mini-mocks. These are clearly labelled as shorter than real IELTS papers
 * (a full Academic Reading paper has 3 passages and 40 questions in 60 minutes).
 */
export const mockTests: MockTest[] = [
  {
    id: 'mini-reading-a', title: 'Mini-mock: Academic Reading A', kind: 'mini', skill: 'reading', ref: 'r-floating-gardens', minutes: 20,
    description: { en: 'One passage, 12 questions, 20 minutes — the time you should aim to spend on one passage in the real test.', bn: 'একটি অনুচ্ছেদ, ১২টি প্রশ্ন, ২০ মিনিট — আসল পরীক্ষায় একটি অনুচ্ছেদে যতটুকু সময় দেওয়া উচিত।' },
  },
  {
    id: 'mini-reading-b', title: 'Mini-mock: Academic Reading B', kind: 'mini', skill: 'reading', ref: 'r-sleep-memory', minutes: 20,
    description: { en: 'One advanced passage with Yes/No/Not Given, matching and short answers, 20 minutes.', bn: 'Yes/No/Not Given, matching ও সংক্ষিপ্ত উত্তরসহ একটি উচ্চতর অনুচ্ছেদ, ২০ মিনিট।' },
  },
  {
    id: 'mini-listening-a', title: 'Mini-mock: Listening Part 1', kind: 'mini', skill: 'listening', ref: 'l-course-enrolment', minutes: 10,
    description: { en: 'Exam-style: the recording plays once, no transcript until you submit. Uses synthesized speech.', bn: 'পরীক্ষার মতো: রেকর্ডিং একবারই বাজবে, জমা না দেওয়া পর্যন্ত ট্রান্সক্রিপ্ট দেখা যাবে না। সিন্থেসাইজড কণ্ঠ ব্যবহৃত।' },
  },
  {
    id: 'mini-listening-b', title: 'Mini-mock: Listening Part 2', kind: 'mini', skill: 'listening', ref: 'l-bike-share', minutes: 10,
    description: { en: 'A monologue played once, followed by multiple-choice and note completion.', bn: 'একবার বাজানো একক বক্তৃতা, তারপর বহুনির্বাচনী ও নোট পূরণ।' },
  },
  {
    id: 'mini-writing-task2', title: 'Timed Writing Task 2', kind: 'mini', skill: 'writing', ref: 'w2-free-university', minutes: 40,
    description: { en: '40 minutes, at least 250 words. Self-assess afterwards with the rubric and model answer. No automated score.', bn: '৪০ মিনিট, কমপক্ষে ২৫০ শব্দ। পরে রুব্রিক ও মডেল উত্তর দিয়ে নিজে মূল্যায়ন করুন। কোনো স্বয়ংক্রিয় স্কোর নেই।' },
  },
]
