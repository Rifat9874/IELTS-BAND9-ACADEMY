import type { Localized } from './schema'

/** IELTS facts below were checked against ielts.org, British Council and Cambridge English pages on 2026-11-22. */
export const testSections: Array<{ id: string; name: Localized; time: Localized; questions: Localized; detail: Localized }> = [
  {
    id: 'listening',
    name: { en: 'Listening', bn: 'লিসেনিং' },
    time: { en: 'About 30 minutes', bn: 'প্রায় ৩০ মিনিট' },
    questions: { en: '4 parts, 40 questions', bn: '৪টি অংশ, ৪০টি প্রশ্ন' },
    detail: {
      en: 'Two conversations and two monologues, including a lecture on an academic subject. On paper you get 10 extra minutes to transfer answers; on computer there is a short check time instead.',
      bn: 'দুটি কথোপকথন ও দুটি একক বক্তৃতা, যার একটি একাডেমিক বিষয়ে লেকচার। কাগজের পরীক্ষায় উত্তর স্থানান্তরের জন্য অতিরিক্ত ১০ মিনিট; কম্পিউটারে তার বদলে অল্প সময় যাচাইয়ের জন্য দেওয়া হয়।',
    },
  },
  {
    id: 'reading',
    name: { en: 'Academic Reading', bn: 'একাডেমিক রিডিং' },
    time: { en: '60 minutes', bn: '৬০ মিনিট' },
    questions: { en: '3 passages, 40 questions', bn: '৩টি অনুচ্ছেদ, ৪০টি প্রশ্ন' },
    detail: {
      en: 'Three long texts from books, journals, magazines and newspapers, ranging from descriptive to analytical. No extra transfer time.',
      bn: 'বই, জার্নাল, ম্যাগাজিন ও সংবাদপত্র থেকে তিনটি দীর্ঘ লেখা — বর্ণনামূলক থেকে বিশ্লেষণধর্মী। উত্তর স্থানান্তরের জন্য অতিরিক্ত সময় নেই।',
    },
  },
  {
    id: 'writing',
    name: { en: 'Academic Writing', bn: 'একাডেমিক রাইটিং' },
    time: { en: '60 minutes', bn: '৬০ মিনিট' },
    questions: { en: '2 tasks', bn: '২টি টাস্ক' },
    detail: {
      en: 'Task 1: describe a graph, table, chart or diagram in at least 150 words (about 20 minutes). Task 2: an essay of at least 250 words (about 40 minutes). Task 2 is worth twice as much as Task 1.',
      bn: 'Task 1: গ্রাফ, টেবিল, চার্ট বা ডায়াগ্রাম কমপক্ষে ১৫০ শব্দে বর্ণনা (প্রায় ২০ মিনিট)। Task 2: কমপক্ষে ২৫০ শব্দের রচনা (প্রায় ৪০ মিনিট)। Task 2-এর মূল্য Task 1-এর দ্বিগুণ।',
    },
  },
  {
    id: 'speaking',
    name: { en: 'Speaking', bn: 'স্পিকিং' },
    time: { en: '11–14 minutes', bn: '১১–১৪ মিনিট' },
    questions: { en: '3 parts', bn: '৩টি অংশ' },
    detail: {
      en: 'A face-to-face (or video-call) interview with an examiner: Part 1 familiar questions, Part 2 a 1–2 minute talk after 1 minute of preparation, Part 3 a discussion of more abstract ideas.',
      bn: 'পরীক্ষকের সঙ্গে সরাসরি (বা ভিডিও-কলে) সাক্ষাৎকার: Part 1 পরিচিত প্রশ্ন, Part 2-এ ১ মিনিট প্রস্তুতির পর ১–২ মিনিটের বক্তব্য, Part 3-এ বিমূর্ত বিষয়ে আলোচনা।',
    },
  },
]

export const writingCriteria: Array<{ name: string; bn: string; questions: Localized[] }> = [
  {
    name: 'Task Achievement / Task Response', bn: 'টাস্ক অ্যাচিভমেন্ট / টাস্ক রেসপন্স',
    questions: [
      { en: 'Did I answer every part of the question?', bn: 'আমি কি প্রশ্নের প্রতিটি অংশের উত্তর দিয়েছি?' },
      { en: 'Task 1: is there a clear overview? Task 2: is my position clear throughout?', bn: 'Task 1: স্পষ্ট ওভারভিউ আছে? Task 2: আমার অবস্থান কি শুরু থেকে শেষ পর্যন্ত স্পষ্ট?' },
      { en: 'Are my ideas supported and developed?', bn: 'আমার ভাবনাগুলো কি যুক্তি ও উদাহরণ দিয়ে বিকশিত?' },
    ],
  },
  {
    name: 'Coherence and Cohesion', bn: 'সুসংগতি ও সংযোগ',
    questions: [
      { en: 'Does each paragraph have one clear central idea?', bn: 'প্রতিটি অনুচ্ছেদে কি একটি স্পষ্ট মূল ভাবনা আছে?' },
      { en: 'Do I use linking words accurately, not mechanically?', bn: 'আমি কি সংযোগ-শব্দ যান্ত্রিকভাবে নয়, সঠিকভাবে ব্যবহার করেছি?' },
    ],
  },
  {
    name: 'Lexical Resource', bn: 'শব্দভান্ডার',
    questions: [
      { en: 'Do I use precise vocabulary and natural collocations?', bn: 'আমি কি নির্ভুল শব্দ ও স্বাভাবিক collocation ব্যবহার করেছি?' },
      { en: 'Have I checked spelling and word forms?', bn: 'বানান ও শব্দের রূপ যাচাই করেছি?' },
    ],
  },
  {
    name: 'Grammatical Range and Accuracy', bn: 'ব্যাকরণগত বৈচিত্র্য ও নির্ভুলতা',
    questions: [
      { en: 'Do I mix simple and complex sentences?', bn: 'আমি কি সরল ও জটিল বাক্য মিশিয়ে লিখেছি?' },
      { en: 'Have I checked tenses, articles, agreement and punctuation?', bn: 'কাল, আর্টিকেল, কর্তা-ক্রিয়ার মিল ও যতিচিহ্ন যাচাই করেছি?' },
    ],
  },
]

export const speakingCriteria: Array<{ name: string; bn: string }> = [
  { name: 'Fluency and Coherence', bn: 'সাবলীলতা ও সুসংগতি' },
  { name: 'Lexical Resource', bn: 'শব্দভান্ডার' },
  { name: 'Grammatical Range and Accuracy', bn: 'ব্যাকরণগত বৈচিত্র্য ও নির্ভুলতা' },
  { name: 'Pronunciation', bn: 'উচ্চারণ' },
]

export const bandDescriptions: Array<{ band: number; label: string; bn: string; desc: Localized }> = [
  { band: 9, label: 'Expert', bn: 'বিশেষজ্ঞ', desc: { en: 'Full operational command: accurate, appropriate, fluent, with complete understanding.', bn: 'ভাষার ওপর পূর্ণ দখল: নির্ভুল, যথাযথ, সাবলীল এবং সম্পূর্ণ বোধগম্যতা।' } },
  { band: 8, label: 'Very good', bn: 'খুব ভালো', desc: { en: 'Very good command with only occasional unsystematic inaccuracies.', bn: 'খুব ভালো দখল, মাঝে মাঝে সামান্য অনিয়মিত ভুল।' } },
  { band: 7, label: 'Good', bn: 'ভালো', desc: { en: 'Operational command with occasional inaccuracies and misunderstandings in some situations.', bn: 'কার্যকর দখল, কিছু পরিস্থিতিতে মাঝে মাঝে ভুল ও ভুল-বোঝাবুঝি।' } },
  { band: 6, label: 'Competent', bn: 'দক্ষ', desc: { en: 'Generally effective command despite some inaccuracies; can use fairly complex language in familiar situations.', bn: 'কিছু ভুল সত্ত্বেও সাধারণভাবে কার্যকর দখল; পরিচিত পরিস্থিতিতে বেশ জটিল ভাষা ব্যবহার করতে পারেন।' } },
  { band: 5, label: 'Modest', bn: 'মাঝারি', desc: { en: 'Partial command; copes with overall meaning in most situations but makes many mistakes.', bn: 'আংশিক দখল; বেশির ভাগ পরিস্থিতিতে মূল অর্থ বুঝতে পারেন, তবে অনেক ভুল হয়।' } },
  { band: 4, label: 'Limited', bn: 'সীমিত', desc: { en: 'Basic competence limited to familiar situations; frequent problems in understanding and expression.', bn: 'পরিচিত পরিস্থিতিতে সীমিত মৌলিক দক্ষতা; বোঝা ও প্রকাশে প্রায়ই সমস্যা।' } },
  { band: 3, label: 'Extremely limited', bn: 'অত্যন্ত সীমিত', desc: { en: 'Conveys and understands only general meaning in very familiar situations.', bn: 'খুব পরিচিত পরিস্থিতিতে কেবল সাধারণ অর্থ বোঝেন ও প্রকাশ করেন।' } },
  { band: 2, label: 'Intermittent', bn: 'বিচ্ছিন্ন', desc: { en: 'Great difficulty understanding spoken and written English.', bn: 'কথ্য ও লিখিত ইংরেজি বুঝতে খুব অসুবিধা।' } },
  { band: 1, label: 'Non-user', bn: 'ব্যবহারকারী নন', desc: { en: 'Essentially no ability to use the language beyond a few isolated words.', bn: 'কয়েকটি বিচ্ছিন্ন শব্দ ছাড়া ভাষা ব্যবহারের প্রায় কোনো সক্ষমতা নেই।' } },
]

export const faqs: Array<{ q: Localized; a: Localized }> = [
  {
    q: { en: 'Is everything really free?', bn: 'সত্যিই কি সবকিছু বিনামূল্যে?' },
    a: { en: 'Yes. There are no subscriptions, paywalls or premium tiers. You do not need an account.', bn: 'হ্যাঁ। কোনো সাবস্ক্রিপশন, পেওয়াল বা প্রিমিয়াম স্তর নেই। অ্যাকাউন্টও লাগবে না।' },
  },
  {
    q: { en: 'Where is my progress saved?', bn: 'আমার অগ্রগতি কোথায় সংরক্ষিত হয়?' },
    a: { en: 'In your own browser (IndexedDB) on this device. Nothing is sent to a server. Use Settings → Export to keep a backup or move to another device.', bn: 'এই ডিভাইসে আপনার নিজের ব্রাউজারে (IndexedDB)। কোনো সার্ভারে কিছু পাঠানো হয় না। ব্যাকআপ রাখতে বা অন্য ডিভাইসে নিতে Settings → Export ব্যবহার করুন।' },
  },
  {
    q: { en: 'Will this platform give me an official IELTS score?', bn: 'এই প্ল্যাটফর্ম কি অফিশিয়াল IELTS স্কোর দেবে?' },
    a: { en: 'No. Practice accuracy shows how many answers you got right. Writing and Speaking are not machine-scored here; use the rubric checklists and model answers, or ask a qualified teacher. Only the official test gives an IELTS band.', bn: 'না। অনুশীলনের নির্ভুলতা দেখায় আপনি কতগুলো উত্তর ঠিক দিয়েছেন। এখানে Writing ও Speaking যন্ত্র দিয়ে স্কোর করা হয় না; রুব্রিক চেকলিস্ট ও মডেল উত্তর ব্যবহার করুন, অথবা যোগ্য শিক্ষকের সাহায্য নিন। কেবল অফিশিয়াল পরীক্ষাই IELTS ব্যান্ড দেয়।' },
  },
  {
    q: { en: 'Can I reach Band 9 using only this website?', bn: 'শুধু এই ওয়েবসাইট দিয়ে কি ব্যান্ড ৯ পাওয়া যাবে?' },
    a: { en: 'No website can guarantee a score. This platform gives you a structured path and practice; reaching a high band also takes a lot of reading, listening, speaking practice and feedback over time.', bn: 'কোনো ওয়েবসাইট স্কোরের নিশ্চয়তা দিতে পারে না। এই প্ল্যাটফর্ম একটি সুসংগঠিত পথ ও অনুশীলন দেয়; উচ্চ ব্যান্ড পেতে দীর্ঘ সময় ধরে প্রচুর পড়া, শোনা, বলার অনুশীলন ও ফিডব্যাক প্রয়োজন।' },
  },
  {
    q: { en: 'Why does the listening audio sound robotic?', bn: 'লিসেনিং অডিও কেন যান্ত্রিক শোনায়?' },
    a: { en: 'The listening exercises use your browser\'s built-in speech synthesis, so the scripts can be original and free. Voices depend on your device. Real IELTS recordings use human speakers with a range of accents, so also practise with official samples.', bn: 'লিসেনিং অনুশীলনে আপনার ব্রাউজারের নিজস্ব স্পিচ সিন্থেসিস ব্যবহার করা হয়, তাই স্ক্রিপ্টগুলো মৌলিক ও বিনামূল্যে রাখা যায়। কণ্ঠ আপনার ডিভাইসের ওপর নির্ভর করে। আসল IELTS-এ বিভিন্ন উচ্চারণের মানুষের কণ্ঠ থাকে, তাই অফিশিয়াল নমুনা দিয়েও অনুশীলন করুন।' },
  },
  {
    q: { en: 'Do you cover IELTS General Training?', bn: 'IELTS General Training কি অন্তর্ভুক্ত?' },
    a: { en: 'The focus is IELTS Academic. Listening and Speaking are the same in both tests, so those sections are useful for General Training too. Full General Training Reading and Writing modules are planned.', bn: 'মূল লক্ষ্য IELTS Academic। Listening ও Speaking দুই পরীক্ষায় একই, তাই সেগুলো General Training-এর জন্যও উপযোগী। পূর্ণ General Training Reading ও Writing মডিউল পরিকল্পনায় আছে।' },
  },
  {
    q: { en: 'How is the overall band calculated?', bn: 'ওভারঅল ব্যান্ড কীভাবে হিসাব করা হয়?' },
    a: { en: 'It is the average of the four section bands, rounded to the nearest half band. An average ending in .25 rounds up to the next half band, and .75 rounds up to the next whole band. Try the Band Calculator.', bn: 'চারটি সেকশন ব্যান্ডের গড়, নিকটতম অর্ধ-ব্যান্ডে রাউন্ড করা। গড় .২৫-এ শেষ হলে পরের অর্ধ-ব্যান্ডে, আর .৭৫-এ শেষ হলে পরের পূর্ণ ব্যান্ডে ওঠে। Band Calculator ব্যবহার করে দেখুন।' },
  },
]
