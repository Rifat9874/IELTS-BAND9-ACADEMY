import type { Lesson } from '../schema'

/** Grammar Academy lessons, Stages 1–3. Original content, CC BY-SA 4.0. */
export const grammarLessons: Lesson[] = [
  {
    id: 'g-past-simple',
    courseId: 'grammar-essentials',
    stage: 1,
    cefr: 'A2',
    title: { en: 'The past simple', bn: 'সাধারণ অতীত কাল (Past Simple)' },
    summary: { en: 'Talk about finished actions at a known time in the past, with regular and irregular verbs.', bn: 'অতীতের নির্দিষ্ট সময়ে শেষ হওয়া কাজ বলুন — নিয়মিত ও অনিয়মিত ক্রিয়াসহ।' },
    minutes: 25,
    objectives: [
      { en: 'Form regular past verbs with -ed', bn: '-ed যোগ করে নিয়মিত অতীত ক্রিয়া তৈরি' },
      { en: 'Learn 12 common irregular verbs', bn: '১২টি সাধারণ অনিয়মিত ক্রিয়া শেখা' },
      { en: 'Make questions and negatives with did', bn: 'did দিয়ে প্রশ্ন ও না-বোধক বাক্য' },
    ],
    prerequisites: ['f-present-simple'],
    sections: [
      {
        heading: { en: 'Regular and irregular verbs', bn: 'নিয়মিত ও অনিয়মিত ক্রিয়া' },
        body: {
          en: 'Regular verbs add -ed: work → worked, study → studied, stop → stopped. Many common verbs are irregular and must be memorised: go → went, have → had, see → saw, make → made, take → took, get → got, come → came, give → gave, write → wrote, buy → bought, think → thought, find → found.',
          bn: 'নিয়মিত ক্রিয়ায় -ed যোগ হয়: work → worked, study → studied, stop → stopped। অনেক সাধারণ ক্রিয়া অনিয়মিত, সেগুলো মুখস্থ করতে হয়: go → went, have → had, see → saw, make → made, take → took, get → got, come → came, give → gave, write → wrote, buy → bought, think → thought, find → found।',
        },
        examples: [{ en: 'Last year I visited Cox\'s Bazar. We stayed for three days and saw the sunset every evening.', bn: 'গত বছর আমি কক্সবাজার গিয়েছিলাম। আমরা তিন দিন ছিলাম এবং প্রতি সন্ধ্যায় সূর্যাস্ত দেখেছিলাম।' }],
      },
      {
        heading: { en: 'Questions and negatives with "did"', bn: '"did" দিয়ে প্রশ্ন ও না-বোধক' },
        body: {
          en: 'Use did / did not (didn\'t) + base verb for every subject. Did you go? I didn\'t go. Never use a past form after "did": ✗ Did you went?',
          bn: 'সব কর্তার সঙ্গে did / did not (didn\'t) + মূল ক্রিয়া। Did you go? I didn\'t go। "did"-এর পরে কখনো অতীত রূপ নয়: ✗ Did you went?',
        },
      },
    ],
    mistakes: [
      { wrong: 'I goed to the market.', right: 'I went to the market.', note: { en: '"Go" is irregular.', bn: '"Go" অনিয়মিত ক্রিয়া।' } },
      { wrong: "She didn't came.", right: "She didn't come.", note: { en: 'Base verb after "didn\'t".', bn: '"didn\'t"-এর পরে মূল ক্রিয়া।' } },
    ],
    exercises: [
      { id: 'g1-q1', type: 'fill', prompt: 'Yesterday I ___ (buy) a new notebook.', answers: ['bought'], explanation: { en: 'buy → bought (irregular).', bn: 'buy → bought (অনিয়মিত)।' } },
      { id: 'g1-q2', type: 'fill', prompt: 'They ___ (study) all night before the exam.', answers: ['studied'], explanation: { en: 'Consonant + y → -ied.', bn: 'ব্যঞ্জনবর্ণ + y → -ied।' } },
      { id: 'g1-q3', type: 'correction', prompt: 'Correct the sentence: Did you saw the match?', answers: ['Did you see the match?'], explanation: { en: '"Did" + base verb.', bn: '"Did" + মূল ক্রিয়া।' } },
      { id: 'g1-q4', type: 'matching', prompt: 'Match each verb with its past form.', pairs: [{ left: 'write', right: 'wrote' }, { left: 'think', right: 'thought' }, { left: 'take', right: 'took' }, { left: 'give', right: 'gave' }], explanation: { en: 'These are common irregular verbs.', bn: 'এগুলো সাধারণ অনিয়মিত ক্রিয়া।' } },
      { id: 'g1-q5', type: 'mcq', prompt: 'Which time phrase fits the past simple?', options: ['since 2020', 'two days ago', 'every day', 'tomorrow'], answer: 1, explanation: { en: '"Ago" points to a finished time in the past.', bn: '"Ago" অতীতের একটি শেষ হওয়া সময় নির্দেশ করে।' } },
    ],
    next: 'g-prepositions',
    tags: ['grammar', 'tenses', 'elementary'],
  },
  {
    id: 'g-prepositions',
    courseId: 'grammar-essentials',
    stage: 1,
    cefr: 'A2',
    title: { en: 'Prepositions of time and place', bn: 'সময় ও স্থানের Preposition' },
    summary: { en: 'Use in, on and at correctly for time and place.', bn: 'সময় ও স্থানের জন্য in, on, at সঠিকভাবে ব্যবহার করুন।' },
    minutes: 20,
    objectives: [
      { en: 'Apply the in / on / at pyramid for time', bn: 'সময়ের জন্য in / on / at নিয়ম প্রয়োগ' },
      { en: 'Use in / on / at for places', bn: 'স্থানের জন্য in / on / at ব্যবহার' },
    ],
    prerequisites: ['f-time-numbers'],
    sections: [
      {
        heading: { en: 'Time: from big to small', bn: 'সময়: বড় থেকে ছোট' },
        body: {
          en: 'IN for long periods: in 2025, in July, in the morning, in summer. ON for days and dates: on Friday, on 16 December. AT for exact times: at 6 p.m., at night, at the weekend (British English).',
          bn: 'দীর্ঘ সময়ের জন্য IN: in 2025, in July, in the morning, in summer। দিন ও তারিখের জন্য ON: on Friday, on 16 December। নির্দিষ্ট সময়ের জন্য AT: at 6 p.m., at night, at the weekend (ব্রিটিশ ইংরেজি)।',
        },
      },
      {
        heading: { en: 'Place', bn: 'স্থান' },
        body: {
          en: 'IN = inside an area or space: in Dhaka, in the room. ON = on a surface or line: on the table, on the wall, on the second floor. AT = a point or specific location: at the bus stop, at university, at home.',
          bn: 'IN = কোনো এলাকা বা স্থানের ভেতরে: in Dhaka, in the room। ON = কোনো তলের ওপর: on the table, on the wall, on the second floor। AT = নির্দিষ্ট বিন্দু বা স্থান: at the bus stop, at university, at home।',
        },
      },
    ],
    mistakes: [
      { wrong: 'in the weekend', right: 'at the weekend (UK) / on the weekend (US)', note: { en: 'Not "in".', bn: '"in" নয়।' } },
      { wrong: 'I arrived to Dhaka.', right: 'I arrived in Dhaka.', note: { en: 'Arrive in (city) / at (building).', bn: 'শহরে arrive in, ভবনে arrive at।' } },
    ],
    exercises: [
      { id: 'g2-q1', type: 'mcq', prompt: 'The exam is ___ 10 a.m.', options: ['in', 'on', 'at', 'by'], answer: 2, explanation: { en: 'Exact clock time → at.', bn: 'নির্দিষ্ট ঘড়ির সময় → at।' } },
      { id: 'g2-q2', type: 'mcq', prompt: 'My birthday is ___ 3 May.', options: ['in', 'on', 'at', 'to'], answer: 1, explanation: { en: 'Dates → on.', bn: 'তারিখ → on।' } },
      { id: 'g2-q3', type: 'fill', prompt: 'The poster is ___ the wall.', answers: ['on'], explanation: { en: 'A surface → on.', bn: 'তল → on।' } },
      { id: 'g2-q4', type: 'fill', prompt: 'We usually study ___ the evening.', answers: ['in'], explanation: { en: 'Parts of the day (except night) → in.', bn: 'দিনের অংশ (রাত বাদে) → in।' } },
      { id: 'g2-q5', type: 'correction', prompt: 'Correct the sentence: She lives at Bangladesh.', answers: ['She lives in Bangladesh.'], explanation: { en: 'Countries and cities → in.', bn: 'দেশ ও শহর → in।' } },
    ],
    next: 'g-present-perfect',
    tags: ['grammar', 'prepositions', 'elementary'],
  },
  {
    id: 'g-present-perfect',
    courseId: 'grammar-essentials',
    stage: 2,
    cefr: 'B1',
    title: { en: 'Present perfect vs past simple', bn: 'Present Perfect বনাম Past Simple' },
    summary: { en: 'Choose correctly between "I have visited" and "I visited" — a frequent IELTS accuracy issue.', bn: '"I have visited" আর "I visited"-এর মধ্যে সঠিকটি বেছে নিন — IELTS-এ খুব সাধারণ একটি ভুল।' },
    minutes: 25,
    objectives: [
      { en: 'Form the present perfect: have/has + past participle', bn: 'present perfect গঠন: have/has + past participle' },
      { en: 'Use "for", "since", "ever", "already", "yet"', bn: '"for", "since", "ever", "already", "yet" ব্যবহার' },
      { en: 'Avoid present perfect with finished-time phrases', bn: 'শেষ হওয়া সময়বাচক শব্দের সঙ্গে present perfect এড়ানো' },
    ],
    prerequisites: ['g-past-simple'],
    sections: [
      {
        heading: { en: 'The key difference', bn: 'মূল পার্থক্য' },
        body: {
          en: 'Past simple = finished time that is stated or understood: I visited Sylhet in 2022.\n\nPresent perfect = past action connected to now, with no finished time stated: I have visited Sylhet twice (in my life, up to now). Also for situations that started in the past and continue: She has lived here since 2019 / for five years.',
          bn: 'Past simple = বলা বা বোঝা যায় এমন শেষ হওয়া সময়: I visited Sylhet in 2022।\n\nPresent perfect = অতীতের কাজ যার সঙ্গে বর্তমানের সম্পর্ক আছে, কোনো নির্দিষ্ট শেষ সময় বলা হয়নি: I have visited Sylhet twice (জীবনে এ পর্যন্ত)। অতীতে শুরু হয়ে এখনো চলছে এমন অবস্থার জন্যও: She has lived here since 2019 / for five years।',
        },
      },
      {
        heading: { en: 'For or since?', bn: 'For নাকি since?' },
        body: {
          en: '"For" + a length of time (for three years). "Since" + a starting point (since January, since I was a child).\n\nIn Writing Task 1, use the past simple for data from finished years: "Sales rose in 2010", not "have risen in 2010".',
          bn: '"For" + সময়ের দৈর্ঘ্য (for three years)। "Since" + শুরুর সময় (since January, since I was a child)।\n\nWriting Task 1-এ শেষ হওয়া বছরের তথ্যের জন্য past simple লিখুন: "Sales rose in 2010", "have risen in 2010" নয়।',
        },
      },
    ],
    mistakes: [
      { wrong: 'I have finished my degree last year.', right: 'I finished my degree last year.', note: { en: '"Last year" is finished time.', bn: '"Last year" শেষ হওয়া সময়।' } },
      { wrong: 'I live here since 2020.', right: 'I have lived here since 2020.', note: { en: 'Continuing situation → present perfect.', bn: 'চলমান অবস্থা → present perfect।' } },
    ],
    exercises: [
      { id: 'g3-q1', type: 'mcq', prompt: 'I ___ to Malaysia three times.', options: ['went', 'have been', 'go', 'was going'], answer: 1, explanation: { en: 'Life experience with no finished time → present perfect.', bn: 'নির্দিষ্ট সময় ছাড়া জীবনের অভিজ্ঞতা → present perfect।' } },
      { id: 'g3-q2', type: 'mcq', prompt: 'She ___ her IELTS test in March.', options: ['has taken', 'took', 'has took', 'takes'], answer: 1, explanation: { en: '"In March" is a finished time → past simple.', bn: '"In March" শেষ হওয়া সময় → past simple।' } },
      { id: 'g3-q3', type: 'fill', prompt: 'We have known each other ___ ten years.', answers: ['for'], explanation: { en: 'Length of time → for.', bn: 'সময়ের দৈর্ঘ্য → for।' } },
      { id: 'g3-q4', type: 'fill', prompt: 'He has worked here ___ 2021.', answers: ['since'], explanation: { en: 'Starting point → since.', bn: 'শুরুর সময় → since।' } },
      { id: 'g3-q5', type: 'correction', prompt: 'Correct the sentence: I have seen him yesterday.', answers: ['I saw him yesterday.'], explanation: { en: '"Yesterday" requires the past simple.', bn: '"Yesterday" থাকলে past simple।' } },
      { id: 'g3-q6', type: 'tf', prompt: 'In Writing Task 1, "The figure has increased in 2015" is correct.', answer: false, explanation: { en: 'A specific finished year needs the past simple: "increased in 2015".', bn: 'নির্দিষ্ট শেষ হওয়া বছরে past simple: "increased in 2015"।' } },
    ],
    next: 'g-subject-verb',
    tags: ['grammar', 'tenses', 'intermediate'],
  },
  {
    id: 'g-subject-verb',
    courseId: 'grammar-essentials',
    stage: 2,
    cefr: 'B1',
    title: { en: 'Subject–verb agreement', bn: 'কর্তা ও ক্রিয়ার মিল (Subject–Verb Agreement)' },
    summary: { en: 'Make verbs agree with their real subject, even in long academic sentences.', bn: 'দীর্ঘ একাডেমিক বাক্যেও ক্রিয়াকে তার আসল কর্তার সঙ্গে মেলান।' },
    minutes: 20,
    objectives: [
      { en: 'Find the real subject of a long sentence', bn: 'দীর্ঘ বাক্যের আসল কর্তা খুঁজে বের করা' },
      { en: 'Handle "the number of", "each", "one of", uncountable nouns', bn: '"the number of", "each", "one of" ও অগণনীয় বিশেষ্য সামলানো' },
    ],
    prerequisites: ['f-present-simple'],
    sections: [
      {
        heading: { en: 'Find the head noun', bn: 'মূল বিশেষ্য খুঁজুন' },
        body: {
          en: 'Ignore phrases between the subject and the verb. "The quality of the roads in rural areas IS poor" — the subject is "quality", not "roads" or "areas".',
          bn: 'কর্তা ও ক্রিয়ার মাঝের বাক্যাংশ উপেক্ষা করুন। "The quality of the roads in rural areas IS poor" — এখানে কর্তা "quality", "roads" বা "areas" নয়।',
        },
      },
      {
        heading: { en: 'Tricky subjects in IELTS writing', bn: 'IELTS লেখায় কঠিন কর্তা' },
        body: {
          en: '"The number of students has increased" (singular: the number). "A number of students have complained" (plural: many students). "Each / Every country has…". "One of the main reasons is…". Uncountable nouns are singular: information, research, advice, equipment, traffic.',
          bn: '"The number of students has increased" (একবচন: the number)। "A number of students have complained" (বহুবচন: অনেক ছাত্র)। "Each / Every country has…"। "One of the main reasons is…"। অগণনীয় বিশেষ্য একবচন: information, research, advice, equipment, traffic।',
        },
      },
    ],
    mistakes: [
      { wrong: 'The number of cars are rising.', right: 'The number of cars is rising.', note: { en: '"The number" is singular.', bn: '"The number" একবচন।' } },
      { wrong: 'Researches shows…', right: 'Research shows…', note: { en: '"Research" is uncountable.', bn: '"Research" অগণনীয়।' } },
    ],
    exercises: [
      { id: 'g4-q1', type: 'mcq', prompt: 'The price of vegetables in city markets ___ risen sharply.', options: ['have', 'has', 'are', 'were'], answer: 1, explanation: { en: 'The subject is "price" (singular).', bn: 'কর্তা "price" (একবচন)।' } },
      { id: 'g4-q2', type: 'mcq', prompt: 'One of the biggest problems ___ air pollution.', options: ['are', 'is', 'were', 'have'], answer: 1, explanation: { en: '"One" is the subject → singular.', bn: '"One" কর্তা → একবচন।' } },
      { id: 'g4-q3', type: 'fill', prompt: 'The number of international students ___ (grow) every year.', answers: ['grows', 'is growing'], explanation: { en: '"The number" takes a singular verb.', bn: '"The number"-এর সঙ্গে একবচন ক্রিয়া।' } },
      { id: 'g4-q4', type: 'correction', prompt: 'Correct the sentence: The informations are useful.', answers: ['The information is useful.'], explanation: { en: '"Information" is uncountable: no -s, singular verb.', bn: '"Information" অগণনীয়: -s নেই, একবচন ক্রিয়া।' } },
      { id: 'g4-q5', type: 'tf', prompt: '"Every student have a laptop" is correct.', answer: false, explanation: { en: '"Every" takes a singular verb: "Every student has…".', bn: '"Every"-এর সঙ্গে একবচন ক্রিয়া: "Every student has…"।' } },
    ],
    next: 'g-passive',
    tags: ['grammar', 'accuracy', 'intermediate', 'writing'],
  },
  {
    id: 'g-passive',
    courseId: 'grammar-essentials',
    stage: 3,
    cefr: 'B2',
    title: { en: 'The passive voice', bn: 'কর্মবাচ্য (Passive Voice)' },
    summary: { en: 'Form the passive in different tenses and use it to describe processes in Writing Task 1.', bn: 'বিভিন্ন কালে passive গঠন করুন এবং Writing Task 1-এ প্রক্রিয়া বর্ণনায় এটি ব্যবহার করুন।' },
    minutes: 25,
    objectives: [
      { en: 'Form the passive: be + past participle', bn: 'passive গঠন: be + past participle' },
      { en: 'Decide when the passive is better than the active', bn: 'কখন active-এর চেয়ে passive ভালো তা বোঝা' },
    ],
    prerequisites: ['g-present-perfect'],
    sections: [
      {
        heading: { en: 'Form', bn: 'গঠন' },
        body: {
          en: 'Passive = the right form of "be" + past participle. Present: Tea is grown in Sylhet. Past: The bridge was opened in 2022. Present perfect: Many trees have been cut down. Modal: The forms must be signed.',
          bn: 'Passive = "be"-এর সঠিক রূপ + past participle। বর্তমান: Tea is grown in Sylhet। অতীত: The bridge was opened in 2022। Present perfect: Many trees have been cut down। Modal: The forms must be signed।',
        },
      },
      {
        heading: { en: 'When to use it', bn: 'কখন ব্যবহার করবেন' },
        body: {
          en: 'Use the passive when the action matters more than who does it, or the doer is unknown or obvious. It is essential for process diagrams: "First, the cocoa beans are harvested. They are then dried in the sun before being transported to the factory."',
          bn: 'কে কাজটি করছে তার চেয়ে কাজটি বেশি গুরুত্বপূর্ণ হলে, অথবা কর্তা অজানা বা স্পষ্ট হলে passive ব্যবহার করুন। process diagram-এর জন্য এটি অপরিহার্য: "First, the cocoa beans are harvested. They are then dried in the sun before being transported to the factory."',
        },
      },
    ],
    mistakes: [
      { wrong: 'The rice is harvest in autumn.', right: 'The rice is harvested in autumn.', note: { en: 'Use the past participle.', bn: 'past participle ব্যবহার করুন।' } },
      { wrong: 'The accident was happened at night.', right: 'The accident happened at night.', note: { en: '"Happen" has no passive.', bn: '"Happen" ক্রিয়ার passive হয় না।' } },
    ],
    exercises: [
      { id: 'g5-q1', type: 'fill', prompt: 'The letters ___ (deliver) every morning.', answers: ['are delivered'], explanation: { en: 'Present simple passive: are + delivered.', bn: 'Present simple passive: are + delivered।' } },
      { id: 'g5-q2', type: 'fill', prompt: 'The Padma Bridge ___ (open) in 2022.', answers: ['was opened'], explanation: { en: 'Past simple passive: was + opened.', bn: 'Past simple passive: was + opened।' } },
      { id: 'g5-q3', type: 'mcq', prompt: 'Which sentence is passive?', options: ['Farmers grow jute.', 'Jute is grown by farmers.', 'Farmers are growing jute.', 'Jute grows quickly.'], answer: 1, explanation: { en: 'be (is) + past participle (grown).', bn: 'be (is) + past participle (grown)।' } },
      { id: 'g5-q4', type: 'correction', prompt: 'Correct the sentence: The problem was occurred last week.', answers: ['The problem occurred last week.'], explanation: { en: '"Occur" is intransitive and has no passive.', bn: '"Occur" অকর্মক ক্রিয়া, তাই passive হয় না।' } },
      { id: 'g5-q5', type: 'ordering', prompt: 'Put the process steps into a passive sentence.', items: ['The', 'water', 'is', 'then', 'filtered'], explanation: { en: 'Subject + is + then + past participle.', bn: 'কর্তা + is + then + past participle।' } },
    ],
    next: 'g-conditionals',
    tags: ['grammar', 'writing', 'task-1', 'upper-intermediate'],
  },
  {
    id: 'g-conditionals',
    courseId: 'grammar-essentials',
    stage: 3,
    cefr: 'B2',
    title: { en: 'Conditional sentences', bn: 'শর্তবাচক বাক্য (Conditionals)' },
    summary: { en: 'Use zero, first, second and third conditionals to discuss real and imagined situations in essays and speaking.', bn: 'রচনা ও কথোপকথনে বাস্তব ও কাল্পনিক অবস্থা বোঝাতে zero, first, second ও third conditional ব্যবহার করুন।' },
    minutes: 25,
    objectives: [
      { en: 'Form the four main conditionals', bn: 'চারটি প্রধান conditional গঠন' },
      { en: 'Use conditionals to develop Task 2 arguments', bn: 'Task 2-এর যুক্তি বিকাশে conditional ব্যবহার' },
    ],
    prerequisites: ['g-present-perfect'],
    sections: [
      {
        heading: { en: 'The four types', bn: 'চার ধরন' },
        body: {
          en: 'Zero (facts): If you heat ice, it melts.\nFirst (real future): If the government invests in rail, traffic will fall.\nSecond (unreal present/future): If I had more time, I would learn French.\nThird (unreal past): If she had studied harder, she would have passed.',
          bn: 'Zero (চিরসত্য): If you heat ice, it melts।\nFirst (সম্ভাব্য ভবিষ্যৎ): If the government invests in rail, traffic will fall।\nSecond (অবাস্তব বর্তমান/ভবিষ্যৎ): If I had more time, I would learn French।\nThird (অবাস্তব অতীত): If she had studied harder, she would have passed।',
        },
      },
      {
        heading: { en: 'In IELTS essays', bn: 'IELTS রচনায়' },
        body: {
          en: 'Conditionals show consequences clearly: "If public transport were cheaper, fewer people would drive to work." Do not put "will" or "would" in the if-clause.',
          bn: 'Conditional ফলাফল স্পষ্টভাবে দেখায়: "If public transport were cheaper, fewer people would drive to work." if-অংশে "will" বা "would" বসাবেন না।',
        },
      },
    ],
    mistakes: [
      { wrong: 'If it will rain, we will stay home.', right: 'If it rains, we will stay home.', note: { en: 'Present tense in the if-clause.', bn: 'if-অংশে বর্তমান কাল।' } },
      { wrong: 'If I would be rich, I would travel.', right: 'If I were rich, I would travel.', note: { en: 'Past form in the if-clause.', bn: 'if-অংশে অতীত রূপ।' } },
    ],
    exercises: [
      { id: 'g6-q1', type: 'mcq', prompt: 'If you ___ water to 100°C, it boils.', options: ['heat', 'will heat', 'heated', 'would heat'], answer: 0, explanation: { en: 'Zero conditional: present + present.', bn: 'Zero conditional: বর্তমান + বর্তমান।' } },
      { id: 'g6-q2', type: 'mcq', prompt: 'If I ___ you, I would take the test again.', options: ['am', 'was being', 'were', 'will be'], answer: 2, explanation: { en: 'Second conditional advice: "If I were you…".', bn: 'Second conditional-এ পরামর্শ: "If I were you…"।' } },
      { id: 'g6-q3', type: 'fill', prompt: 'If cities ___ (plant) more trees, the air will be cleaner.', answers: ['plant'], explanation: { en: 'First conditional: present in the if-clause.', bn: 'First conditional: if-অংশে বর্তমান কাল।' } },
      { id: 'g6-q4', type: 'correction', prompt: 'Correct the sentence: If he would have left earlier, he would have caught the bus.', answers: ['If he had left earlier, he would have caught the bus.'], explanation: { en: 'Third conditional: if + past perfect.', bn: 'Third conditional: if + past perfect।' } },
      { id: 'g6-q5', type: 'matching', prompt: 'Match each sentence with its conditional type.', pairs: [{ left: 'If it rains, the roads flood.', right: 'zero' }, { left: 'If it rains, I will stay in.', right: 'first' }, { left: 'If I won, I would celebrate.', right: 'second' }, { left: 'If I had known, I would have come.', right: 'third' }], explanation: { en: 'Look at the verb forms in both clauses.', bn: 'দুই অংশের ক্রিয়ার রূপ লক্ষ করুন।' } },
    ],
    next: 'g-relative-clauses',
    tags: ['grammar', 'writing', 'speaking', 'upper-intermediate'],
  },
  {
    id: 'g-relative-clauses',
    courseId: 'grammar-essentials',
    stage: 3,
    cefr: 'B2',
    title: { en: 'Relative clauses', bn: 'Relative Clause (সম্পর্কবাচক উপবাক্য)' },
    summary: { en: 'Combine ideas with who, which, that, where and whose to write complex sentences accurately.', bn: 'who, which, that, where ও whose দিয়ে ভাব যুক্ত করে নির্ভুল জটিল বাক্য লিখুন।' },
    minutes: 25,
    objectives: [
      { en: 'Choose the correct relative pronoun', bn: 'সঠিক relative pronoun বেছে নেওয়া' },
      { en: 'Punctuate defining and non-defining clauses', bn: 'defining ও non-defining clause-এ সঠিক যতিচিহ্ন ব্যবহার' },
    ],
    prerequisites: ['g-subject-verb'],
    sections: [
      {
        heading: { en: 'Choosing the pronoun', bn: 'pronoun বেছে নেওয়া' },
        body: {
          en: 'who → people; which → things; that → people or things (defining clauses only); where → places; whose → possession.\n\nStudents who work part-time often have less time to study.',
          bn: 'who → মানুষ; which → বস্তু; that → মানুষ বা বস্তু (শুধু defining clause-এ); where → স্থান; whose → মালিকানা।\n\nStudents who work part-time often have less time to study।',
        },
      },
      {
        heading: { en: 'Defining vs non-defining', bn: 'Defining বনাম non-defining' },
        body: {
          en: 'A defining clause identifies which one; no commas: The book that I borrowed is overdue.\nA non-defining clause adds extra information; use commas and never "that": Dhaka, which is the capital, is very crowded.',
          bn: 'Defining clause নির্দিষ্ট করে কোনটি; কমা বসে না: The book that I borrowed is overdue।\nNon-defining clause বাড়তি তথ্য দেয়; কমা বসে এবং কখনো "that" নয়: Dhaka, which is the capital, is very crowded।',
        },
      },
    ],
    mistakes: [
      { wrong: 'My brother, that lives in Canada, is a nurse.', right: 'My brother, who lives in Canada, is a nurse.', note: { en: 'No "that" in non-defining clauses.', bn: 'non-defining clause-এ "that" নয়।' } },
      { wrong: 'The man which helped me…', right: 'The man who helped me…', note: { en: '"Who" for people.', bn: 'মানুষের জন্য "who"।' } },
    ],
    exercises: [
      { id: 'g7-q1', type: 'mcq', prompt: 'This is the village ___ my grandparents were born.', options: ['which', 'where', 'who', 'whose'], answer: 1, explanation: { en: 'A place → where.', bn: 'স্থান → where।' } },
      { id: 'g7-q2', type: 'mcq', prompt: 'Children ___ parents read to them often develop better vocabulary.', options: ['who', 'which', 'whose', 'that'], answer: 2, explanation: { en: 'Possession (their parents) → whose.', bn: 'মালিকানা (তাদের বাবা-মা) → whose।' } },
      { id: 'g7-q3', type: 'fill', prompt: 'The scientist ___ discovered penicillin was Alexander Fleming.', answers: ['who', 'that'], explanation: { en: 'A person in a defining clause → who / that.', bn: 'defining clause-এ ব্যক্তি → who / that।' } },
      { id: 'g7-q4', type: 'correction', prompt: 'Correct the sentence: Chattogram, that is a port city, is growing fast.', answers: ['Chattogram, which is a port city, is growing fast.'], explanation: { en: 'Non-defining clause → which, with commas.', bn: 'Non-defining clause → কমাসহ which।' } },
      { id: 'g7-q5', type: 'tf', prompt: 'Non-defining relative clauses are separated by commas.', answer: true, explanation: { en: 'Commas show the information is extra.', bn: 'কমা দেখায় তথ্যটি বাড়তি।' } },
    ],
    next: 's-paraphrasing',
    tags: ['grammar', 'writing', 'complex-sentences', 'upper-intermediate'],
  },
]
