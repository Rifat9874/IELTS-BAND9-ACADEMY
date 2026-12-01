import type { ListeningTest, ReadingTest, SpeakingTest, WritingTest } from '../schema'

export { listeningTest1Parts } from './listeningTest1'
export { readingTest1Passages } from './readingTest1'

/** Full-length tests. Each one can be taken in Practice mode (help, no pressure) or Exam mode (real timing). */
export const listeningTests: ListeningTest[] = [
  {
    id: 'listening-test-1',
    title: 'Listening Test 1',
    description: {
      en: '4 parts, 40 questions, about 30 minutes. A conversation, a talk, an academic discussion and a lecture, each a little faster than the last.',
      bn: '৪টি অংশ, ৪০টি প্রশ্ন, প্রায় ৩০ মিনিট। একটি কথোপকথন, একটি বক্তৃতা, একটি একাডেমিক আলোচনা ও একটি লেকচার — প্রতিটি আগেরটির চেয়ে একটু দ্রুত।',
    },
    parts: ['lt1-p1', 'lt1-p2', 'lt1-p3', 'lt1-p4'],
  },
]

export const readingTests: ReadingTest[] = [
  {
    id: 'reading-test-1',
    title: 'Academic Reading Test 1',
    description: {
      en: '3 passages, 40 questions, 60 minutes. True/False/Not Given, matching headings, matching information, matching people, summary and note completion.',
      bn: '৩টি প্যাসেজ, ৪০টি প্রশ্ন, ৬০ মিনিট। True/False/Not Given, শিরোনাম মেলানো, তথ্য মেলানো, ব্যক্তি মেলানো, সারাংশ ও নোট পূরণ।',
    },
    passages: ['rt1-p1', 'rt1-p2', 'rt1-p3'],
  },
]

export const writingTests: WritingTest[] = [
  {
    id: 'writing-test-1',
    title: 'Writing Test 1',
    description: { en: 'Task 1: pie chart (household waste). Task 2: agree/disagree essay (children and social media). 60 minutes.', bn: 'Task 1: পাই চার্ট (গৃহস্থালি বর্জ্য)। Task 2: একমত/দ্বিমত রচনা (শিশু ও সোশ্যাল মিডিয়া)। ৬০ মিনিট।' },
    task1: 'w1-city-waste',
    task2: 'w2-social-media-children',
  },
  {
    id: 'writing-test-2',
    title: 'Writing Test 2',
    description: { en: 'Task 1: bar chart (how students spend their time). Task 2: agree/disagree essay (free public transport). 60 minutes.', bn: 'Task 1: বার চার্ট (শিক্ষার্থীদের সময় ব্যয়)। Task 2: একমত/দ্বিমত রচনা (বিনামূল্যে গণপরিবহন)। ৬০ মিনিট।' },
    task1: 'w1-student-time',
    task2: 'w2-free-public-transport',
  },
  {
    id: 'writing-test-3',
    title: 'Writing Test 3',
    description: { en: 'Task 1: table (museum visitors). Task 2: agree/disagree essay (free university education). 60 minutes.', bn: 'Task 1: টেবিল (জাদুঘরের দর্শনার্থী)। Task 2: একমত/দ্বিমত রচনা (বিনামূল্যে বিশ্ববিদ্যালয় শিক্ষা)। ৬০ মিনিট।' },
    task1: 'w1-museum-visitors',
    task2: 'w2-free-university',
  },
]

export const speakingTests: SpeakingTest[] = [
  {
    id: 'speaking-test-1',
    title: 'Speaking Test 1',
    description: { en: 'Part 1: your name and hometown. Part 2: a teacher who influenced you (person). Part 3: education.', bn: 'Part 1: আপনার নাম ও নিজ শহর। Part 2: প্রভাব ফেলেছেন এমন শিক্ষক (ব্যক্তি)। Part 3: শিক্ষা।' },
    part1: [{ id: 'sp1-name', count: 2 }, { id: 'sp1-hometown', count: 5 }],
    part2: 'sp2-teacher',
    part3: 'sp3-education',
  },
  {
    id: 'speaking-test-2',
    title: 'Speaking Test 2',
    description: { en: 'Part 1: work or studies and photographs. Part 2: something important you own (object). Part 3: possessions and shopping.', bn: 'Part 1: কাজ বা পড়াশোনা ও ছবি। Part 2: আপনার গুরুত্বপূর্ণ একটি জিনিস (বস্তু)। Part 3: সম্পদ ও কেনাকাটা।' },
    part1: [{ id: 'sp1-study-work', count: 3 }, { id: 'sp1-photographs', count: 4 }],
    part2: 'sp2-object',
    part3: 'sp3-possessions',
  },
  {
    id: 'speaking-test-3',
    title: 'Speaking Test 3',
    description: { en: 'Part 1: daily routine and free time. Part 2: travelling alone for the first time (experience). Part 3: travel and independence.', bn: 'Part 1: দৈনন্দিন রুটিন ও অবসর। Part 2: প্রথমবার একা ভ্রমণ (অভিজ্ঞতা)। Part 3: ভ্রমণ ও স্বাধীনতা।' },
    part1: [{ id: 'sp1-daily-routine', count: 3 }, { id: 'sp1-free-time', count: 3 }],
    part2: 'sp2-experience',
    part3: 'sp3-travel',
  },
  {
    id: 'speaking-test-4',
    title: 'Speaking Test 4',
    description: { en: 'Part 1: your name and free time. Part 2: a festival you enjoyed (event). Part 3: festivals and traditions.', bn: 'Part 1: আপনার নাম ও অবসর। Part 2: উপভোগ করা একটি উৎসব (ঘটনা)। Part 3: উৎসব ও ঐতিহ্য।' },
    part1: [{ id: 'sp1-name', count: 2 }, { id: 'sp1-free-time', count: 4 }],
    part2: 'sp2-event',
    part3: 'sp3-festivals',
  },
]
