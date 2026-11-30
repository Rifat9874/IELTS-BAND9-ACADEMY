import type { Lesson } from '../schema'

/** IELTS strategy lessons, Stages 3–5. Original content, CC BY-SA 4.0. */
export const strategyLessons: Lesson[] = [
  {
    id: 's-paraphrasing',
    courseId: 'ielts-strategy',
    stage: 3,
    cefr: 'B2',
    title: { en: 'Paraphrasing: saying it in your own words', bn: 'Paraphrasing: নিজের ভাষায় বলা' },
    summary: { en: 'Change words and structure without changing meaning — the core skill behind IELTS Reading, Listening and Writing.', bn: 'অর্থ না বদলে শব্দ ও গঠন বদলান — IELTS Reading, Listening ও Writing-এর মূল দক্ষতা।' },
    minutes: 30,
    objectives: [
      { en: 'Use synonyms that keep the exact meaning', bn: 'অর্থ ঠিক রেখে সমার্থক শব্দ ব্যবহার' },
      { en: 'Change word forms and sentence structure', bn: 'শব্দের রূপ ও বাক্যের গঠন পরিবর্তন' },
      { en: 'Recognise paraphrases in reading questions', bn: 'রিডিং প্রশ্নে paraphrase চিনতে পারা' },
    ],
    prerequisites: ['g-relative-clauses'],
    sections: [
      {
        heading: { en: 'Three techniques', bn: 'তিনটি কৌশল' },
        body: {
          en: '1. Synonyms: "children" → "young people"; "rise" → "increase".\n2. Word form: "Pollution has increased" → "There has been an increase in pollution."\n3. Structure: active ↔ passive, or a clause → a phrase: "because the cost is high" → "due to the high cost".\n\nCombine techniques, but never change the meaning. Not every word needs a synonym — technical terms like "carbon dioxide" stay the same.',
          bn: '১. সমার্থক শব্দ: "children" → "young people"; "rise" → "increase"।\n২. শব্দের রূপ: "Pollution has increased" → "There has been an increase in pollution."\n৩. গঠন: active ↔ passive, অথবা উপবাক্য → বাক্যাংশ: "because the cost is high" → "due to the high cost"।\n\nকৌশলগুলো মিলিয়ে ব্যবহার করুন, কিন্তু অর্থ কখনো বদলাবেন না। সব শব্দের সমার্থক লাগে না — "carbon dioxide"-এর মতো পারিভাষিক শব্দ একই থাকে।',
        },
        examples: [
          { en: 'Original: Many people believe that university education should be free.', note: 'source' },
          { en: 'Paraphrase: It is widely thought that students should not have to pay for higher education.', note: 'paraphrase' },
        ],
      },
      {
        heading: { en: 'Watch the meaning', bn: 'অর্থের দিকে নজর রাখুন' },
        body: {
          en: 'Careless synonyms change meaning: "some people" is not "most people"; "may cause" is not "causes". In True/False/Not Given questions, these small differences decide the answer.',
          bn: 'অসতর্ক সমার্থক শব্দ অর্থ বদলে দেয়: "some people" মানে "most people" নয়; "may cause" মানে "causes" নয়। True/False/Not Given প্রশ্নে এই ছোট পার্থক্যই উত্তর নির্ধারণ করে।',
        },
      },
    ],
    mistakes: [
      { wrong: 'Children → kids (in Academic Writing)', right: 'Children → young people / minors', note: { en: '"Kids" is informal.', bn: '"Kids" অনানুষ্ঠানিক।' } },
      { wrong: 'can cause → always causes', right: 'can cause → may lead to', note: { en: 'Keep the same certainty.', bn: 'নিশ্চয়তার মাত্রা একই রাখুন।' } },
    ],
    exercises: [
      { id: 's1-q1', type: 'mcq', prompt: 'Which is the best paraphrase of "The population of the city doubled between 2000 and 2020"?', options: ['The city got bigger.', 'The number of residents in the city rose twofold over the two decades to 2020.', 'The city had two populations in 2020.', 'The population may have increased after 2000.'], answer: 1, explanation: { en: 'It keeps the exact meaning (doubled = rose twofold) and the time period.', bn: 'এটি সঠিক অর্থ (doubled = rose twofold) ও সময়কাল দুটোই রাখে।' } },
      { id: 's1-q2', type: 'mcq', prompt: '"Most experts agree" means the same as…', options: ['All experts agree', 'The majority of specialists concur', 'Some experts agree', 'Experts may agree'], answer: 1, explanation: { en: '"Most" = "the majority"; "agree" = "concur".', bn: '"Most" = "the majority"; "agree" = "concur"।' } },
      { id: 's1-q3', type: 'fill', prompt: 'Unemployment rose sharply. → There was a sharp ___ in unemployment.', answers: ['rise', 'increase'], explanation: { en: 'Verb "rose" → noun "rise / increase".', bn: 'ক্রিয়া "rose" → বিশেষ্য "rise / increase"।' } },
      { id: 's1-q4', type: 'tf', prompt: '"Smoking may harm health" and "Smoking harms health" have the same meaning.', answer: false, explanation: { en: '"May" shows possibility, not certainty.', bn: '"May" সম্ভাবনা বোঝায়, নিশ্চয়তা নয়।' } },
      { id: 's1-q5', type: 'matching', prompt: 'Match each phrase with its paraphrase.', pairs: [{ left: 'because of', right: 'due to' }, { left: 'a lot of', right: 'a considerable number of' }, { left: 'go up', right: 'increase' }, { left: 'think', right: 'believe' }], explanation: { en: 'These are common academic equivalents.', bn: 'এগুলো প্রচলিত একাডেমিক সমতুল্য শব্দ।' } },
    ],
    next: 's-tfng',
    tags: ['reading', 'writing', 'vocabulary', 'strategy'],
  },
  {
    id: 's-tfng',
    courseId: 'ielts-strategy',
    stage: 3,
    cefr: 'B2',
    title: { en: 'True / False / Not Given strategy', bn: 'True / False / Not Given কৌশল' },
    summary: { en: 'A reliable method for the question type many learners find hardest.', bn: 'অনেক শিক্ষার্থীর কাছে সবচেয়ে কঠিন প্রশ্নধরনের জন্য একটি নির্ভরযোগ্য পদ্ধতি।' },
    minutes: 30,
    objectives: [
      { en: 'Distinguish FALSE (contradicts) from NOT GIVEN (no information)', bn: 'FALSE (বিপরীত তথ্য) ও NOT GIVEN (তথ্য নেই)-এর পার্থক্য বোঝা' },
      { en: 'Use keywords to locate evidence quickly', bn: 'কিওয়ার্ড দিয়ে দ্রুত প্রমাণ খুঁজে পাওয়া' },
    ],
    prerequisites: ['s-paraphrasing'],
    sections: [
      {
        heading: { en: 'What each answer means', bn: 'প্রতিটি উত্তরের অর্থ' },
        body: {
          en: 'TRUE: the passage says the same thing (usually paraphrased).\nFALSE: the passage says the opposite or something that cannot also be true.\nNOT GIVEN: the passage does not say whether it is true or false.\n\nUse only the passage, never your own knowledge.',
          bn: 'TRUE: অনুচ্ছেদে একই কথা বলা আছে (সাধারণত paraphrase করে)।\nFALSE: অনুচ্ছেদে উল্টো কথা বা এমন কিছু বলা আছে যা একসঙ্গে সত্য হতে পারে না।\nNOT GIVEN: অনুচ্ছেদে সত্য বা মিথ্যা কোনোটাই বলা নেই।\n\nশুধু অনুচ্ছেদের তথ্য ব্যবহার করুন, নিজের জ্ঞান নয়।',
        },
      },
      {
        heading: { en: 'A four-step method', bn: 'চার ধাপের পদ্ধতি' },
        body: {
          en: '1. Underline keywords, especially names, numbers and dates that are easy to find.\n2. Scan for those words or their paraphrases.\n3. Read the sentence before and after carefully.\n4. Check qualifiers: all/some, always/usually, first/only. If the statement has a claim the passage never addresses, choose NOT GIVEN.\n\nQuestions follow the order of the passage.',
          bn: '১. কিওয়ার্ড দাগ দিন, বিশেষ করে নাম, সংখ্যা ও তারিখ যা সহজে খুঁজে পাওয়া যায়।\n২. সেই শব্দ বা তার paraphrase খুঁজুন (scan)।\n৩. আগের ও পরের বাক্য মনোযোগ দিয়ে পড়ুন।\n৪. সীমাবদ্ধকারী শব্দ যাচাই করুন: all/some, always/usually, first/only। বিবৃতিতে এমন দাবি থাকলে যা অনুচ্ছেদে আলোচনাই হয়নি, NOT GIVEN দিন।\n\nপ্রশ্নগুলো অনুচ্ছেদের ক্রম অনুযায়ী থাকে।',
        },
      },
    ],
    mistakes: [
      { wrong: 'Choosing FALSE because the statement is untrue in real life', right: 'Judge only by the passage', note: { en: 'General knowledge does not count.', bn: 'সাধারণ জ্ঞান গণ্য হয় না।' } },
      { wrong: 'Choosing FALSE when the passage is silent', right: 'Silent passage → NOT GIVEN', note: { en: 'FALSE needs a contradiction.', bn: 'FALSE হতে হলে বিপরীত তথ্য লাগবে।' } },
    ],
    exercises: [
      { id: 's2-q1', type: 'tfng', instruction: { en: 'Passage: "The library opened in 1998 and was extended in 2010 to include a computer room."', bn: 'অনুচ্ছেদ: "The library opened in 1998 and was extended in 2010 to include a computer room."' }, prompt: 'The library has had a computer room since it opened.', answer: 'FALSE', explanation: { en: 'The computer room was added in 2010, not in 1998 — a contradiction.', bn: 'কম্পিউটার কক্ষ যোগ হয়েছে ২০১০ সালে, ১৯৯৮-এ নয় — এটি বিপরীত তথ্য।' } },
      { id: 's2-q2', type: 'tfng', instruction: { en: 'Passage: "The library opened in 1998 and was extended in 2010 to include a computer room."', bn: 'অনুচ্ছেদ: "The library opened in 1998 and was extended in 2010 to include a computer room."' }, prompt: 'The extension was paid for by the city council.', answer: 'NOT GIVEN', explanation: { en: 'The passage does not mention who paid.', bn: 'কে খরচ দিয়েছে তা অনুচ্ছেদে নেই।' } },
      { id: 's2-q3', type: 'tfng', instruction: { en: 'Passage: "Most of the volunteers were university students, although a few retired teachers also took part."', bn: 'অনুচ্ছেদ: "Most of the volunteers were university students, although a few retired teachers also took part."' }, prompt: 'All of the volunteers were students.', answer: 'FALSE', explanation: { en: 'Some retired teachers also took part, so "all" contradicts the passage.', bn: 'কয়েকজন অবসরপ্রাপ্ত শিক্ষকও অংশ নিয়েছিলেন, তাই "all" অনুচ্ছেদের বিপরীত।' } },
      { id: 's2-q4', type: 'tfng', instruction: { en: 'Passage: "Most of the volunteers were university students, although a few retired teachers also took part."', bn: 'অনুচ্ছেদ: "Most of the volunteers were university students, although a few retired teachers also took part."' }, prompt: 'The majority of the volunteers were studying at university.', answer: 'TRUE', explanation: { en: '"The majority" paraphrases "most".', bn: '"The majority" হলো "most"-এর paraphrase।' } },
      { id: 's2-q5', type: 'mcq', prompt: 'The passage contains no information about a statement. What is the answer?', options: ['TRUE', 'FALSE', 'NOT GIVEN', 'Skip the question'], answer: 2, explanation: { en: 'No information → NOT GIVEN. Never leave an answer blank.', bn: 'তথ্য নেই → NOT GIVEN। কখনো উত্তর ফাঁকা রাখবেন না।' } },
    ],
    next: 's-task1-overview',
    tags: ['reading', 'strategy', 'tfng'],
  },
  {
    id: 's-task1-overview',
    courseId: 'ielts-strategy',
    stage: 4,
    cefr: 'C1',
    title: { en: 'Writing Task 1: the overview', bn: 'Writing Task 1: ওভারভিউ' },
    summary: { en: 'Write a clear overview of the main trends — one of the most important features of a strong Task 1 response.', bn: 'প্রধান প্রবণতাগুলোর স্পষ্ট ওভারভিউ লিখুন — শক্তিশালী Task 1 উত্তরের সবচেয়ে গুরুত্বপূর্ণ বৈশিষ্ট্যগুলোর একটি।' },
    minutes: 30,
    objectives: [
      { en: 'Identify the 2–3 most significant features of a chart', bn: 'চার্টের ২–৩টি প্রধান বৈশিষ্ট্য শনাক্ত করা' },
      { en: 'Write an overview without specific numbers', bn: 'নির্দিষ্ট সংখ্যা ছাড়া ওভারভিউ লেখা' },
    ],
    prerequisites: ['s-paraphrasing'],
    sections: [
      {
        heading: { en: 'What an overview is', bn: 'ওভারভিউ কী' },
        body: {
          en: 'An overview summarises the big picture: overall trends (up, down, stable), the highest and lowest items, and striking differences. It usually has no specific figures. Place it after the introduction or at the end — what matters is that it is clearly there.\n\nThe public band descriptors for Task Achievement refer to presenting an overview of main trends, so a missing overview limits your score.',
          bn: 'ওভারভিউ বড় চিত্রটি সংক্ষেপে বলে: সার্বিক প্রবণতা (বাড়ছে, কমছে, স্থির), সর্বোচ্চ ও সর্বনিম্ন বিষয়, এবং উল্লেখযোগ্য পার্থক্য। এতে সাধারণত নির্দিষ্ট সংখ্যা থাকে না। ভূমিকার পরে বা শেষে রাখতে পারেন — গুরুত্বপূর্ণ হলো এটি স্পষ্টভাবে থাকা।\n\nTask Achievement-এর প্রকাশ্য band descriptor-এ প্রধান প্রবণতার ওভারভিউ দেওয়ার কথা বলা আছে, তাই ওভারভিউ না থাকলে স্কোর সীমিত হয়ে যায়।',
        },
        examples: [{ en: 'Overall, the proportion of households with internet access rose in all three countries, with the most dramatic growth seen in Bangladesh.' }],
      },
      {
        heading: { en: 'Useful frames', bn: 'কাজের কাঠামো' },
        body: {
          en: '"Overall, it is clear that…" / "In general, …" / "The most noticeable feature is…" / "…while X remained relatively stable throughout the period."',
          bn: '"Overall, it is clear that…" / "In general, …" / "The most noticeable feature is…" / "…while X remained relatively stable throughout the period."',
        },
      },
    ],
    mistakes: [
      { wrong: 'Overall, in 2010 sales were 45% and in 2020 they were 60%.', right: 'Overall, sales increased significantly over the decade.', note: { en: 'Overviews generalise; save numbers for body paragraphs.', bn: 'ওভারভিউ সাধারণীকরণ করে; সংখ্যা মূল অনুচ্ছেদে রাখুন।' } },
      { wrong: 'In conclusion, I think this is good.', right: 'Overall, … (no opinion)', note: { en: 'Task 1 does not ask for your opinion.', bn: 'Task 1-এ আপনার মতামত চাওয়া হয় না।' } },
    ],
    exercises: [
      { id: 's3-q1', type: 'mcq', prompt: 'Which sentence is the best overview?', options: ['In 2015, 30% of people cycled to work.', 'Overall, car use declined while cycling became steadily more popular.', 'I believe cycling is healthier than driving.', 'The chart shows information about transport.'], answer: 1, explanation: { en: 'It summarises the main trends without detailed figures or opinion.', bn: 'এটি বিস্তারিত সংখ্যা বা মতামত ছাড়াই প্রধান প্রবণতা সংক্ষেপে বলে।' } },
      { id: 's3-q2', type: 'tf', prompt: 'An overview should include your opinion about the data.', answer: false, explanation: { en: 'Task 1 is a factual report; no opinions.', bn: 'Task 1 একটি তথ্যভিত্তিক প্রতিবেদন; মতামত নয়।' } },
      { id: 's3-q3', type: 'tf', prompt: 'An overview usually avoids specific numbers.', answer: true, explanation: { en: 'Specific figures belong in the body paragraphs.', bn: 'নির্দিষ্ট সংখ্যা মূল অনুচ্ছেদে থাকে।' } },
      { id: 's3-q4', type: 'fill', prompt: '___, it is clear that energy consumption increased in every sector.', answers: ['Overall', 'In general'], explanation: { en: '"Overall" signals the overview.', bn: '"Overall" দিয়ে ওভারভিউ শুরু হয়।' } },
      { id: 's3-q5', type: 'ordering', prompt: 'Order the parts of a typical Task 1 response.', items: ['Introduction (paraphrase the task)', 'Overview of main trends', 'Body paragraph 1 with key details', 'Body paragraph 2 with key details'], explanation: { en: 'A clear, common structure: introduction, overview, two detail paragraphs.', bn: 'একটি স্পষ্ট প্রচলিত কাঠামো: ভূমিকা, ওভারভিউ, দুটি বিস্তারিত অনুচ্ছেদ।' } },
    ],
    next: 's-task2-structure',
    tags: ['writing', 'task-1', 'strategy', 'advanced'],
  },
  {
    id: 's-task2-structure',
    courseId: 'ielts-strategy',
    stage: 4,
    cefr: 'C1',
    title: { en: 'Writing Task 2: structure and position', bn: 'Writing Task 2: কাঠামো ও অবস্থান' },
    summary: { en: 'Plan a four-paragraph essay with a clear position and well-developed body paragraphs.', bn: 'স্পষ্ট অবস্থান ও সুগঠিত মূল অনুচ্ছেদসহ চার অনুচ্ছেদের রচনা পরিকল্পনা করুন।' },
    minutes: 35,
    objectives: [
      { en: 'Identify the essay type and every part of the question', bn: 'রচনার ধরন ও প্রশ্নের প্রতিটি অংশ শনাক্ত করা' },
      { en: 'Write a thesis statement that states your position', bn: 'নিজের অবস্থান প্রকাশ করে এমন thesis statement লেখা' },
      { en: 'Build body paragraphs: point, explanation, example', bn: 'মূল অনুচ্ছেদ গঠন: বক্তব্য, ব্যাখ্যা, উদাহরণ' },
    ],
    prerequisites: ['s-paraphrasing'],
    sections: [
      {
        heading: { en: 'Read the question precisely', bn: 'প্রশ্নটি নিখুঁতভাবে পড়ুন' },
        body: {
          en: 'Task 2 asks you to respond to a point of view, argument or problem in at least 250 words; the test partners recommend about 40 minutes. Answer every part: "Discuss both views AND give your own opinion" has two tasks.',
          bn: 'Task 2-এ কোনো মতামত, যুক্তি বা সমস্যার জবাবে কমপক্ষে ২৫০ শব্দ লিখতে হয়; প্রায় ৪০ মিনিট সময় দেওয়ার পরামর্শ দেওয়া হয়। প্রশ্নের প্রতিটি অংশের উত্তর দিন: "Discuss both views AND give your own opinion"-এ দুটি কাজ আছে।',
        },
      },
      {
        heading: { en: 'A reliable four-paragraph plan', bn: 'নির্ভরযোগ্য চার অনুচ্ছেদের পরিকল্পনা' },
        body: {
          en: 'Introduction: paraphrase the topic + thesis (your position).\nBody 1: main idea → explanation → example.\nBody 2: second idea (or the other view) → explanation → example.\nConclusion: restate your position; no new ideas.\n\nTwo well-developed ideas are better than four undeveloped ones.',
          bn: 'ভূমিকা: বিষয়টির paraphrase + thesis (আপনার অবস্থান)।\nমূল অনুচ্ছেদ ১: প্রধান ভাবনা → ব্যাখ্যা → উদাহরণ।\nমূল অনুচ্ছেদ ২: দ্বিতীয় ভাবনা (বা অন্য মত) → ব্যাখ্যা → উদাহরণ।\nউপসংহার: নিজের অবস্থান পুনরায় বলুন; নতুন ভাবনা নয়।\n\nঅনুন্নত চারটি ভাবনার চেয়ে সুগঠিত দুটি ভাবনা ভালো।',
        },
      },
    ],
    mistakes: [
      { wrong: 'Writing a memorised introduction that does not match the question', right: 'Paraphrase this question\'s topic', note: { en: 'Memorised language is easy for examiners to spot and does not answer the task.', bn: 'মুখস্থ ভাষা পরীক্ষকরা সহজেই চিনতে পারেন এবং তা প্রশ্নের উত্তর দেয় না।' } },
      { wrong: 'Changing your opinion in the conclusion', right: 'Keep one clear position throughout', note: { en: 'Consistency shows a clear position.', bn: 'ধারাবাহিকতা স্পষ্ট অবস্থান প্রকাশ করে।' } },
    ],
    exercises: [
      { id: 's4-q1', type: 'mcq', prompt: '"Some people think X. Others think Y. Discuss both views and give your opinion." How many things must you do?', options: ['One', 'Two', 'Three', 'Four'], answer: 2, explanation: { en: 'Discuss view X, discuss view Y, and give your own opinion.', bn: 'X মত আলোচনা, Y মত আলোচনা, এবং নিজের মতামত দেওয়া।' } },
      { id: 's4-q2', type: 'mcq', prompt: 'Which is a clear thesis statement?', options: ['There are many opinions about this topic.', 'This essay will talk about technology.', 'I strongly believe that the benefits of online learning outweigh its drawbacks.', 'Technology is a hot topic nowadays.'], answer: 2, explanation: { en: 'It states a clear, arguable position.', bn: 'এটি একটি স্পষ্ট, যুক্তিযোগ্য অবস্থান প্রকাশ করে।' } },
      { id: 's4-q3', type: 'ordering', prompt: 'Order the parts of a body paragraph.', items: ['Topic sentence (main idea)', 'Explanation', 'Specific example', 'Link back to the question'], explanation: { en: 'Point → explain → example → link.', bn: 'বক্তব্য → ব্যাখ্যা → উদাহরণ → প্রশ্নের সঙ্গে সংযোগ।' } },
      { id: 's4-q4', type: 'tf', prompt: 'The conclusion is a good place to introduce a new argument.', answer: false, explanation: { en: 'Conclusions summarise; new ideas belong in body paragraphs.', bn: 'উপসংহার সারসংক্ষেপ করে; নতুন ভাবনা মূল অনুচ্ছেদে থাকে।' } },
      { id: 's4-q5', type: 'fill', prompt: 'Task 2 requires at least ___ words.', answers: ['250', 'two hundred and fifty', 'two hundred fifty'], explanation: { en: 'The minimum for Task 2 is 250 words (Task 1 is 150).', bn: 'Task 2-এর জন্য ন্যূনতম ২৫০ শব্দ (Task 1-এর জন্য ১৫০)।' } },
    ],
    tags: ['writing', 'task-2', 'strategy', 'advanced'],
  },
]
