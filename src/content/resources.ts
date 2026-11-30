import type { Resource } from './schema'

/**
 * External resources. Every URL below was opened and checked on the "verified" date.
 * Access notes describe what the provider's page said at that time; providers can change terms.
 */
const V = '2026-11-22'
export const resources: Resource[] = [
  {
    id: 'ielts-sample-questions', title: 'IELTS sample test questions', provider: 'IELTS (ielts.org)',
    url: 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions',
    skills: ['official', 'listening', 'reading', 'writing', 'speaking'], level: 'all', access: 'free', verified: V,
    description: { en: 'Official sample questions and practice papers from the IELTS test partners.', bn: 'IELTS টেস্ট পার্টনারদের অফিশিয়াল নমুনা প্রশ্ন ও অনুশীলন পত্র।' },
  },
  {
    id: 'ielts-prep-resources', title: 'IELTS preparation resources', provider: 'IELTS (ielts.org)',
    url: 'https://ielts.org/take-a-test/preparation-resources',
    skills: ['official', 'writing'], level: 'all', access: 'mixed', verified: V,
    description: { en: 'Hub linking official sample tests, scoring videos, apps, webinars and books. Some items are paid.', bn: 'অফিশিয়াল নমুনা টেস্ট, স্কোরিং ভিডিও, অ্যাপ, ওয়েবিনার ও বইয়ের লিংক। কিছু জিনিস পেইড।' },
  },
  {
    id: 'ielts-scoring-detail', title: 'IELTS scoring in detail', provider: 'IELTS (ielts.org)',
    url: 'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail',
    skills: ['official', 'scoring'], level: 'all', access: 'free', verified: V,
    description: { en: 'How section and overall band scores are calculated and what each band means.', bn: 'সেকশন ও ওভারঅল ব্যান্ড স্কোর কীভাবে হিসাব হয় এবং প্রতিটি ব্যান্ডের অর্থ।' },
  },
  {
    id: 'bc-practice-tests', title: 'Free IELTS practice and sample tests', provider: 'British Council',
    url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests',
    skills: ['official', 'listening', 'reading', 'writing', 'speaking'], level: 'all', access: 'free', verified: V,
    description: { en: 'Free Academic and General Training practice tests for all four skills.', bn: 'চারটি দক্ষতার জন্য বিনামূল্যে Academic ও General Training অনুশীলন টেস্ট।' },
  },
  {
    id: 'bc-test-format', title: 'IELTS test format', provider: 'British Council',
    url: 'https://takeielts.britishcouncil.org/take-ielts/test-format',
    skills: ['official', 'exam-day'], level: 'beginner', access: 'free', verified: V,
    description: { en: 'A clear description of each part of the test and the skills it assesses.', bn: 'পরীক্ষার প্রতিটি অংশ ও যাচাইকৃত দক্ষতার স্পষ্ট বিবরণ।' },
  },
  {
    id: 'idp-prepare', title: 'Prepare for IELTS', provider: 'IDP IELTS',
    url: 'https://ielts.idp.com/prepare',
    skills: ['official', 'speaking', 'listening', 'reading'], level: 'all', access: 'mixed', verified: V,
    description: { en: 'Practice tests, podcasts, speaking videos and test-day tips. Courses and masterclasses may be paid.', bn: 'অনুশীলন টেস্ট, পডকাস্ট, স্পিকিং ভিডিও ও পরীক্ষার দিনের টিপস। কোর্স ও মাস্টারক্লাস পেইড হতে পারে।' },
  },
  {
    id: 'idp-bd-scores', title: 'IELTS scores explained (Bangladesh)', provider: 'IDP IELTS',
    url: 'https://ielts.idp.com/bangladesh/results/scores',
    skills: ['official', 'scoring'], level: 'all', access: 'free', verified: V,
    description: { en: 'IDP Bangladesh page on how band scores and overall rounding work.', bn: 'IDP বাংলাদেশের পেজ — ব্যান্ড স্কোর ও ওভারঅল রাউন্ডিং কীভাবে কাজ করে।' },
  },
  {
    id: 'cambridge-format', title: 'IELTS test format', provider: 'Cambridge English',
    url: 'https://www.cambridgeenglish.org/exams/ielts/test-format/',
    skills: ['official', 'exam-day'], level: 'all', access: 'free', verified: V,
    description: { en: 'Timings and question counts for each paper, with a link to how IELTS relates to the CEFR.', bn: 'প্রতিটি অংশের সময় ও প্রশ্নসংখ্যা, এবং CEFR-এর সঙ্গে IELTS-এর সম্পর্কের লিংক।' },
  },
  {
    id: 'learnenglish', title: 'LearnEnglish', provider: 'British Council',
    url: 'https://learnenglish.britishcouncil.org/',
    skills: ['grammar', 'vocabulary', 'listening', 'reading', 'writing', 'speaking'], level: 'beginner', access: 'free', verified: V,
    description: { en: 'Free grammar, vocabulary and skills lessons organised by CEFR level (A1–C1).', bn: 'CEFR স্তর (A1–C1) অনুযায়ী সাজানো বিনামূল্যে গ্রামার, শব্দভান্ডার ও দক্ষতার পাঠ।' },
  },
  {
    id: 'bbc-learning-english', title: 'BBC Learning English', provider: 'BBC',
    url: 'https://www.bbc.co.uk/learningenglish',
    skills: ['listening', 'pronunciation', 'vocabulary', 'grammar'], level: 'all', access: 'free', verified: V,
    description: { en: 'Free programmes such as 6 Minute English, with transcripts, quizzes and pronunciation lessons.', bn: '6 Minute English-এর মতো বিনামূল্যে প্রোগ্রাম — ট্রান্সক্রিপ্ট, কুইজ ও উচ্চারণ পাঠসহ।' },
  },
  {
    id: 'write-and-improve', title: 'Write & Improve', provider: 'Cambridge University Press & Assessment',
    url: 'https://writeandimprove.com/',
    skills: ['writing', 'grammar'], level: 'intermediate', access: 'free', verified: V,
    description: { en: 'Free automated feedback on your writing with a CEFR-linked result. Registration is optional (to save work). Its result is a CEFR estimate, not an IELTS band.', bn: 'আপনার লেখার ওপর বিনামূল্যে স্বয়ংক্রিয় ফিডব্যাক ও CEFR-সংযুক্ত ফল। নিবন্ধন ঐচ্ছিক (কাজ সংরক্ষণের জন্য)। এর ফল CEFR অনুমান, IELTS ব্যান্ড নয়।' },
  },
  {
    id: 'purdue-owl', title: 'Purdue OWL — General Writing', provider: 'Purdue University',
    url: 'https://owl.purdue.edu/owl/general_writing/index.html',
    skills: ['writing', 'grammar'], level: 'advanced', access: 'free', verified: V,
    description: { en: 'Guides on academic writing, thesis statements, paragraphing, grammar and punctuation.', bn: 'একাডেমিক লেখা, thesis statement, অনুচ্ছেদ গঠন, গ্রামার ও যতিচিহ্নের গাইড।' },
  },
  {
    id: 'awl', title: 'Academic Word List (AWL)', provider: 'EAP Foundation',
    url: 'https://www.eapfoundation.com/vocab/academic/awllists/',
    skills: ['vocabulary'], level: 'advanced', access: 'free', verified: V,
    description: { en: 'The 570 word families that appear frequently in academic texts, grouped into 10 sublists.', bn: 'একাডেমিক লেখায় প্রায়ই ব্যবহৃত ৫৭০টি শব্দ-পরিবার, ১০টি উপতালিকায় সাজানো।' },
  },
  {
    id: 'youglish', title: 'YouGlish', provider: 'YouGlish',
    url: 'https://youglish.com/',
    skills: ['pronunciation', 'listening'], level: 'all', access: 'free', verified: V,
    description: { en: 'Hear how a word is pronounced in real video clips, filtered by accent (UK, US, Australian and more).', bn: 'আসল ভিডিও ক্লিপে শব্দের উচ্চারণ শুনুন, উচ্চারণভঙ্গি (UK, US, অস্ট্রেলিয়ান ইত্যাদি) অনুযায়ী।' },
  },
]
