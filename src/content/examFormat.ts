import type { Localized } from './schema'

export interface FormatPart {
  name: Localized
  detail: Localized
}

export interface SkillFormat {
  time: Localized
  questions: Localized
  parts: FormatPart[]
  /** Question types (kept in English, as they appear on the real test). */
  types: string[]
  keyPoints: Localized[]
}

/** What each section of the IELTS Academic test looks like. Shown at the top of every skill page. */
export const examFormat: Record<'listening' | 'reading' | 'writing' | 'speaking', SkillFormat> = {
  listening: {
    time: { en: 'About 30 minutes', bn: 'প্রায় ৩০ মিনিট' },
    questions: { en: '40 questions · 4 parts × 10', bn: '৪০টি প্রশ্ন · ৪টি অংশ × ১০' },
    parts: [
      { name: { en: 'Part 1 · Dialogue', bn: 'Part 1 · কথোপকথন' }, detail: { en: 'Two people in an everyday situation (booking, enquiry). Slowest speed.', bn: 'দৈনন্দিন পরিস্থিতিতে দুইজন (বুকিং, খোঁজখবর)। সবচেয়ে ধীর গতি।' } },
      { name: { en: 'Part 2 · Monologue', bn: 'Part 2 · একক বক্তৃতা' }, detail: { en: 'One speaker on an everyday topic (a tour, a welcome talk).', bn: 'দৈনন্দিন বিষয়ে একজন বক্তা (ট্যুর, স্বাগত বক্তৃতা)।' } },
      { name: { en: 'Part 3 · Dialogue', bn: 'Part 3 · কথোপকথন' }, detail: { en: 'Two or more people in an academic setting (students and a tutor).', bn: 'একাডেমিক পরিবেশে দুই বা ততোধিক ব্যক্তি (শিক্ষার্থী ও টিউটর)।' } },
      { name: { en: 'Part 4 · Monologue', bn: 'Part 4 · একক বক্তৃতা' }, detail: { en: 'A university-style lecture. Fastest and hardest part.', bn: 'বিশ্ববিদ্যালয়ের মতো লেকচার। সবচেয়ে দ্রুত ও কঠিন অংশ।' } },
    ],
    types: ['Multiple choice', 'Form / note completion', 'Sentence completion', 'Summary completion'],
    keyPoints: [
      { en: 'The recording plays ONCE. Read the questions before each part starts.', bn: 'রেকর্ডিং একবারই বাজে। প্রতিটি অংশ শুরুর আগে প্রশ্ন পড়ে নিন।' },
      { en: 'Questions paraphrase the recording: "every fortnight" in the audio may be "every two weeks" in the question.', bn: 'প্রশ্নে রেকর্ডিংয়ের paraphrase থাকে: অডিওর "every fortnight" প্রশ্নে "every two weeks" হতে পারে।' },
      { en: 'Watch for distractors: speakers often change their minds ("Tuesday… no, Thursday").', bn: 'বিভ্রান্তি খেয়াল করুন: বক্তা প্রায়ই মত বদলান ("Tuesday… না, Thursday")।' },
    ],
  },
  reading: {
    time: { en: '60 minutes (no extra transfer time)', bn: '৬০ মিনিট (বাড়তি সময় নেই)' },
    questions: { en: '40 questions · 3 passages × 13–14', bn: '৪০টি প্রশ্ন · ৩টি প্যাসেজ × ১৩–১৪' },
    parts: [
      { name: { en: 'Passage 1', bn: 'প্যাসেজ ১' }, detail: { en: '13 questions. Usually the most factual and easiest. Aim for 17–18 minutes.', bn: '১৩টি প্রশ্ন। সাধারণত সবচেয়ে তথ্যভিত্তিক ও সহজ। ১৭–১৮ মিনিট লক্ষ্য রাখুন।' } },
      { name: { en: 'Passage 2', bn: 'প্যাসেজ ২' }, detail: { en: '13 questions. Often matching headings or matching information. About 20 minutes.', bn: '১৩টি প্রশ্ন। প্রায়ই শিরোনাম বা তথ্য মেলানো। প্রায় ২০ মিনিট।' } },
      { name: { en: 'Passage 3', bn: 'প্যাসেজ ৩' }, detail: { en: '14 questions. The longest and most argumentative, with the writer\'s views. About 22 minutes.', bn: '১৪টি প্রশ্ন। সবচেয়ে দীর্ঘ ও যুক্তিনির্ভর, লেখকের মতসহ। প্রায় ২২ মিনিট।' } },
    ],
    types: ['True / False / Not Given', 'Yes / No / Not Given', 'Matching headings', 'Matching information (which paragraph)', 'Matching features (people)', 'Summary / note completion', 'Multiple choice'],
    keyPoints: [
      { en: 'NOT GIVEN means the passage says nothing about it — don\'t use your own knowledge.', bn: 'NOT GIVEN মানে প্যাসেজে এ বিষয়ে কিছুই বলা নেই — নিজের জ্ঞান ব্যবহার করবেন না।' },
      { en: 'Matching headings: read the first and last sentence of each paragraph to find its main idea.', bn: 'শিরোনাম মেলানো: মূল ভাব খুঁজতে প্রতিটি প্যারার প্রথম ও শেষ বাক্য পড়ুন।' },
      { en: 'Completion answers must be copied from the passage and must not go over the word limit.', bn: 'পূরণের উত্তর প্যাসেজ থেকে হুবহু নিতে হবে এবং শব্দসীমা পার হবে না।' },
    ],
  },
  writing: {
    time: { en: '60 minutes for both tasks', bn: 'দুটি টাস্কের জন্য মোট ৬০ মিনিট' },
    questions: { en: '2 tasks · Task 2 counts double', bn: '২টি টাস্ক · Task 2-এর গুরুত্ব দ্বিগুণ' },
    parts: [
      { name: { en: 'Task 1 · Report (20 min)', bn: 'Task 1 · রিপোর্ট (২০ মিনিট)' }, detail: { en: 'At least 150 words describing a pie chart, bar chart, line graph, table, map or process. Report the main features and compare — no opinions.', bn: 'পাই চার্ট, বার চার্ট, লাইন গ্রাফ, টেবিল, ম্যাপ বা প্রক্রিয়া বর্ণনা করে কমপক্ষে ১৫০ শব্দ। মূল বৈশিষ্ট্য ও তুলনা — কোনো মতামত নয়।' } },
      { name: { en: 'Task 2 · Essay (40 min)', bn: 'Task 2 · রচনা (৪০ মিনিট)' }, detail: { en: 'At least 250 words. Often "To what extent do you agree or disagree?". Four paragraphs: Introduction → Argument 1 → Argument 2 → Conclusion.', bn: 'কমপক্ষে ২৫০ শব্দ। প্রায়ই "To what extent do you agree or disagree?"। চারটি অনুচ্ছেদ: ভূমিকা → যুক্তি ১ → যুক্তি ২ → উপসংহার।' } },
    ],
    types: ['Pie chart', 'Bar chart', 'Line graph', 'Table', 'Process', 'Agree / disagree', 'Discussion', 'Problem / solution', 'Advantages / disadvantages'],
    keyPoints: [
      { en: 'There is no right or wrong answer. Examiners judge how well you deliver: Task Response, Coherence & Cohesion, Lexical Resource, Grammar.', bn: 'সঠিক বা ভুল উত্তর নেই। পরীক্ষক দেখেন আপনি কতটা ভালোভাবে উপস্থাপন করেন: Task Response, Coherence & Cohesion, Lexical Resource, Grammar।' },
      { en: 'Task 1 needs an overview (the big picture) — it is the most common thing students forget.', bn: 'Task 1-এ overview (সার্বিক চিত্র) লাগবে — শিক্ষার্থীরা সবচেয়ে বেশি এটিই ভুলে যায়।' },
      { en: 'Task 2: state your position in the introduction and keep it the same until the conclusion.', bn: 'Task 2: ভূমিকায় অবস্থান বলুন এবং উপসংহার পর্যন্ত একই রাখুন।' },
    ],
  },
  speaking: {
    time: { en: '11–14 minutes, face to face', bn: '১১–১৪ মিনিট, সরাসরি' },
    questions: { en: '3 parts', bn: '৩টি অংশ' },
    parts: [
      { name: { en: 'Part 1 · Introduction (4–5 min)', bn: 'Part 1 · পরিচিতি (৪–৫ মিনিট)' }, detail: { en: '5–7+ short questions about you: name, hometown, work or study, photographs, free time. Answer in 2–3 sentences.', bn: 'আপনাকে নিয়ে ৫–৭+ ছোট প্রশ্ন: নাম, শহর, কাজ বা পড়াশোনা, ছবি, অবসর। ২–৩ বাক্যে উত্তর দিন।' } },
      { name: { en: 'Part 2 · Cue card (3–4 min)', bn: 'Part 2 · কিউ কার্ড (৩–৪ মিনিট)' }, detail: { en: '1 minute to prepare, then speak for up to 2 minutes about a person, place, object, event or experience.', bn: '১ মিনিট প্রস্তুতি, তারপর একজন ব্যক্তি, জায়গা, বস্তু, ঘটনা বা অভিজ্ঞতা নিয়ে ২ মিনিট পর্যন্ত বলা।' } },
      { name: { en: 'Part 3 · Discussion (4–5 min)', bn: 'Part 3 · আলোচনা (৪–৫ মিনিট)' }, detail: { en: '5–7 deeper questions linked to the cue card. Give long answers with opinions, reasons and examples ("why?").', bn: 'কিউ কার্ড-সম্পর্কিত ৫–৭টি গভীর প্রশ্ন। মত, কারণ ও উদাহরণসহ দীর্ঘ উত্তর দিন ("কেন?")।' } },
    ],
    types: ['Person', 'Place', 'Object', 'Event', 'Experience'],
    keyPoints: [
      { en: 'There is no incorrect answer. You are scored on Fluency & Coherence, Vocabulary, Grammar and Pronunciation — how well you explain, not what you say.', bn: 'ভুল উত্তর বলে কিছু নেই। স্কোর হয় Fluency & Coherence, Vocabulary, Grammar ও Pronunciation-এ — কী বলছেন নয়, কতটা ভালোভাবে ব্যাখ্যা করছেন।' },
      { en: 'Use real experiences from your life. They are easier to talk about and sound natural.', bn: 'নিজের জীবনের বাস্তব অভিজ্ঞতা ব্যবহার করুন। এগুলো নিয়ে বলা সহজ এবং স্বাভাবিক শোনায়।' },
      { en: 'Part 3 formula: opinion → reason → example → the other side.', bn: 'Part 3 সূত্র: মত → কারণ → উদাহরণ → অন্য দিক।' },
    ],
  },
}

export interface Criterion {
  name: string
  desc: Localized
}

/** Public band-descriptor criteria in plain language. Used for self-assessment; this platform never auto-scores writing or speaking. */
export const writingAssessment: Criterion[] = [
  { name: 'Task Achievement / Task Response', desc: { en: 'Answer every part of the question. Task 1: a clear overview and key comparisons. Task 2: a clear position, supported by relevant, well-developed ideas and examples.', bn: 'প্রশ্নের প্রতিটি অংশের উত্তর দিন। Task 1: স্পষ্ট overview ও মূল তুলনা। Task 2: স্পষ্ট অবস্থান, প্রাসঙ্গিক ও বিকশিত যুক্তি ও উদাহরণসহ।' } },
  { name: 'Coherence and Cohesion', desc: { en: 'Logical paragraphs with one central idea each. Linking words used naturally, not mechanically.', bn: 'প্রতিটি অনুচ্ছেদে একটি মূল ভাবনাসহ যৌক্তিক বিন্যাস। সংযোগ-শব্দ স্বাভাবিকভাবে ব্যবহার।' } },
  { name: 'Lexical Resource', desc: { en: 'Precise, varied vocabulary and natural collocations, with accurate spelling and word forms.', bn: 'নির্ভুল ও বৈচিত্র্যময় শব্দ, স্বাভাবিক collocation, সঠিক বানান ও শব্দরূপ।' } },
  { name: 'Grammatical Range and Accuracy', desc: { en: 'A mix of simple and complex sentences, with most sentences free of errors.', bn: 'সরল ও জটিল বাক্যের মিশ্রণ, বেশিরভাগ বাক্য নির্ভুল।' } },
]

export const speakingAssessment: Criterion[] = [
  { name: 'Fluency and Coherence', desc: { en: 'Speak at length without long pauses, and connect your ideas logically (because, so, however, for example).', bn: 'দীর্ঘ বিরতি ছাড়া বিস্তারিত বলুন এবং ভাবনাগুলো যৌক্তিকভাবে যুক্ত করুন (because, so, however, for example)।' } },
  { name: 'Lexical Resource', desc: { en: 'Use precise words and some less common expressions. If you don\'t know a word, paraphrase it.', bn: 'নির্ভুল শব্দ ও কিছু কম প্রচলিত অভিব্যক্তি ব্যবহার করুন। শব্দ না জানলে paraphrase করুন।' } },
  { name: 'Grammatical Range and Accuracy', desc: { en: 'Use a variety of structures (past, present perfect, conditionals, relative clauses) with few errors.', bn: 'বিভিন্ন কাঠামো (past, present perfect, conditional, relative clause) কম ভুলে ব্যবহার করুন।' } },
  { name: 'Pronunciation', desc: { en: 'Be easy to understand, with natural stress and intonation. Your accent does not matter.', bn: 'সহজে বোঝা যায় এমনভাবে, স্বাভাবিক স্বরভঙ্গিতে বলুন। আপনার উচ্চারণের আঞ্চলিকতা কোনো সমস্যা নয়।' } },
]
