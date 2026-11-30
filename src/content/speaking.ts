import type { SpeakingPrompt } from './schema'

/** Original speaking prompts written in the style of the three-part IELTS Speaking test. */
export const speakingPrompts: SpeakingPrompt[] = [
  {
    id: 'sp1-hometown',
    part: 1,
    topic: 'Hometown',
    questions: ['Where is your hometown?', 'What do you like most about it?', 'Has it changed much since you were a child?', 'Would you like to live there in the future?'],
    tips: [
      { en: 'Answer directly, then add one reason or example (2–3 sentences).', bn: 'সরাসরি উত্তর দিন, তারপর একটি কারণ বা উদাহরণ যোগ করুন (২–৩ বাক্য)।' },
      { en: 'Use the past simple and present perfect when talking about change.', bn: 'পরিবর্তনের কথা বলতে past simple ও present perfect ব্যবহার করুন।' },
    ],
    example: "I'm from Bogura, a medium-sized city in the north of Bangladesh. What I like most is the food — it's famous for its sweet yoghurt, and the markets are always lively. It has changed quite a lot; when I was a child there were hardly any tall buildings, but now there are shopping centres everywhere.",
  },
  {
    id: 'sp1-study-work',
    part: 1,
    topic: 'Work or studies',
    questions: ['Do you work or are you a student?', 'Why did you choose that subject or job?', 'What is the most difficult part of it?', 'What would you like to do in the future?'],
    tips: [{ en: 'Avoid one-word answers. Explain "why" naturally.', bn: 'এক শব্দে উত্তর দেবেন না। স্বাভাবিকভাবে "কেন" ব্যাখ্যা করুন।' }],
  },
  {
    id: 'sp1-free-time',
    part: 1,
    topic: 'Free time',
    questions: ['What do you usually do in your free time?', 'Did you have the same hobbies as a child?', 'Do you prefer spending free time alone or with others?', 'Is there a new hobby you would like to try?'],
    tips: [{ en: 'Compare past and present: "I used to…, but now I…".', bn: 'অতীত ও বর্তমান তুলনা করুন: "I used to…, but now I…"।' }],
  },
  {
    id: 'sp1-daily-routine',
    part: 1,
    topic: 'Daily routine',
    questions: ['What does a typical weekday look like for you?', 'Are you a morning person?', 'Is your routine different at the weekend?', 'Would you like to change anything about your routine?'],
    tips: [{ en: 'Use frequency adverbs: usually, often, rarely.', bn: 'কতবার বোঝাতে adverb ব্যবহার করুন: usually, often, rarely।' }],
  },
  {
    id: 'sp2-teacher',
    part: 2,
    topic: 'A person',
    questions: ['Describe a teacher who has influenced you.'],
    cueCard: {
      title: 'Describe a teacher who has influenced you.',
      points: ['who this teacher was', 'what subject they taught', 'what they were like'],
      closing: 'and explain how this teacher influenced you.',
    },
    tips: [
      { en: 'Use your 1 minute to write key words for each bullet, not full sentences.', bn: '১ মিনিটে প্রতিটি পয়েন্টের জন্য মূল শব্দ লিখুন, পূর্ণ বাক্য নয়।' },
      { en: 'Keep talking for up to 2 minutes; the last bullet ("explain…") gives you the most to say.', bn: '২ মিনিট পর্যন্ত কথা চালিয়ে যান; শেষ পয়েন্টটি ("explain…") থেকে সবচেয়ে বেশি বলার সুযোগ পাবেন।' },
    ],
    example: "I'd like to talk about Mrs Ferdousi, who taught me English when I was in class nine. She was quite strict, but in a fair way — she always explained why we had made a mistake rather than just marking it wrong. What I remember most is that she made us keep a small notebook of new words… The biggest influence she had was on my confidence. Before her classes, I was afraid of speaking English in public, but she encouraged us to give one-minute talks every Friday, and gradually I stopped worrying about mistakes.",
  },
  {
    id: 'sp2-place',
    part: 2,
    topic: 'A place',
    questions: ['Describe a place you would like to visit in the future.'],
    cueCard: {
      title: 'Describe a place you would like to visit in the future.',
      points: ['where it is', 'how you know about it', 'what you would do there'],
      closing: 'and explain why you would like to visit this place.',
    },
    tips: [{ en: 'Use "would" and "I\'m hoping to…" for future plans and wishes.', bn: 'ভবিষ্যৎ পরিকল্পনা ও ইচ্ছার জন্য "would" ও "I\'m hoping to…" ব্যবহার করুন।' }],
  },
  {
    id: 'sp2-skill',
    part: 2,
    topic: 'An activity',
    questions: ['Describe a skill you learned that you think is useful.'],
    cueCard: {
      title: 'Describe a skill you learned that you think is useful.',
      points: ['what the skill is', 'when and how you learned it', 'how often you use it'],
      closing: 'and explain why you think it is useful.',
    },
    tips: [{ en: 'Tell it like a short story: beginning, difficulty, result.', bn: 'ছোট গল্পের মতো বলুন: শুরু, কঠিনতা, ফলাফল।' }],
  },
  {
    id: 'sp2-helping',
    part: 2,
    topic: 'An event',
    questions: ['Describe a time when you helped someone.'],
    cueCard: {
      title: 'Describe a time when you helped someone.',
      points: ['who you helped', 'what the situation was', 'how you helped'],
      closing: 'and explain how you felt about it.',
    },
    tips: [{ en: 'Use past tenses consistently, and describe feelings with precise adjectives (relieved, proud).', bn: 'ধারাবাহিকভাবে অতীত কাল ব্যবহার করুন, এবং অনুভূতি প্রকাশে নির্দিষ্ট বিশেষণ ব্যবহার করুন (relieved, proud)।' }],
  },
  {
    id: 'sp3-education',
    part: 3,
    topic: 'Education and teachers',
    questions: ['What makes a good teacher?', 'Do you think technology will ever replace teachers?', 'How has education in your country changed in recent years?', 'Should schools focus more on practical skills or academic knowledge?'],
    tips: [
      { en: 'Give an opinion, a reason, and an example; consider the other side.', bn: 'মতামত, কারণ ও উদাহরণ দিন; অন্য দিকটিও বিবেচনা করুন।' },
      { en: 'Speak about society in general, not only about yourself.', bn: 'শুধু নিজের কথা নয়, সমাজ সম্পর্কে সাধারণভাবে বলুন।' },
    ],
    example: "I don't think technology will completely replace teachers, at least not in the foreseeable future. Online platforms are excellent for delivering information, but a good teacher does much more than that — they notice when a student is struggling or losing motivation. That said, I can imagine teachers' roles shifting, so they become more like guides who help students use digital resources effectively.",
  },
  {
    id: 'sp3-tourism',
    part: 3,
    topic: 'Tourism',
    questions: ['Why do people like to travel to other countries?', 'What are the effects of tourism on local communities?', 'Should governments limit the number of tourists at popular sites?'],
    tips: [{ en: 'Use linking phrases to extend ideas: "On top of that…", "Having said that…".', bn: 'ভাব বাড়াতে সংযোগ-বাক্যাংশ ব্যবহার করুন: "On top of that…", "Having said that…"।' }],
  },
  {
    id: 'sp3-technology',
    part: 3,
    topic: 'Technology and skills',
    questions: ['Which skills will be most important for young people in the future?', 'Do older people find it hard to learn new technology? Why?', 'Is it better to learn skills online or in person?'],
    tips: [{ en: 'Speculate with "It\'s likely that…", "I suspect…", "There\'s a good chance…".', bn: 'অনুমান প্রকাশে "It\'s likely that…", "I suspect…", "There\'s a good chance…" ব্যবহার করুন।' }],
  },
  {
    id: 'sp3-community',
    part: 3,
    topic: 'Community and helping others',
    questions: ['Do people help their neighbours less than in the past?', 'Should volunteering be compulsory for students?', 'Who has more responsibility for helping the poor: governments or individuals?'],
    tips: [{ en: 'Compare past and present, and balance both sides before concluding.', bn: 'অতীত ও বর্তমান তুলনা করুন, এবং সিদ্ধান্তের আগে দুই দিকই বিবেচনা করুন।' }],
  },
]
