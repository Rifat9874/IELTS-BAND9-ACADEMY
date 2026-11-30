import type { ReadingPassage } from './schema'

/** Original Academic-style reading passages written for this platform. Not taken from any IELTS test. */
export const readingPassages: ReadingPassage[] = [
  {
    id: 'r-floating-gardens',
    title: 'The Floating Gardens of the Delta',
    level: 'upper-intermediate',
    minutes: 20,
    summary: {
      en: 'How farmers in flood-prone wetlands grow vegetables on rafts of water plants — and what researchers think of the method.',
      bn: 'বন্যাপ্রবণ জলাভূমির কৃষকেরা কীভাবে জলজ উদ্ভিদের ভেলায় সবজি চাষ করেন — এবং গবেষকেরা এই পদ্ধতিকে কীভাবে দেখেন।',
    },
    paragraphs: [
      'In the low-lying wetlands of southern Bangladesh, land can disappear under water for up to half the year. For generations, farmers in parts of this region have responded not by abandoning agriculture during the wet season, but by taking it onto the water itself. Their solution is the floating garden: a thick raft made from water hyacinth and other aquatic plants, on which vegetables and seedlings are grown.',
      'Building a floating bed is labour-intensive but requires few purchased materials. Farmers gather water hyacinth, an invasive plant that often blocks waterways, and pile it into layers that can be more than a metre thick and many metres long. As the lower layers begin to decompose, they release nutrients. Small balls of soil and decomposed plant matter, in which seeds are placed, are then set on the surface. Because the raft rises and falls with the water, crops are protected from flooding.',
      'The range of crops is wider than many visitors expect. Okra, gourds, spinach and turmeric are commonly grown, and the beds are also used as nurseries for seedlings that are later transplanted to fields when the water recedes. At the end of the season, the remains of the rafts can be broken up and spread on the land as compost, improving soil for the dry-season crop.',
      'Agricultural researchers have become increasingly interested in the technique because it combines several benefits. It turns a problem plant into a resource, it reduces the need for chemical fertiliser, and it allows food production to continue during months that would otherwise bring no harvest. Some development organisations have helped to introduce floating gardens in neighbouring districts where they were previously unknown.',
      'However, the method is not without limitations. Collecting and stacking plant material is physically demanding, and in some areas water hyacinth has become harder to find as more households use it. Floating beds can also attract rats and insects, and very strong currents or storms can damage them. Researchers caution that the yields reported by small studies vary considerably, and that more systematic data are needed before firm conclusions can be drawn about income benefits.',
      'In 2015, the floating gardens of Bangladesh were designated by the Food and Agriculture Organization of the United Nations as a Globally Important Agricultural Heritage System. Supporters hope that this recognition will encourage further study and help to preserve the knowledge of the farmers who developed the technique.',
    ],
    groups: [
      {
        title: 'Questions 1–5',
        instruction: {
          en: 'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.',
          bn: 'নিচের বিবৃতিগুলো কি অনুচ্ছেদের তথ্যের সঙ্গে মেলে? TRUE, FALSE বা NOT GIVEN বেছে নিন।',
        },
        questions: [
          { id: 'r1-q1', type: 'tfng', prompt: 'In parts of southern Bangladesh, some land is under water for as much as six months a year.', answer: 'TRUE', explanation: { en: 'Paragraph A: land "can disappear under water for up to half the year" — half a year is six months.', bn: 'অনুচ্ছেদ A: "up to half the year" — অর্ধেক বছর মানে ছয় মাস।' } },
          { id: 'r1-q2', type: 'tfng', prompt: 'Floating beds are expensive to build because farmers must buy most of the materials.', answer: 'FALSE', explanation: { en: 'Paragraph B says building a bed "requires few purchased materials" — the opposite.', bn: 'অনুচ্ছেদ B-তে বলা আছে "requires few purchased materials" — এটি বিপরীত।' } },
          { id: 'r1-q3', type: 'tfng', prompt: 'Water hyacinth was originally introduced to the region by farmers.', answer: 'NOT GIVEN', explanation: { en: 'Paragraph B calls water hyacinth invasive but never says how it arrived.', bn: 'অনুচ্ছেদ B-তে কচুরিপানাকে আগ্রাসী বলা হয়েছে, কিন্তু এটি কীভাবে এসেছে তা বলা নেই।' } },
          { id: 'r1-q4', type: 'tfng', prompt: 'The floating beds are also used to raise young plants for later planting in fields.', answer: 'TRUE', explanation: { en: 'Paragraph C: the beds are used "as nurseries for seedlings that are later transplanted to fields".', bn: 'অনুচ্ছেদ C: বেডগুলো চারা তৈরির নার্সারি হিসেবে ব্যবহৃত হয় যা পরে মাঠে রোপণ করা হয়।' } },
          { id: 'r1-q5', type: 'tfng', prompt: 'Researchers agree that floating gardens reliably increase farmers\' income.', answer: 'FALSE', explanation: { en: 'Paragraph E: researchers caution that more data are needed "before firm conclusions can be drawn about income benefits" — they do not agree it is reliable.', bn: 'অনুচ্ছেদ E: আয়ের সুবিধা নিয়ে দৃঢ় সিদ্ধান্তের আগে আরও তথ্য প্রয়োজন বলে গবেষকেরা সতর্ক করেছেন — অর্থাৎ তাঁরা একমত নন।' } },
        ],
      },
      {
        title: 'Questions 6–9',
        instruction: {
          en: 'Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
          bn: 'সারাংশটি পূর্ণ করুন। প্রতিটি উত্তরের জন্য অনুচ্ছেদ থেকে দুইটির বেশি শব্দ নেবেন না।',
        },
        questions: [
          { id: 'r1-q6', type: 'fill', prompt: 'As the lower layers of the raft ___, they provide nutrients for the crops.', answers: ['decompose'], maxWords: 2, explanation: { en: 'Paragraph B: "As the lower layers begin to decompose, they release nutrients."', bn: 'অনুচ্ছেদ B: নিচের স্তরগুলো পচতে শুরু করলে পুষ্টি উপাদান ছাড়ে।' } },
          { id: 'r1-q7', type: 'fill', prompt: 'The raft moves up and down with the water, so the crops are safe from ___.', answers: ['flooding', 'floods'], maxWords: 2, explanation: { en: 'Paragraph B: "crops are protected from flooding".', bn: 'অনুচ্ছেদ B: "crops are protected from flooding"।' } },
          { id: 'r1-q8', type: 'fill', prompt: 'After the season, old rafts can be used as ___ on the land.', answers: ['compost'], maxWords: 2, explanation: { en: 'Paragraph C: remains "can be broken up and spread on the land as compost".', bn: 'অনুচ্ছেদ C: অবশিষ্টাংশ ভেঙে জমিতে কম্পোস্ট হিসেবে ছড়ানো যায়।' } },
          { id: 'r1-q9', type: 'fill', prompt: 'The method reduces the need for chemical ___.', answers: ['fertiliser', 'fertilizer'], maxWords: 2, explanation: { en: 'Paragraph D: "it reduces the need for chemical fertiliser".', bn: 'অনুচ্ছেদ D: রাসায়নিক সারের প্রয়োজন কমায়।' } },
        ],
      },
      {
        title: 'Questions 10–12',
        instruction: { en: 'Choose the correct letter.', bn: 'সঠিক উত্তরটি বেছে নিন।' },
        questions: [
          { id: 'r1-q10', type: 'mcq', prompt: 'Which problem with floating gardens is mentioned in paragraph E?', options: ['They cannot grow root vegetables.', 'The main material is becoming scarcer in some places.', 'Governments have banned the collection of water hyacinth.', 'The crops taste different from field crops.'], answer: 1, explanation: { en: 'Paragraph E: "water hyacinth has become harder to find as more households use it". Turmeric (a root crop) is grown, so A is wrong; C and D are not mentioned.', bn: 'অনুচ্ছেদ E: আরও পরিবার ব্যবহার করায় কচুরিপানা খুঁজে পাওয়া কঠিন হয়েছে। হলুদ (মূলজাতীয় ফসল) চাষ হয়, তাই A ভুল; C ও D উল্লেখ নেই।' } },
          { id: 'r1-q11', type: 'mcq', prompt: 'What happened in 2015?', options: ['Floating gardens were introduced to Bangladesh.', 'A large study measured farmers\' yields.', 'The technique received international recognition.', 'Development organisations stopped supporting the method.'], answer: 2, explanation: { en: 'Paragraph F: the FAO designated the gardens a Globally Important Agricultural Heritage System.', bn: 'অনুচ্ছেদ F: FAO এগুলোকে বিশ্বব্যাপী গুরুত্বপূর্ণ কৃষি ঐতিহ্য ব্যবস্থা হিসেবে স্বীকৃতি দেয়।' } },
          { id: 'r1-q12', type: 'mcq', prompt: 'What is the writer\'s main purpose?', options: ['To persuade farmers to stop using floating gardens', 'To describe a farming method and assess it in a balanced way', 'To compare floating gardens in several countries', 'To explain how water hyacinth can be removed from rivers'], answer: 1, explanation: { en: 'The passage describes the method (A–C), its benefits (D) and limitations (E) — a balanced description.', bn: 'অনুচ্ছেদটি পদ্ধতি (A–C), সুবিধা (D) ও সীমাবদ্ধতা (E) বর্ণনা করে — একটি ভারসাম্যপূর্ণ বিবরণ।' } },
        ],
      },
    ],
  },
  {
    id: 'r-sleep-memory',
    title: 'Sleep and the Learning Brain',
    level: 'advanced',
    minutes: 20,
    summary: {
      en: 'What research suggests about the role of sleep in forming memories, and what it means for students.',
      bn: 'স্মৃতি গঠনে ঘুমের ভূমিকা নিয়ে গবেষণা কী বলে, এবং শিক্ষার্থীদের জন্য এর অর্থ কী।',
    },
    paragraphs: [
      'For much of the twentieth century, sleep was widely regarded as a passive state in which the brain simply rested. Today, a large body of research suggests a very different picture. During sleep, the brain appears to be actively processing information gathered during the day, strengthening some memories and allowing others to fade.',
      'One influential line of research concerns a process known as memory consolidation. When we learn something new, the memory is initially fragile. Studies in which participants learn word pairs or simple motor tasks, then either sleep or stay awake, have often found that those who slept perform better when tested later. Scientists believe that during deep, slow-wave sleep, recently acquired information is replayed and gradually integrated with existing knowledge.',
      'Different stages of sleep may contribute in different ways. Slow-wave sleep, which dominates the early part of the night, has been linked to the consolidation of facts and events. Rapid eye movement (REM) sleep, which becomes longer towards morning, has been associated with emotional memory and, in some studies, with creative problem-solving. The precise roles of each stage, however, remain a subject of active debate.',
      'The implications for students are significant. Staying up all night before an examination may feel productive, but research on sleep deprivation suggests it can impair attention and the ability to form new memories the following day. Several studies have reported that students who maintain regular sleep schedules tend to achieve higher grades, although such correlations do not by themselves prove that sleep causes better results.',
      'Researchers also emphasise that sleep is not a substitute for effective study. Information that was never properly learned cannot be consolidated. Spacing study sessions over several days, testing oneself rather than simply rereading, and then allowing adequate sleep appear to work together. As one sleep scientist has put it, learning happens both before we sleep and while we sleep.',
    ],
    groups: [
      {
        title: 'Questions 1–5',
        instruction: {
          en: 'Do the following statements agree with the claims of the writer? Choose YES, NO or NOT GIVEN.',
          bn: 'নিচের বিবৃতিগুলো কি লেখকের দাবির সঙ্গে মেলে? YES, NO বা NOT GIVEN বেছে নিন।',
        },
        questions: [
          { id: 'r2-q1', type: 'ynng', prompt: 'Current research supports the twentieth-century view of sleep as a passive state.', answer: 'NO', explanation: { en: 'Paragraph A: research now "suggests a very different picture" — the brain is active.', bn: 'অনুচ্ছেদ A: গবেষণা এখন "very different picture" দেখায় — মস্তিষ্ক সক্রিয় থাকে।' } },
          { id: 'r2-q2', type: 'ynng', prompt: 'New memories are easily damaged at first.', answer: 'YES', explanation: { en: 'Paragraph B: "the memory is initially fragile". Fragile = easily damaged.', bn: 'অনুচ্ছেদ B: "the memory is initially fragile"। Fragile = সহজে ক্ষতিগ্রস্ত।' } },
          { id: 'r2-q3', type: 'ynng', prompt: 'Scientists fully understand what each stage of sleep does.', answer: 'NO', explanation: { en: 'Paragraph C: the roles of each stage "remain a subject of active debate".', bn: 'অনুচ্ছেদ C: প্রতিটি ধাপের ভূমিকা নিয়ে এখনো সক্রিয় বিতর্ক চলছে।' } },
          { id: 'r2-q4', type: 'ynng', prompt: 'Teenagers need more sleep than adults.', answer: 'NOT GIVEN', explanation: { en: 'The passage never compares the sleep needs of different age groups.', bn: 'অনুচ্ছেদে বিভিন্ন বয়সের ঘুমের চাহিদার তুলনা নেই।' } },
          { id: 'r2-q5', type: 'ynng', prompt: 'The link between regular sleep and higher grades proves that sleep causes better results.', answer: 'NO', explanation: { en: 'Paragraph D: such correlations "do not by themselves prove that sleep causes better results".', bn: 'অনুচ্ছেদ D: এমন সম্পর্ক একা প্রমাণ করে না যে ঘুমই ভালো ফলের কারণ।' } },
        ],
      },
      {
        title: 'Questions 6–8',
        instruction: { en: 'Match each sleep feature with what it has been linked to.', bn: 'প্রতিটি ঘুমের বৈশিষ্ট্যকে যার সঙ্গে সম্পর্কিত তার সঙ্গে মেলান।' },
        questions: [
          {
            id: 'r2-q6',
            type: 'matching',
            prompt: 'Match the sleep features (paragraph C).',
            pairs: [
              { left: 'Slow-wave sleep', right: 'facts and events' },
              { left: 'REM sleep', right: 'emotional memory' },
              { left: 'Early part of the night', right: 'mostly slow-wave sleep' },
            ],
            explanation: { en: 'Paragraph C: slow-wave sleep → facts and events, dominates early night; REM → emotional memory.', bn: 'অনুচ্ছেদ C: slow-wave → তথ্য ও ঘটনা, রাতের শুরুতে বেশি; REM → আবেগীয় স্মৃতি।' },
          },
        ],
      },
      {
        title: 'Questions 9–11',
        instruction: { en: 'Answer the questions. Write NO MORE THAN THREE WORDS from the passage.', bn: 'প্রশ্নের উত্তর দিন। অনুচ্ছেদ থেকে তিনটির বেশি শব্দ লিখবেন না।' },
        questions: [
          { id: 'r2-q9', type: 'short', prompt: 'What is the name of the process in which new memories become stronger and more stable?', answers: ['memory consolidation', 'consolidation'], maxWords: 3, explanation: { en: 'Paragraph B introduces "memory consolidation".', bn: 'অনুচ্ছেদ B-তে "memory consolidation" উল্লেখ আছে।' } },
          { id: 'r2-q10', type: 'short', prompt: 'Which type of sleep becomes longer towards morning?', answers: ['REM sleep', 'REM', 'rapid eye movement'], maxWords: 3, explanation: { en: 'Paragraph C: REM sleep "becomes longer towards morning". "Rapid eye movement sleep" is four words, so write "REM sleep".', bn: 'অনুচ্ছেদ C: REM ঘুম ভোরের দিকে দীর্ঘ হয়।' } },
          { id: 'r2-q11', type: 'short', prompt: 'Instead of simply rereading, what does the writer recommend students do?', answers: ['testing oneself', 'test themselves', 'testing themselves', 'self-testing'], maxWords: 3, explanation: { en: 'Paragraph E: "testing oneself rather than simply rereading".', bn: 'অনুচ্ছেদ E: শুধু আবার পড়ার বদলে নিজেকে পরীক্ষা করা।' } },
        ],
      },
    ],
  },
]
