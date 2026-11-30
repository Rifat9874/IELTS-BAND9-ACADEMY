import type { Lesson } from '../schema'

/** Stage 0 — Absolute Beginner. Original content © IELTS Band 9 Academy, CC BY-SA 4.0. */
export const foundationLessons: Lesson[] = [
  {
    id: 'f-alphabet-sounds',
    courseId: 'foundation',
    stage: 0,
    cefr: 'Pre-A1',
    title: { en: 'The English alphabet and its sounds', bn: 'ইংরেজি বর্ণমালা ও উচ্চারণ' },
    summary: {
      en: 'Learn the 26 letters, the difference between letter names and sounds, and the sounds Bangla speakers most often mix up.',
      bn: '২৬টি বর্ণ, বর্ণের নাম আর উচ্চারণের পার্থক্য, এবং বাংলাভাষীরা সাধারণত যে শব্দগুলো গুলিয়ে ফেলে — সেগুলো শিখুন।',
    },
    minutes: 15,
    objectives: [
      { en: 'Name the 5 vowel letters and recognise consonants', bn: '৫টি স্বরবর্ণ চিনতে ও ব্যঞ্জনবর্ণ আলাদা করতে পারা' },
      { en: 'Understand that one letter can make different sounds', bn: 'একটি বর্ণ যে বিভিন্নভাবে উচ্চারিত হতে পারে তা বোঝা' },
      { en: 'Hear the difference between v/w and short/long vowels', bn: 'v/w এবং ছোট/লম্বা স্বরধ্বনির পার্থক্য শোনা' },
    ],
    prerequisites: [],
    sections: [
      {
        heading: { en: 'Letters: vowels and consonants', bn: 'বর্ণ: স্বরবর্ণ ও ব্যঞ্জনবর্ণ' },
        body: {
          en: 'English has 26 letters. Five of them are vowel letters: A, E, I, O, U. The other 21 are consonant letters. The letter Y can work as a vowel (gym, happy) or a consonant (yes).\n\nEvery letter has a capital form (A) and a small form (a). Sentences and names start with a capital letter.',
          bn: 'ইংরেজিতে ২৬টি বর্ণ আছে। এর মধ্যে ৫টি স্বরবর্ণ: A, E, I, O, U। বাকি ২১টি ব্যঞ্জনবর্ণ। Y কখনো স্বরবর্ণের মতো (gym, happy), আবার কখনো ব্যঞ্জনবর্ণের মতো (yes) কাজ করে।\n\nপ্রতিটি বর্ণের বড় হাতের (A) ও ছোট হাতের (a) রূপ আছে। বাক্য এবং নাম সবসময় বড় হাতের অক্ষর দিয়ে শুরু হয়।',
        },
      },
      {
        heading: { en: 'Letter names are not letter sounds', bn: 'বর্ণের নাম আর উচ্চারণ এক নয়' },
        body: {
          en: 'The letter C is called "see", but in "cat" it sounds like /k/ and in "city" it sounds like /s/. English spelling is not always regular, so learn new words with their pronunciation, not only their spelling.',
          bn: 'C বর্ণের নাম "সি", কিন্তু "cat" শব্দে এর উচ্চারণ /k/ (ক), আর "city" শব্দে /s/ (স)। ইংরেজি বানান সবসময় নিয়ম মেনে চলে না, তাই নতুন শব্দ শেখার সময় শুধু বানান নয়, উচ্চারণও শিখুন।',
        },
        examples: [
          { en: 'cat /k/ — city /s/', note: 'C' },
          { en: 'go /g/ — giant /dʒ/', note: 'G' },
        ],
      },
      {
        heading: { en: 'Sounds to practise carefully', bn: 'যে উচ্চারণগুলো সাবধানে অনুশীলন করবেন' },
        body: {
          en: 'V and W are different sounds. For /v/ (very, van), touch your top teeth to your bottom lip. For /w/ (wet, window), round your lips and do not touch your teeth.\n\nShort and long vowels change meaning: ship (short /ɪ/) and sheep (long /iː/); full and fool; live and leave.',
          bn: 'V আর W আলাদা উচ্চারণ। /v/ (very, van) বলার সময় ওপরের দাঁত নিচের ঠোঁটে ছোঁয়ান। /w/ (wet, window) বলার সময় ঠোঁট গোল করুন, দাঁত ঠোঁটে লাগবে না। বাংলায় দুটোকেই অনেক সময় "ভ" বা "ওয়" বলা হয় — এটি সাধারণ ভুল।\n\nছোট আর লম্বা স্বরধ্বনিতে অর্থ বদলে যায়: ship (জাহাজ, ছোট /ɪ/) আর sheep (ভেড়া, লম্বা /iː/); full আর fool; live আর leave।',
        },
        examples: [
          { en: 'very / wary', bn: 'খুব / সতর্ক' },
          { en: 'ship / sheep', bn: 'জাহাজ / ভেড়া' },
        ],
      },
    ],
    mistakes: [
      { wrong: 'i live in dhaka.', right: 'I live in Dhaka.', note: { en: '"I" and names of places are always capitalised.', bn: '"I" এবং স্থানের নাম সবসময় বড় হাতের অক্ষরে লেখা হয়।' } },
      { wrong: 'Saying "wery" for "very"', right: 'very /v/ — teeth on lip', note: { en: 'Use teeth and lip for /v/.', bn: '/v/ বলতে দাঁত ও ঠোঁট ব্যবহার করুন।' } },
    ],
    exercises: [
      {
        id: 'f1-q1',
        type: 'mcq',
        prompt: 'Which of these is a vowel letter?',
        options: ['B', 'E', 'K', 'T'],
        answer: 1,
        explanation: { en: 'The vowel letters are A, E, I, O and U.', bn: 'স্বরবর্ণগুলো হলো A, E, I, O এবং U।' },
      },
      {
        id: 'f1-q2',
        type: 'tf',
        prompt: 'The letter C always sounds like /k/.',
        answer: false,
        explanation: { en: 'C sounds like /k/ in "cat" but /s/ in "city".', bn: '"cat"-এ C-এর উচ্চারণ /k/, কিন্তু "city"-তে /s/।' },
      },
      {
        id: 'f1-q3',
        type: 'mcq',
        prompt: 'Which word has a LONG vowel sound?',
        options: ['ship', 'sit', 'sheep', 'live'],
        answer: 2,
        explanation: { en: '"Sheep" has the long /iː/ sound. "Ship", "sit" and "live" have the short /ɪ/.', bn: '"Sheep"-এ লম্বা /iː/ ধ্বনি। "Ship", "sit" ও "live"-এ ছোট /ɪ/।' },
      },
      {
        id: 'f1-q4',
        type: 'correction',
        prompt: 'Correct the capital letters: my friend lives in sylhet.',
        answers: ['My friend lives in Sylhet.'],
        explanation: { en: 'A sentence starts with a capital letter, and place names are capitalised.', bn: 'বাক্য বড় হাতের অক্ষরে শুরু হয়, আর স্থানের নামও বড় হাতের অক্ষরে লেখা হয়।' },
      },
      {
        id: 'f1-q5',
        type: 'matching',
        prompt: 'Match each word with the sound of its first letter.',
        pairs: [
          { left: 'city', right: '/s/' },
          { left: 'cat', right: '/k/' },
          { left: 'giant', right: '/dʒ/' },
          { left: 'go', right: '/g/' },
        ],
        explanation: { en: 'C and G each have a "hard" and a "soft" sound.', bn: 'C ও G — দুটিরই একটি "শক্ত" ও একটি "নরম" উচ্চারণ আছে।' },
      },
    ],
    next: 'f-greetings',
    tags: ['pronunciation', 'alphabet', 'beginner'],
  },
  {
    id: 'f-greetings',
    courseId: 'foundation',
    stage: 0,
    cefr: 'Pre-A1',
    title: { en: 'Greetings and introducing yourself', bn: 'শুভেচ্ছা বিনিময় ও নিজের পরিচয় দেওয়া' },
    summary: {
      en: 'Say hello, give your name, say where you are from and respond politely.',
      bn: 'অভিবাদন জানানো, নাম বলা, কোথা থেকে এসেছেন তা বলা এবং ভদ্রভাবে উত্তর দেওয়া শিখুন।',
    },
    minutes: 15,
    objectives: [
      { en: 'Greet people formally and informally', bn: 'আনুষ্ঠানিক ও অনানুষ্ঠানিকভাবে অভিবাদন জানানো' },
      { en: 'Introduce yourself in three sentences', bn: 'তিনটি বাক্যে নিজের পরিচয় দেওয়া' },
      { en: 'Answer the first IELTS Speaking question confidently', bn: 'IELTS Speaking-এর প্রথম প্রশ্নের আত্মবিশ্বাসী উত্তর দেওয়া' },
    ],
    prerequisites: ['f-alphabet-sounds'],
    sections: [
      {
        heading: { en: 'Formal and informal greetings', bn: 'আনুষ্ঠানিক ও অনানুষ্ঠানিক অভিবাদন' },
        body: {
          en: 'Use "Good morning / Good afternoon / Good evening" with teachers, examiners and people you do not know. Use "Hi" or "Hello" with friends. "Good night" is only for saying goodbye at night, not for greeting.',
          bn: 'শিক্ষক, পরীক্ষক বা অপরিচিত মানুষের সঙ্গে "Good morning / Good afternoon / Good evening" বলুন। বন্ধুদের সঙ্গে "Hi" বা "Hello"। "Good night" কেবল রাতে বিদায় নেওয়ার সময় বলা হয়, দেখা হলে নয়।',
        },
        examples: [
          { en: 'Good morning. How are you?', bn: 'শুভ সকাল। আপনি কেমন আছেন?' },
          { en: "I'm fine, thank you. And you?", bn: 'আমি ভালো আছি, ধন্যবাদ। আপনি?' },
        ],
      },
      {
        heading: { en: 'Introducing yourself', bn: 'নিজের পরিচয় দেওয়া' },
        body: {
          en: 'A simple introduction has three parts: your name, where you are from, and what you do.\n\nIn the IELTS Speaking test, the examiner may ask "Can you tell me your full name?" A short, clear answer is best: "My full name is Nusrat Jahan."',
          bn: 'একটি সহজ পরিচয়ে তিনটি অংশ থাকে: আপনার নাম, আপনি কোথা থেকে এসেছেন, এবং আপনি কী করেন।\n\nIELTS Speaking পরীক্ষায় পরীক্ষক জিজ্ঞেস করতে পারেন "Can you tell me your full name?" ছোট ও স্পষ্ট উত্তরই ভালো: "My full name is Nusrat Jahan."',
        },
        examples: [
          { en: 'My name is Rahim. I am from Chattogram. I am a university student.', bn: 'আমার নাম রহিম। আমি চট্টগ্রাম থেকে এসেছি। আমি একজন বিশ্ববিদ্যালয়ের ছাত্র।' },
          { en: 'Nice to meet you. — Nice to meet you too.', bn: 'আপনার সঙ্গে পরিচিত হয়ে ভালো লাগল। — আমারও ভালো লাগল।' },
        ],
      },
    ],
    mistakes: [
      { wrong: 'Good night, sir! (when arriving)', right: 'Good evening, sir!', note: { en: '"Good night" means goodbye.', bn: '"Good night" মানে বিদায়।' } },
      { wrong: 'I am from Bangladesh country.', right: 'I am from Bangladesh.', note: { en: 'Do not add "country" after a country name.', bn: 'দেশের নামের পরে "country" যোগ করবেন না।' } },
    ],
    exercises: [
      {
        id: 'f2-q1',
        type: 'mcq',
        prompt: 'You meet your teacher at 9 a.m. What do you say?',
        options: ['Good night', 'Good morning', 'Goodbye', 'Good evening'],
        answer: 1,
        explanation: { en: '"Good morning" is used before 12 noon.', bn: 'দুপুর ১২টার আগে "Good morning" বলা হয়।' },
      },
      {
        id: 'f2-q2',
        type: 'fill',
        prompt: 'Nice to ___ you.',
        answers: ['meet'],
        explanation: { en: 'The fixed phrase is "Nice to meet you."', bn: 'নির্দিষ্ট বাক্যাংশটি হলো "Nice to meet you."' },
      },
      {
        id: 'f2-q3',
        type: 'ordering',
        prompt: 'Put the words in the correct order.',
        items: ['My', 'name', 'is', 'Karim'],
        explanation: { en: 'Subject (My name) + verb (is) + complement (Karim).', bn: 'কর্তা (My name) + ক্রিয়া (is) + পরিপূরক (Karim)।' },
      },
      {
        id: 'f2-q4',
        type: 'correction',
        prompt: 'Correct the sentence: I am from Bangladesh country.',
        answers: ['I am from Bangladesh.', "I'm from Bangladesh."],
        explanation: { en: 'Country names stand alone: "from Bangladesh".', bn: 'দেশের নাম একাই বসে: "from Bangladesh"।' },
      },
      {
        id: 'f2-q5',
        type: 'mcq',
        prompt: 'Someone says "How are you?" Which reply is natural?',
        options: ['I am 20.', "I'm fine, thanks. And you?", 'Yes, I am.', 'My name is Ali.'],
        answer: 1,
        explanation: { en: '"How are you?" asks about your well-being.', bn: '"How are you?" দিয়ে আপনি কেমন আছেন তা জানতে চাওয়া হয়।' },
      },
    ],
    next: 'f-pronouns-be',
    tags: ['speaking', 'beginner', 'introductions'],
  },
  {
    id: 'f-pronouns-be',
    courseId: 'foundation',
    stage: 0,
    cefr: 'A1',
    title: { en: 'Pronouns and the verb "to be"', bn: 'সর্বনাম ও "to be" ক্রিয়া' },
    summary: {
      en: 'Use I, you, he, she, it, we and they with am, is and are — the most common verb in English.',
      bn: 'I, you, he, she, it, we, they-এর সঙ্গে am, is, are ব্যবহার — ইংরেজির সবচেয়ে বেশি ব্যবহৃত ক্রিয়া।',
    },
    minutes: 20,
    objectives: [
      { en: 'Match each subject pronoun with am / is / are', bn: 'প্রতিটি সর্বনামের সঙ্গে সঠিক am / is / are মেলানো' },
      { en: 'Make negative sentences and contractions', bn: 'না-বোধক বাক্য ও সংক্ষিপ্ত রূপ তৈরি করা' },
    ],
    prerequisites: ['f-greetings'],
    sections: [
      {
        heading: { en: 'Subject pronouns with am, is, are', bn: 'কর্তা-সর্বনামের সঙ্গে am, is, are' },
        body: {
          en: 'I → am. He, she, it → is. You, we, they → are.\n\nBangla often has no verb in sentences like "আমি ছাত্র", but English always needs one: "I am a student."',
          bn: 'I → am। He, she, it → is। You, we, they → are।\n\nবাংলায় "আমি ছাত্র" বাক্যে আলাদা কোনো ক্রিয়া নেই, কিন্তু ইংরেজিতে ক্রিয়া লাগবেই: "I am a student."',
        },
        examples: [
          { en: 'I am a student.', bn: 'আমি একজন ছাত্র।' },
          { en: 'She is a doctor.', bn: 'তিনি একজন ডাক্তার।' },
          { en: 'They are at home.', bn: 'তারা বাড়িতে আছে।' },
        ],
      },
      {
        heading: { en: 'Negatives and short forms', bn: 'না-বোধক রূপ ও সংক্ষিপ্ত রূপ' },
        body: {
          en: 'Add "not" after the verb: I am not, he is not, they are not.\n\nIn speech we use contractions: I\'m, he\'s, they\'re, isn\'t, aren\'t. In IELTS Academic Writing, use full forms (do not, is not).',
          bn: 'ক্রিয়ার পরে "not" বসান: I am not, he is not, they are not।\n\nকথায় আমরা সংক্ষিপ্ত রূপ ব্যবহার করি: I\'m, he\'s, they\'re, isn\'t, aren\'t। কিন্তু IELTS Academic Writing-এ পূর্ণ রূপ লিখুন (do not, is not)।',
        },
      },
    ],
    mistakes: [
      { wrong: 'She a teacher.', right: 'She is a teacher.', note: { en: 'English sentences need a verb.', bn: 'ইংরেজি বাক্যে ক্রিয়া আবশ্যক।' } },
      { wrong: 'They is happy.', right: 'They are happy.', note: { en: '"They" always takes "are".', bn: '"They"-এর সঙ্গে সবসময় "are"।' } },
    ],
    exercises: [
      { id: 'f3-q1', type: 'fill', prompt: 'I ___ from Khulna.', answers: ['am'], explanation: { en: '"I" takes "am".', bn: '"I"-এর সঙ্গে "am"।' } },
      { id: 'f3-q2', type: 'fill', prompt: 'My brothers ___ engineers.', answers: ['are'], explanation: { en: '"My brothers" = they → are.', bn: '"My brothers" = they → are।' } },
      { id: 'f3-q3', type: 'mcq', prompt: 'Choose the correct sentence.', options: ['He are tired.', 'He is tired.', 'He am tired.', 'He tired.'], answer: 1, explanation: { en: 'He / she / it take "is".', bn: 'He / she / it-এর সঙ্গে "is"।' } },
      { id: 'f3-q4', type: 'correction', prompt: 'Correct the sentence: My mother a nurse.', answers: ['My mother is a nurse.'], explanation: { en: 'Add the verb "is".', bn: '"is" ক্রিয়াটি যোগ করুন।' } },
      { id: 'f3-q5', type: 'mcq', prompt: 'What is the short form of "they are not"?', options: ["they'ren't", "they aren't", "they isn't", "they not"], answer: 1, explanation: { en: '"are not" → "aren\'t".', bn: '"are not" → "aren\'t"।' } },
      { id: 'f3-q6', type: 'tf', prompt: 'In IELTS Academic Writing, it is better to write "is not" than "isn\'t".', answer: true, explanation: { en: 'Academic writing prefers full forms.', bn: 'একাডেমিক লেখায় পূর্ণ রূপ ব্যবহার করা ভালো।' } },
    ],
    next: 'f-articles',
    tags: ['grammar', 'beginner', 'verbs', 'pronouns'],
  },
  {
    id: 'f-articles',
    courseId: 'foundation',
    stage: 0,
    cefr: 'A1',
    title: { en: 'Articles: a, an and the', bn: 'আর্টিকেল: a, an ও the' },
    summary: {
      en: 'Choose a or an by sound, and use the for something specific.',
      bn: 'উচ্চারণ দেখে a বা an বেছে নিন, আর নির্দিষ্ট কিছু বোঝাতে the ব্যবহার করুন।',
    },
    minutes: 20,
    objectives: [
      { en: 'Choose a / an by the first sound of the next word', bn: 'পরের শব্দের প্রথম ধ্বনি দেখে a / an বেছে নেওয়া' },
      { en: 'Use "the" for specific or already-known things', bn: 'নির্দিষ্ট বা আগে উল্লেখ করা জিনিসে "the" ব্যবহার করা' },
    ],
    prerequisites: ['f-pronouns-be'],
    sections: [
      {
        heading: { en: 'A or an? Listen to the sound', bn: 'A নাকি an? ধ্বনি শুনুন' },
        body: {
          en: 'Use "an" before a vowel SOUND and "a" before a consonant SOUND. It is about sound, not spelling: an hour (h is silent), a university (sounds like "you").',
          bn: 'স্বরধ্বনির আগে "an" আর ব্যঞ্জনধ্বনির আগে "a" বসে। এটি বানান নয়, উচ্চারণের ব্যাপার: an hour (h উচ্চারিত হয় না), a university ("ইউ" ধ্বনি দিয়ে শুরু)।',
        },
        examples: [{ en: 'a book, an apple, an hour, a university, an MBA' }],
      },
      {
        heading: { en: 'When to use "the"', bn: 'কখন "the" ব্যবহার করবেন' },
        body: {
          en: 'Use "the" when the listener knows which one you mean: because you mentioned it before, because there is only one (the sun, the internet), or because the phrase makes it specific (the book on the table).\n\nUse a / an the first time you mention a singular countable noun.',
          bn: 'শ্রোতা যখন জানে আপনি কোনটির কথা বলছেন, তখন "the" বসে: আগে উল্লেখ করা হয়েছে বলে, পৃথিবীতে একটাই আছে বলে (the sun, the internet), অথবা বাক্যাংশটি নির্দিষ্ট করে দিয়েছে বলে (the book on the table)।\n\nএকবচন গণনাযোগ্য বিশেষ্য প্রথমবার উল্লেখ করলে a / an বসান।',
        },
        examples: [{ en: 'I bought a phone. The phone is very fast.', bn: 'আমি একটি ফোন কিনেছি। ফোনটি খুব দ্রুত।' }],
      },
    ],
    mistakes: [
      { wrong: 'She is engineer.', right: 'She is an engineer.', note: { en: 'Jobs need a / an.', bn: 'পেশার আগে a / an লাগে।' } },
      { wrong: 'an university', right: 'a university', note: { en: '"University" starts with a /j/ sound.', bn: '"University" /j/ ("ইউ") ধ্বনি দিয়ে শুরু।' } },
    ],
    exercises: [
      { id: 'f4-q1', type: 'mcq', prompt: 'I waited for ___ hour.', options: ['a', 'an', 'the', '(no article)'], answer: 1, explanation: { en: 'The "h" in hour is silent, so it starts with a vowel sound.', bn: 'hour-এর "h" উচ্চারিত হয় না, তাই এটি স্বরধ্বনি দিয়ে শুরু।' } },
      { id: 'f4-q2', type: 'mcq', prompt: 'She studies at ___ university in Rajshahi.', options: ['a', 'an', 'the', '(no article)'], answer: 0, explanation: { en: '"University" begins with the consonant sound /j/.', bn: '"University" ব্যঞ্জনধ্বনি /j/ দিয়ে শুরু।' } },
      { id: 'f4-q3', type: 'fill', prompt: 'I saw a cat. ___ cat was black.', answers: ['The'], explanation: { en: 'The cat was mentioned before, so it is specific.', bn: 'বিড়ালটির কথা আগে বলা হয়েছে, তাই এটি নির্দিষ্ট।' } },
      { id: 'f4-q4', type: 'correction', prompt: 'Correct the sentence: My father is doctor.', answers: ['My father is a doctor.'], explanation: { en: 'Use "a" before a singular job noun.', bn: 'একবচন পেশাবাচক শব্দের আগে "a" বসান।' } },
      { id: 'f4-q5', type: 'tf', prompt: 'We say "the sun" because there is only one sun.', answer: true, explanation: { en: 'Unique things take "the".', bn: 'একমাত্র জিনিসের আগে "the" বসে।' } },
    ],
    next: 'f-word-order',
    tags: ['grammar', 'articles', 'beginner'],
  },
  {
    id: 'f-word-order',
    courseId: 'foundation',
    stage: 0,
    cefr: 'A1',
    title: { en: 'Word order: building simple sentences', bn: 'শব্দক্রম: সহজ বাক্য তৈরি' },
    summary: {
      en: 'English uses Subject + Verb + Object. Bangla puts the verb at the end — this lesson helps you switch.',
      bn: 'ইংরেজিতে কর্তা + ক্রিয়া + কর্ম। বাংলায় ক্রিয়া বাক্যের শেষে বসে — এই পাঠ আপনাকে পার্থক্যটি আয়ত্ত করতে সাহায্য করবে।',
    },
    minutes: 20,
    objectives: [
      { en: 'Build sentences in S + V + O order', bn: 'কর্তা + ক্রিয়া + কর্ম ক্রমে বাক্য গঠন' },
      { en: 'Place adjectives before nouns and time phrases at the end', bn: 'বিশেষণ বিশেষ্যের আগে এবং সময়বাচক শব্দ শেষে বসানো' },
    ],
    prerequisites: ['f-articles'],
    sections: [
      {
        heading: { en: 'Subject + Verb + Object', bn: 'কর্তা + ক্রিয়া + কর্ম' },
        body: {
          en: 'Bangla: আমি ভাত খাই (I rice eat). English: I eat rice. The verb comes straight after the subject.',
          bn: 'বাংলা: আমি ভাত খাই (কর্তা + কর্ম + ক্রিয়া)। ইংরেজি: I eat rice (কর্তা + ক্রিয়া + কর্ম)। ইংরেজিতে ক্রিয়া কর্তার ঠিক পরেই বসে।',
        },
        examples: [
          { en: 'Rina reads books.', bn: 'রিনা বই পড়ে।' },
          { en: 'We play cricket on Fridays.', bn: 'আমরা শুক্রবারে ক্রিকেট খেলি।' },
        ],
      },
      {
        heading: { en: 'Adjectives, place and time', bn: 'বিশেষণ, স্থান ও সময়' },
        body: {
          en: 'Adjectives go before the noun: a big house, a red bag. Place usually comes before time at the end of a sentence: I study in the library every evening.',
          bn: 'বিশেষণ বিশেষ্যের আগে বসে: a big house, a red bag। বাক্যের শেষে সাধারণত আগে স্থান, তারপর সময়: I study in the library every evening।',
        },
      },
    ],
    mistakes: [
      { wrong: 'I rice eat.', right: 'I eat rice.', note: { en: 'Verb after the subject.', bn: 'ক্রিয়া কর্তার পরে।' } },
      { wrong: 'a house big', right: 'a big house', note: { en: 'Adjective before the noun.', bn: 'বিশেষণ বিশেষ্যের আগে।' } },
    ],
    exercises: [
      { id: 'f5-q1', type: 'ordering', prompt: 'Put the words in order.', items: ['I', 'drink', 'tea', 'every', 'morning'], explanation: { en: 'S (I) + V (drink) + O (tea) + time (every morning).', bn: 'কর্তা (I) + ক্রিয়া (drink) + কর্ম (tea) + সময় (every morning)।' } },
      { id: 'f5-q2', type: 'mcq', prompt: 'Choose the correct sentence.', options: ['She a new phone has.', 'She has a new phone.', 'She has a phone new.', 'Has she a new phone.'], answer: 1, explanation: { en: 'S + V + O, with the adjective "new" before "phone".', bn: 'কর্তা + ক্রিয়া + কর্ম; বিশেষণ "new" বসেছে "phone"-এর আগে।' } },
      { id: 'f5-q3', type: 'correction', prompt: 'Correct the word order: They football play.', answers: ['They play football.'], explanation: { en: 'The verb "play" comes after the subject.', bn: '"play" ক্রিয়াটি কর্তার পরে বসে।' } },
      { id: 'f5-q4', type: 'ordering', prompt: 'Put the words in order.', items: ['My', 'sister', 'works', 'in', 'a', 'bank'], explanation: { en: 'Subject (My sister) + verb (works) + place (in a bank).', bn: 'কর্তা (My sister) + ক্রিয়া (works) + স্থান (in a bank)।' } },
      { id: 'f5-q5', type: 'tf', prompt: 'In English, the verb usually comes at the end of the sentence.', answer: false, explanation: { en: 'That is Bangla word order. English puts the verb after the subject.', bn: 'এটি বাংলার শব্দক্রম। ইংরেজিতে ক্রিয়া কর্তার পরে বসে।' } },
    ],
    next: 'f-present-simple',
    tags: ['grammar', 'sentence', 'beginner'],
  },
  {
    id: 'f-present-simple',
    courseId: 'foundation',
    stage: 0,
    cefr: 'A1',
    title: { en: 'The present simple tense', bn: 'সাধারণ বর্তমান কাল (Present Simple)' },
    summary: {
      en: 'Talk about habits, routines and facts. Remember the -s with he, she and it.',
      bn: 'অভ্যাস, দৈনন্দিন কাজ ও চিরসত্য বলতে শিখুন। he, she, it-এর সঙ্গে ক্রিয়ায় -s যোগ করতে ভুলবেন না।',
    },
    minutes: 25,
    objectives: [
      { en: 'Add -s / -es for he, she and it', bn: 'he, she, it-এর সঙ্গে -s / -es যোগ করা' },
      { en: 'Make questions and negatives with do / does', bn: 'do / does দিয়ে প্রশ্ন ও না-বোধক বাক্য তৈরি' },
    ],
    prerequisites: ['f-word-order'],
    sections: [
      {
        heading: { en: 'Form and use', bn: 'গঠন ও ব্যবহার' },
        body: {
          en: 'Use the present simple for habits (I walk to school), routines (She gets up at 6) and facts (Water boils at 100°C).\n\nWith he, she and it, add -s: he works, she lives. Add -es after -sh, -ch, -s, -x, -o: watches, goes. Consonant + y → -ies: study → studies.',
          bn: 'অভ্যাস (I walk to school), রুটিন (She gets up at 6) এবং চিরসত্য (Water boils at 100°C) বোঝাতে present simple ব্যবহার করুন।\n\nhe, she, it-এর সঙ্গে ক্রিয়ায় -s যোগ হয়: he works, she lives। -sh, -ch, -s, -x, -o দিয়ে শেষ হলে -es: watches, goes। ব্যঞ্জনবর্ণ + y হলে -ies: study → studies।',
        },
      },
      {
        heading: { en: 'Questions and negatives', bn: 'প্রশ্ন ও না-বোধক বাক্য' },
        body: {
          en: 'Use do / does + base verb. After "does", the main verb has NO -s.\n\nDo you like tea? Does he work here? I do not (don\'t) smoke. She does not (doesn\'t) eat meat.',
          bn: 'do / does + মূল ক্রিয়া ব্যবহার করুন। "does"-এর পরে মূল ক্রিয়ায় আর -s হবে না।\n\nDo you like tea? Does he work here? I do not (don\'t) smoke। She does not (doesn\'t) eat meat।',
        },
        examples: [{ en: 'Does she speak English? Yes, she does.', bn: 'সে কি ইংরেজি বলে? হ্যাঁ, বলে।' }],
      },
    ],
    mistakes: [
      { wrong: 'He go to work by bus.', right: 'He goes to work by bus.', note: { en: 'He/she/it + verb-s.', bn: 'He/she/it + ক্রিয়া-s।' } },
      { wrong: 'Does she works here?', right: 'Does she work here?', note: { en: 'No -s after "does".', bn: '"does"-এর পরে -s নয়।' } },
    ],
    exercises: [
      { id: 'f6-q1', type: 'fill', prompt: 'My father ___ (read) the newspaper every morning.', answers: ['reads'], explanation: { en: '"My father" = he → reads.', bn: '"My father" = he → reads।' } },
      { id: 'f6-q2', type: 'fill', prompt: 'She ___ (study) English at night.', answers: ['studies'], explanation: { en: 'Consonant + y → -ies.', bn: 'ব্যঞ্জনবর্ণ + y → -ies।' } },
      { id: 'f6-q3', type: 'mcq', prompt: '___ your brother live in Dhaka?', options: ['Do', 'Does', 'Is', 'Are'], answer: 1, explanation: { en: '"Your brother" = he → Does.', bn: '"Your brother" = he → Does।' } },
      { id: 'f6-q4', type: 'correction', prompt: 'Correct the sentence: She don\'t like coffee.', answers: ["She doesn't like coffee.", 'She does not like coffee.'], explanation: { en: 'He/she/it take "doesn\'t".', bn: 'He/she/it-এর সঙ্গে "doesn\'t"।' } },
      { id: 'f6-q5', type: 'mcq', prompt: 'Which sentence states a fact?', options: ['I am eating now.', 'The sun rises in the east.', 'I ate rice yesterday.', 'I will go tomorrow.'], answer: 1, explanation: { en: 'Facts use the present simple.', bn: 'চিরসত্য present simple-এ বলা হয়।' } },
      { id: 'f6-q6', type: 'correction', prompt: 'Correct the sentence: Does he plays cricket?', answers: ['Does he play cricket?'], explanation: { en: 'After "does", use the base verb.', bn: '"does"-এর পরে মূল ক্রিয়া বসে।' } },
    ],
    next: 'f-time-numbers',
    tags: ['grammar', 'tenses', 'beginner'],
  },
  {
    id: 'f-time-numbers',
    courseId: 'foundation',
    stage: 0,
    cefr: 'A1',
    title: { en: 'Numbers, days, dates and time', bn: 'সংখ্যা, দিন, তারিখ ও সময়' },
    summary: {
      en: 'Say numbers, days and dates correctly — essential for IELTS Listening form completion.',
      bn: 'সংখ্যা, দিন ও তারিখ সঠিকভাবে বলা — IELTS Listening-এর ফর্ম পূরণে অত্যন্ত জরুরি।',
    },
    minutes: 20,
    objectives: [
      { en: 'Tell the difference between -teen and -ty numbers', bn: '-teen আর -ty সংখ্যার পার্থক্য বোঝা' },
      { en: 'Say and write dates and times', bn: 'তারিখ ও সময় বলা ও লেখা' },
    ],
    prerequisites: ['f-present-simple'],
    sections: [
      {
        heading: { en: 'Thirteen or thirty?', bn: 'থার্টিন নাকি থার্টি?' },
        body: {
          en: 'In -teen numbers the stress is at the end: thir-TEEN, fif-TEEN. In -ty numbers the stress is at the start: THIR-ty, FIF-ty. IELTS Listening often tests this difference.',
          bn: '-teen সংখ্যায় জোর পড়ে শেষে: thir-TEEN, fif-TEEN। -ty সংখ্যায় জোর পড়ে শুরুতে: THIR-ty, FIF-ty। IELTS Listening-এ প্রায়ই এই পার্থক্য পরীক্ষা করা হয়।',
        },
      },
      {
        heading: { en: 'Days, dates and time', bn: 'দিন, তারিখ ও সময়' },
        body: {
          en: 'Days and months start with capital letters: Monday, March. Say dates with ordinal numbers: the fifth of March / March the fifth. Write "5 March" or "March 5".\n\nTime: 7:30 = seven thirty / half past seven. 7:15 = quarter past seven. 7:45 = quarter to eight. Prepositions: at 7:30, on Monday, in March, in 2026.',
          bn: 'দিন ও মাসের নাম বড় হাতের অক্ষরে শুরু হয়: Monday, March। তারিখ বলতে ক্রমবাচক সংখ্যা ব্যবহার করুন: the fifth of March / March the fifth। লেখার সময় "5 March" বা "March 5"।\n\nসময়: 7:30 = seven thirty / half past seven। 7:15 = quarter past seven। 7:45 = quarter to eight। Preposition: at 7:30, on Monday, in March, in 2026।',
        },
        examples: [{ en: 'The class starts at 9 a.m. on Sunday, 12 April.', bn: 'ক্লাস শুরু হবে রবিবার, ১২ এপ্রিল সকাল ৯টায়।' }],
      },
    ],
    mistakes: [
      { wrong: 'in Monday', right: 'on Monday', note: { en: 'Use "on" with days.', bn: 'দিনের আগে "on"।' } },
      { wrong: 'at March', right: 'in March', note: { en: 'Use "in" with months and years.', bn: 'মাস ও বছরের আগে "in"।' } },
    ],
    exercises: [
      { id: 'f7-q1', type: 'mcq', prompt: 'Which word has the stress on the LAST part?', options: ['forty', 'fourteen', 'fifty', 'sixty'], answer: 1, explanation: { en: '-teen numbers are stressed at the end: four-TEEN.', bn: '-teen সংখ্যায় শেষে জোর: four-TEEN।' } },
      { id: 'f7-q2', type: 'fill', prompt: 'The meeting is ___ Tuesday.', answers: ['on'], explanation: { en: '"On" + day.', bn: '"On" + দিন।' } },
      { id: 'f7-q3', type: 'fill', prompt: 'I was born ___ 2004.', answers: ['in'], explanation: { en: '"In" + year.', bn: '"In" + বছর।' } },
      { id: 'f7-q4', type: 'mcq', prompt: 'What time is "quarter to eight"?', options: ['8:15', '7:45', '8:45', '7:15'], answer: 1, explanation: { en: '15 minutes before 8 o\'clock = 7:45.', bn: '৮টা বাজার ১৫ মিনিট আগে = ৭:৪৫।' } },
      { id: 'f7-q5', type: 'matching', prompt: 'Match the time with how we say it.', pairs: [{ left: '6:30', right: 'half past six' }, { left: '6:15', right: 'quarter past six' }, { left: '5:45', right: 'quarter to six' }], explanation: { en: '"Past" = after the hour, "to" = before the next hour.', bn: '"Past" = ঘণ্টার পরে, "to" = পরের ঘণ্টার আগে।' } },
    ],
    next: 'f-questions',
    tags: ['vocabulary', 'listening', 'numbers', 'beginner'],
  },
  {
    id: 'f-questions',
    courseId: 'foundation',
    stage: 0,
    cefr: 'A1',
    title: { en: 'Asking and answering questions', bn: 'প্রশ্ন করা ও উত্তর দেওয়া' },
    summary: {
      en: 'Form yes/no questions and wh- questions, and give full answers like you will in IELTS Speaking.',
      bn: 'হ্যাঁ/না প্রশ্ন ও wh- প্রশ্ন তৈরি করুন, এবং IELTS Speaking-এর মতো পূর্ণ উত্তর দিন।',
    },
    minutes: 20,
    objectives: [
      { en: 'Use question words: what, where, when, who, why, how', bn: 'প্রশ্নবোধক শব্দ ব্যবহার: what, where, when, who, why, how' },
      { en: 'Extend short answers with a reason', bn: 'ছোট উত্তরের সঙ্গে কারণ যোগ করা' },
    ],
    prerequisites: ['f-time-numbers'],
    sections: [
      {
        heading: { en: 'Question word order', bn: 'প্রশ্নবাক্যের শব্দক্রম' },
        body: {
          en: 'With "be": move the verb before the subject. You are tired → Are you tired?\n\nWith other verbs: question word + do/does + subject + verb. Where do you live? What does she study?',
          bn: '"be" ক্রিয়ার ক্ষেত্রে: ক্রিয়াটি কর্তার আগে নিয়ে যান। You are tired → Are you tired?\n\nঅন্য ক্রিয়ার ক্ষেত্রে: প্রশ্নবোধক শব্দ + do/does + কর্তা + ক্রিয়া। Where do you live? What does she study?',
        },
        examples: [
          { en: 'What = thing, Where = place, When = time, Who = person, Why = reason, How = way', bn: 'What = কী, Where = কোথায়, When = কখন, Who = কে, Why = কেন, How = কীভাবে' },
        ],
      },
      {
        heading: { en: 'Answer, then extend', bn: 'উত্তর দিন, তারপর বাড়িয়ে বলুন' },
        body: {
          en: 'In IELTS Speaking Part 1, a one-word answer is too short. Answer the question, then add a reason or example.\n\n"Do you like reading?" — "Yes, I do. I usually read novels before bed because they help me relax."',
          bn: 'IELTS Speaking Part 1-এ এক শব্দের উত্তর যথেষ্ট নয়। প্রশ্নের উত্তর দিন, তারপর একটি কারণ বা উদাহরণ যোগ করুন।\n\n"Do you like reading?" — "Yes, I do. I usually read novels before bed because they help me relax."',
        },
      },
    ],
    mistakes: [
      { wrong: 'Where you live?', right: 'Where do you live?', note: { en: 'Add "do" in present simple questions.', bn: 'present simple প্রশ্নে "do" যোগ করুন।' } },
      { wrong: 'What she is doing?', right: 'What is she doing?', note: { en: 'Put the verb before the subject.', bn: 'ক্রিয়া কর্তার আগে বসান।' } },
    ],
    exercises: [
      { id: 'f8-q1', type: 'mcq', prompt: '___ do you go to university? — By bus.', options: ['Where', 'How', 'When', 'Who'], answer: 1, explanation: { en: '"How" asks about the way or method.', bn: '"How" দিয়ে উপায় বা পদ্ধতি জানতে চাওয়া হয়।' } },
      { id: 'f8-q2', type: 'ordering', prompt: 'Make a question.', items: ['Where', 'do', 'you', 'work'], explanation: { en: 'Question word + do + subject + verb.', bn: 'প্রশ্নবোধক শব্দ + do + কর্তা + ক্রিয়া।' } },
      { id: 'f8-q3', type: 'correction', prompt: 'Correct the question: What you study?', answers: ['What do you study?'], explanation: { en: 'Add the helping verb "do".', bn: 'সাহায্যকারী ক্রিয়া "do" যোগ করুন।' } },
      { id: 'f8-q4', type: 'mcq', prompt: 'Which is the best IELTS Speaking Part 1 answer to "Do you like your hometown?"', options: ['Yes.', 'Yes, I do.', "Yes, I do. It's quiet and green, and my whole family lives there.", 'Hometown is good.'], answer: 2, explanation: { en: 'The best answer responds directly and adds reasons.', bn: 'সেরা উত্তর সরাসরি জবাব দেয় এবং কারণ যোগ করে।' } },
      { id: 'f8-q5', type: 'fill', prompt: '___ is your English teacher? — Mr Hasan.', answers: ['Who'], explanation: { en: '"Who" asks about a person.', bn: '"Who" দিয়ে ব্যক্তি সম্পর্কে জানতে চাওয়া হয়।' } },
    ],
    next: 'g-past-simple',
    tags: ['speaking', 'grammar', 'questions', 'beginner'],
  },
]
