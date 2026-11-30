import type { ListeningExercise } from './schema'

/**
 * Original listening scripts. Audio is generated in the learner's browser with the Web Speech API
 * (speech synthesis) and is labelled as synthesized everywhere it is played.
 */
export const listeningExercises: ListeningExercise[] = [
  {
    id: 'l-course-enrolment',
    title: 'Enrolling on an evening course',
    part: 1,
    level: 'elementary',
    context: {
      en: 'A phone call between a college receptionist and a student who wants to join an evening course. Everyday conversation, like IELTS Listening Part 1.',
      bn: 'কলেজের রিসেপশনিস্ট ও সান্ধ্যকালীন কোর্সে ভর্তি হতে চাওয়া একজন শিক্ষার্থীর ফোনালাপ। IELTS Listening Part 1-এর মতো দৈনন্দিন কথোপকথন।',
    },
    script: [
      { speaker: 'Receptionist', voice: 'a', text: 'Good afternoon, Riverside College. How can I help you?' },
      { speaker: 'Student', voice: 'b', text: "Hello. I'd like to join one of your evening courses. The one on public speaking." },
      { speaker: 'Receptionist', voice: 'a', text: "Of course. I'll just take some details. Can I have your surname, please?" },
      { speaker: 'Student', voice: 'b', text: "Yes, it's Rahman. That's R, A, H, M, A, N." },
      { speaker: 'Receptionist', voice: 'a', text: 'Thank you. And a contact phone number?' },
      { speaker: 'Student', voice: 'b', text: "It's 0 7 7 0 0, 9 4 1 6 2 8." },
      { speaker: 'Receptionist', voice: 'a', text: "Let me read that back. 0 7 7 0 0, 9 4 1 6 2 8. Good. Now, the public speaking course runs on Tuesdays and Thursdays. Which day would suit you?" },
      { speaker: 'Student', voice: 'b', text: "Tuesday would be easier. Oh, wait. I have a work meeting every Tuesday. So Thursday, please." },
      { speaker: 'Receptionist', voice: 'a', text: "Thursday it is. The class starts at a quarter to seven and finishes at half past eight." },
      { speaker: 'Student', voice: 'b', text: 'And how much does it cost?' },
      { speaker: 'Receptionist', voice: 'a', text: "The full course is ninety-five pounds. Students get a discount, so it would be seventy pounds if you're studying full-time." },
      { speaker: 'Student', voice: 'b', text: "I'm working, so I'll pay the full price." },
      { speaker: 'Receptionist', voice: 'a', text: 'No problem. And can I ask how you heard about us?' },
      { speaker: 'Student', voice: 'b', text: 'I saw a poster in the library. My friend also mentioned it.' },
      { speaker: 'Receptionist', voice: 'a', text: "Thank you. The first class is in Room twelve, on the second floor. Please bring a notebook. That's all." },
    ],
    groups: [
      {
        title: 'Questions 1–6',
        instruction: {
          en: 'Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.',
          bn: 'ফর্মটি পূরণ করুন। প্রতিটি উত্তরে একটি শব্দ এবং/অথবা একটি সংখ্যা লিখুন।',
        },
        questions: [
          { id: 'l1-q1', type: 'fill', prompt: 'Surname: ___', answers: ['Rahman'], maxWords: 1, explanation: { en: 'The student spells it: R-A-H-M-A-N.', bn: 'শিক্ষার্থী বানান করে বলেন: R-A-H-M-A-N।' } },
          { id: 'l1-q2', type: 'fill', prompt: 'Phone number: ___', answers: ['07700941628', '07700 941628', '077009 41628'], maxWords: 2, explanation: { en: 'The receptionist reads it back: 07700 941628.', bn: 'রিসেপশনিস্ট নম্বরটি আবার পড়ে শোনান: 07700 941628।' } },
          { id: 'l1-q3', type: 'fill', prompt: 'Day chosen: ___', answers: ['Thursday', 'Thursdays'], maxWords: 1, explanation: { en: 'The student first says Tuesday, then changes to Thursday because of a meeting — a typical distractor.', bn: 'শিক্ষার্থী প্রথমে Tuesday বলেন, পরে মিটিংয়ের কারণে Thursday বেছে নেন — এটি একটি সাধারণ বিভ্রান্তিকর কৌশল।' } },
          { id: 'l1-q4', type: 'fill', prompt: 'Class start time: ___ p.m.', answers: ['6:45', '6.45', '18:45'], maxWords: 1, explanation: { en: '"A quarter to seven" = 6:45.', bn: '"A quarter to seven" = ৬:৪৫।' } },
          { id: 'l1-q5', type: 'fill', prompt: 'Fee to pay: £___', answers: ['95', 'ninety-five'], maxWords: 1, explanation: { en: 'The student works, so pays the full price of £95, not the £70 student price.', bn: 'শিক্ষার্থী চাকরি করেন, তাই পুরো ফি £৯৫ দেবেন, শিক্ষার্থী-ফি £৭০ নয়।' } },
          { id: 'l1-q6', type: 'fill', prompt: 'Heard about the course from: a ___ in the library', answers: ['poster'], maxWords: 1, explanation: { en: '"I saw a poster in the library."', bn: '"I saw a poster in the library."' } },
        ],
      },
      {
        title: 'Questions 7–8',
        instruction: { en: 'Choose the correct letter.', bn: 'সঠিক উত্তরটি বেছে নিন।' },
        questions: [
          { id: 'l1-q7', type: 'mcq', prompt: 'Where is the first class?', options: ['Room 12, first floor', 'Room 12, second floor', 'Room 20, second floor', 'The library'], answer: 1, explanation: { en: '"Room twelve, on the second floor."', bn: '"Room twelve, on the second floor."' } },
          { id: 'l1-q8', type: 'mcq', prompt: 'What should the student bring?', options: ['A laptop', 'A textbook', 'A notebook', 'Photo ID'], answer: 2, explanation: { en: '"Please bring a notebook."', bn: '"Please bring a notebook."' } },
        ],
      },
    ],
  },
  {
    id: 'l-bike-share',
    title: 'A talk about a city bike-sharing scheme',
    part: 2,
    level: 'intermediate',
    context: {
      en: 'A local transport officer explains a new bike-sharing scheme to residents. A monologue, like IELTS Listening Part 2.',
      bn: 'একজন স্থানীয় পরিবহন কর্মকর্তা বাসিন্দাদের নতুন বাইক-শেয়ারিং ব্যবস্থা ব্যাখ্যা করছেন। IELTS Listening Part 2-এর মতো একক বক্তৃতা।',
    },
    script: [
      { speaker: 'Officer', voice: 'a', text: "Good evening, everyone, and thank you for coming. I'm here to tell you about Cycle City, the new bike-sharing scheme that begins next month." },
      { speaker: 'Officer', voice: 'a', text: "In the first phase there will be forty docking stations. We originally planned thirty, but residents asked for more stations near schools, so the number was increased." },
      { speaker: 'Officer', voice: 'a', text: "Each station holds between ten and twenty bikes. Most are standard bicycles, but about a quarter of the fleet will be electric bikes, which are useful for the hills on the north side of the city." },
      { speaker: 'Officer', voice: 'a', text: "To use a bike, you'll need to download the app and register with a bank card. The first thirty minutes of every journey are free. After that, the charge is one pound for each additional half hour." },
      { speaker: 'Officer', voice: 'a', text: "Many people have asked about safety. Helmets are not provided at the stations, for hygiene reasons, so we strongly recommend that you bring your own. We are also adding new cycle lanes along the river road." },
      { speaker: 'Officer', voice: 'a', text: "Finally, if a bike is damaged, please don't try to repair it yourself. Simply press the report button in the app, and our maintenance team will collect it, usually within twenty-four hours." },
    ],
    groups: [
      {
        title: 'Questions 1–3',
        instruction: { en: 'Choose the correct letter.', bn: 'সঠিক উত্তরটি বেছে নিন।' },
        questions: [
          { id: 'l2-q1', type: 'mcq', prompt: 'How many docking stations will there be in the first phase?', options: ['10', '20', '30', '40'], answer: 3, explanation: { en: 'Thirty was the original plan; it was increased to forty.', bn: 'মূল পরিকল্পনা ছিল ত্রিশটি; পরে তা বাড়িয়ে চল্লিশটি করা হয়।' } },
          { id: 'l2-q2', type: 'mcq', prompt: 'Why was the number of stations increased?', options: ['To reduce costs', 'Residents wanted stations near schools', 'The river road was closed', 'Electric bikes need more space'], answer: 1, explanation: { en: '"Residents asked for more stations near schools."', bn: '"Residents asked for more stations near schools."' } },
          { id: 'l2-q3', type: 'mcq', prompt: 'What proportion of the bikes will be electric?', options: ['About 10%', 'About 25%', 'About half', 'All of them'], answer: 1, explanation: { en: '"About a quarter of the fleet" = about 25%.', bn: '"About a quarter" = প্রায় ২৫%।' } },
        ],
      },
      {
        title: 'Questions 4–7',
        instruction: { en: 'Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.', bn: 'নোটগুলো পূর্ণ করুন। প্রতিটি উত্তরে একটি শব্দ এবং/অথবা একটি সংখ্যা লিখুন।' },
        questions: [
          { id: 'l2-q4', type: 'fill', prompt: 'Free period for each journey: ___ minutes', answers: ['30', 'thirty'], maxWords: 1, explanation: { en: '"The first thirty minutes of every journey are free."', bn: '"The first thirty minutes of every journey are free."' } },
          { id: 'l2-q5', type: 'fill', prompt: 'Users must bring their own ___', answers: ['helmet', 'helmets'], maxWords: 1, explanation: { en: 'Helmets are not provided; bring your own.', bn: 'হেলমেট দেওয়া হয় না; নিজের হেলমেট আনতে হবে।' } },
          { id: 'l2-q6', type: 'fill', prompt: 'New cycle lanes: along the ___ road', answers: ['river'], maxWords: 1, explanation: { en: '"New cycle lanes along the river road."', bn: '"New cycle lanes along the river road."' } },
          { id: 'l2-q7', type: 'fill', prompt: 'Damaged bikes are usually collected within ___ hours', answers: ['24', 'twenty-four'], maxWords: 1, explanation: { en: '"Usually within twenty-four hours."', bn: '"Usually within twenty-four hours."' } },
        ],
      },
    ],
  },
]
