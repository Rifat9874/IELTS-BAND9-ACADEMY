import type { Localized } from './schema'

export interface Stage {
  id: number
  name: Localized
  cefr: string
  description: Localized
  topics: Localized[]
  courseIds: string[]
  practice: string[]
}

/** The beginner-to-expert roadmap. CEFR labels are approximate; IELTS bands are a separate scale. */
export const stages: Stage[] = [
  {
    id: 0, cefr: 'Pre-A1 – A1',
    name: { en: 'Absolute Beginner', bn: 'একেবারে নতুন' },
    description: { en: 'For learners with very little English. Build sounds, basic words and simple sentences.', bn: 'যাদের ইংরেজি জ্ঞান খুব সামান্য। উচ্চারণ, মৌলিক শব্দ ও সহজ বাক্য তৈরি শিখুন।' },
    topics: [
      { en: 'Alphabet, sounds and pronunciation', bn: 'বর্ণমালা, ধ্বনি ও উচ্চারণ' },
      { en: 'Introductions and everyday words', bn: 'পরিচয় ও দৈনন্দিন শব্দ' },
      { en: 'Pronouns, "to be", articles', bn: 'সর্বনাম, "to be", আর্টিকেল' },
      { en: 'Word order and the present simple', bn: 'শব্দক্রম ও present simple' },
    ],
    courseIds: ['foundation'], practice: ['/vocabulary'],
  },
  {
    id: 1, cefr: 'A2',
    name: { en: 'Elementary', bn: 'প্রাথমিক' },
    description: { en: 'Handle everyday conversations, past events and short texts.', bn: 'দৈনন্দিন কথোপকথন, অতীতের ঘটনা ও ছোট লেখা বুঝতে ও বলতে পারা।' },
    topics: [
      { en: 'Past simple and prepositions', bn: 'Past simple ও preposition' },
      { en: 'Questions and answers', bn: 'প্রশ্ন ও উত্তর' },
      { en: 'Everyday listening', bn: 'দৈনন্দিন শোনা' },
    ],
    courseIds: ['grammar-essentials'], practice: ['/listening/l-course-enrolment', '/speaking'],
  },
  {
    id: 2, cefr: 'B1',
    name: { en: 'Intermediate', bn: 'মধ্যবর্তী' },
    description: { en: 'Read longer texts, write paragraphs and speak with growing confidence.', bn: 'দীর্ঘ লেখা পড়া, অনুচ্ছেদ লেখা এবং ক্রমবর্ধমান আত্মবিশ্বাসে কথা বলা।' },
    topics: [
      { en: 'Present perfect and agreement', bn: 'Present perfect ও কর্তা-ক্রিয়ার মিল' },
      { en: 'Collocations and topic vocabulary', bn: 'Collocation ও বিষয়ভিত্তিক শব্দ' },
      { en: 'Introduction to academic English', bn: 'একাডেমিক ইংরেজির পরিচিতি' },
    ],
    courseIds: ['grammar-essentials'], practice: ['/listening/l-bike-share', '/reading'],
  },
  {
    id: 3, cefr: 'B2',
    name: { en: 'Upper Intermediate', bn: 'উচ্চ-মধ্যবর্তী' },
    description: { en: 'Learn IELTS task types, paraphrasing and essay organisation.', bn: 'IELTS প্রশ্নধরন, paraphrasing ও রচনার গঠন শিখুন।' },
    topics: [
      { en: 'Passive, conditionals, relative clauses', bn: 'Passive, conditional, relative clause' },
      { en: 'Paraphrasing and True/False/Not Given', bn: 'Paraphrasing ও True/False/Not Given' },
      { en: 'Natural speaking', bn: 'স্বাভাবিকভাবে কথা বলা' },
    ],
    courseIds: ['grammar-essentials', 'ielts-strategy'], practice: ['/reading/r-floating-gardens', '/writing'],
  },
  {
    id: 4, cefr: 'C1',
    name: { en: 'Advanced', bn: 'উচ্চতর' },
    description: { en: 'Handle complex academic texts, develop arguments and manage time in mock tests.', bn: 'জটিল একাডেমিক লেখা, যুক্তি বিকাশ এবং মক টেস্টে সময় ব্যবস্থাপনা।' },
    topics: [
      { en: 'Task 1 overviews and Task 2 structure', bn: 'Task 1 ওভারভিউ ও Task 2 কাঠামো' },
      { en: 'Precise vocabulary and grammar accuracy', bn: 'নির্ভুল শব্দচয়ন ও গ্রামার' },
      { en: 'Timed practice', bn: 'সময় ধরে অনুশীলন' },
    ],
    courseIds: ['ielts-strategy'], practice: ['/reading/r-sleep-memory', '/mock-tests'],
  },
  {
    id: 5, cefr: 'C1 – C2',
    name: { en: 'Expert / Band 9 preparation', bn: 'বিশেষজ্ঞ / ব্যান্ড ৯ প্রস্তুতি' },
    description: { en: 'Aim for near-perfect accuracy, nuanced speaking and rigorous error analysis.', bn: 'প্রায় নিখুঁত নির্ভুলতা, সূক্ষ্ম বক্তব্য ও কঠোর ভুল-বিশ্লেষণের লক্ষ্য।' },
    topics: [
      { en: 'Mock-test error analysis', bn: 'মক টেস্টের ভুল বিশ্লেষণ' },
      { en: 'Complex Part 3 discussion', bn: 'জটিল Part 3 আলোচনা' },
      { en: 'Personal weakness reduction', bn: 'ব্যক্তিগত দুর্বলতা কমানো' },
    ],
    courseIds: ['ielts-strategy'], practice: ['/mock-tests', '/mistakes'],
  },
]
