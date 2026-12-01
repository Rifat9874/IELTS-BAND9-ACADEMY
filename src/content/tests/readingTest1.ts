import type { ReadingPassage } from '../schema'

/**
 * Reading Test 1 — an original, full-length Academic Reading test: 3 passages, 13 + 13 + 14 = 40 questions, 60 minutes.
 * Researchers named in Passage 3 are fictional.
 */

const HEADINGS = [
  'i. A common experience with an unusual name',
  'ii. How scientists now study the phenomenon',
  'iii. The musical features of a typical earworm',
  'iv. The situations in which earworms tend to appear',
  'v. Not always an unwelcome experience',
  'vi. Ways to get rid of an unwanted tune',
  'vii. Why musicians suffer most from earworms',
  'viii. The use of catchy songs in advertising',
]
const PARAS = ['A', 'B', 'C', 'D', 'E', 'F']
const PEOPLE = ['A. Kenji Watanabe', 'B. Helena Ortiz', 'C. Samuel Adeyemi', 'D. Lena Fischer']

export const readingTest1Passages: ReadingPassage[] = [
  {
    id: 'rt1-p1',
    title: 'The Return of the Golden Fibre',
    level: 'intermediate',
    minutes: 20,
    summary: {
      en: 'Test 1 · Passage 1 — the rise, fall and possible comeback of jute, the fibre that once made Bengal famous.',
      bn: 'টেস্ট ১ · প্যাসেজ ১ — পাট, যে আঁশ একসময় বাংলাকে বিখ্যাত করেছিল, তার উত্থান, পতন ও সম্ভাব্য প্রত্যাবর্তন।',
    },
    paragraphs: [
      'Jute, sometimes called the "golden fibre" because of its colour and its once-great value, is a long, soft, shiny plant fibre that can be spun into coarse, strong threads. It comes from plants of the genus Corchorus, which grow best in warm, humid climates with heavy seasonal rainfall. More than 80 percent of the world\'s jute is grown in the Ganges delta, in Bangladesh and the Indian state of West Bengal, where the plant has been cultivated for centuries.',
      'The plant is easy to grow. Seeds are sown in spring, and within four months the stalks can reach a height of three metres. Jute requires relatively little fertiliser or pesticide compared with cotton, and its deep roots help to improve the structure of the soil. Once harvested, the stalks are tied in bundles and left under slow-moving water for two to three weeks, a process known as retting. During this time, bacteria break down the tissue that binds the fibres to the woody core, allowing farmers to strip the fibres away by hand.',
      'Jute became a major international commodity in the nineteenth century. Mills in Dundee, Scotland, began processing raw jute imported from Bengal in the 1830s, after discovering that treating the fibre with whale oil made it easier to spin. Demand rose rapidly: jute sacks were used to transport grain, sugar and coffee around the world, and jute was used as backing for carpets. By the early twentieth century, mills around Kolkata had overtaken Dundee as the centre of the industry.',
      'The decline began in the 1970s, when cheap synthetic materials such as polypropylene became widely available. Plastic sacks were lighter, did not rot and could be manufactured almost anywhere. Many jute mills closed, and farmers switched to other crops. In Bangladesh, where jute had once been the leading export, its share of export earnings fell dramatically as the garment industry grew.',
      'In recent years, however, environmental concerns have revived interest in the fibre. Jute is fully biodegradable, and a hectare of jute plants is estimated to absorb around 15 tonnes of carbon dioxide during the growing season. Several governments have restricted single-use plastic bags, creating a new market for jute shopping bags. Bangladesh itself introduced a law in 2010 requiring jute packaging for certain products, including rice and sugar.',
      'Researchers are also developing new uses. Jute fibres can be combined with resins to make lightweight composite panels for car interiors, and a Bangladeshi scientist has developed a biodegradable film made from jute cellulose that looks and feels like plastic. Whether such products can be made cheaply enough to compete with petroleum-based materials remains uncertain, but supporters believe the golden fibre may yet regain some of its former importance.',
    ],
    groups: [
      {
        title: 'Questions 1–6',
        section: 1,
        instruction: { en: 'Do the following statements agree with the information given in the passage? Choose TRUE, FALSE or NOT GIVEN.', bn: 'নিচের বিবৃতিগুলো কি অনুচ্ছেদের তথ্যের সঙ্গে মেলে? TRUE, FALSE বা NOT GIVEN বেছে নিন।' },
        questions: [
          { id: 'rt1-q1', type: 'tfng', prompt: 'Jute plants grow most successfully in hot, wet conditions.', answer: 'TRUE', explanation: { en: 'Paragraph A: "warm, humid climates with heavy seasonal rainfall". Hot and wet is a paraphrase.', bn: 'অনুচ্ছেদ A: "warm, humid… heavy seasonal rainfall" — hot, wet এর paraphrase।' } },
          { id: 'rt1-q2', type: 'tfng', prompt: 'Jute needs more chemical treatment than cotton while it is growing.', answer: 'FALSE', explanation: { en: 'Paragraph B: jute "requires relatively little fertiliser or pesticide compared with cotton" — the opposite.', bn: 'অনুচ্ছেদ B: তুলার তুলনায় কম সার/কীটনাশক লাগে — বিপরীত।' } },
          { id: 'rt1-q3', type: 'tfng', prompt: 'Dundee was the first city to export jute products to America.', answer: 'NOT GIVEN', explanation: { en: 'Paragraph C talks about Dundee processing jute, but America and exports from Dundee are never mentioned.', bn: 'অনুচ্ছেদ C-তে Dundee-র কথা আছে, কিন্তু আমেরিকায় রপ্তানির কথা নেই।' } },
          { id: 'rt1-q4', type: 'tfng', prompt: 'By the early 1900s, Kolkata had become more important than Dundee in the jute industry.', answer: 'TRUE', explanation: { en: 'Paragraph C: "mills around Kolkata had overtaken Dundee as the centre of the industry".', bn: 'অনুচ্ছেদ C: Kolkata Dundee-কে ছাড়িয়ে যায়।' } },
          { id: 'rt1-q5', type: 'tfng', prompt: 'Polypropylene sacks were more expensive than jute sacks.', answer: 'FALSE', explanation: { en: 'Paragraph D describes synthetic materials as "cheap" — they were cheaper, not more expensive.', bn: 'অনুচ্ছেদ D: synthetic উপাদান "cheap" — বেশি দামি নয়।' } },
          { id: 'rt1-q6', type: 'tfng', prompt: 'Most jute shopping bags sold in Europe are made in Bangladesh.', answer: 'NOT GIVEN', explanation: { en: 'Paragraph E mentions a new market for jute bags but says nothing about where bags sold in Europe are made.', bn: 'অনুচ্ছেদ E-তে পাটের ব্যাগের বাজারের কথা আছে, কিন্তু ইউরোপের ব্যাগ কোথায় তৈরি তা নেই।' } },
        ],
      },
      {
        title: 'Questions 7–13',
        section: 1,
        instruction: { en: 'Complete the notes. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.', bn: 'নোটগুলো পূর্ণ করুন। অনুচ্ছেদ থেকে দুইটির বেশি শব্দ এবং/অথবা একটি সংখ্যা নেবেন না।' },
        questions: [
          { id: 'rt1-q7', type: 'fill', prompt: 'Growing: seeds are planted in ___.', answers: ['spring'], maxWords: 2, explanation: { en: 'Paragraph B: "Seeds are sown in spring." Sown = planted.', bn: 'অনুচ্ছেদ B: "Seeds are sown in spring."' } },
          { id: 'rt1-q8', type: 'fill', prompt: 'After four months, stalks may be ___ metres tall.', answers: ['3', 'three'], maxWords: 2, explanation: { en: 'Paragraph B: "reach a height of three metres".', bn: 'অনুচ্ছেদ B: "three metres"।' } },
          { id: 'rt1-q9', type: 'fill', prompt: 'Retting: ___ separate the fibres from the woody core.', answers: ['bacteria'], maxWords: 2, explanation: { en: 'Paragraph B: "bacteria break down the tissue that binds the fibres".', bn: 'অনুচ্ছেদ B: "bacteria break down the tissue"।' } },
          { id: 'rt1-q10', type: 'fill', prompt: 'History: in Dundee, jute was treated with ___ to make spinning easier.', answers: ['whale oil'], maxWords: 2, explanation: { en: 'Paragraph C: "treating the fibre with whale oil made it easier to spin".', bn: 'অনুচ্ছেদ C: "whale oil"।' } },
          { id: 'rt1-q11', type: 'fill', prompt: 'Uses: sacks, and backing for ___.', answers: ['carpets'], maxWords: 2, explanation: { en: 'Paragraph C: "jute was used as backing for carpets".', bn: 'অনুচ্ছেদ C: "backing for carpets"।' } },
          { id: 'rt1-q12', type: 'fill', prompt: 'Environment: one hectare absorbs about ___ tonnes of CO₂.', answers: ['15', 'fifteen'], maxWords: 2, explanation: { en: 'Paragraph E: "around 15 tonnes of carbon dioxide".', bn: 'অনুচ্ছেদ E: "around 15 tonnes"।' } },
          { id: 'rt1-q13', type: 'fill', prompt: 'New uses: composite panels for the inside of ___.', answers: ['cars', 'car', 'car interiors'], maxWords: 2, explanation: { en: 'Paragraph F: "composite panels for car interiors". Inside = interiors.', bn: 'অনুচ্ছেদ F: "car interiors" — inside = interiors।' } },
        ],
      },
    ],
  },
  {
    id: 'rt1-p2',
    title: 'Why Songs Get Stuck in Our Heads',
    level: 'upper-intermediate',
    minutes: 20,
    summary: {
      en: 'Test 1 · Passage 2 — what psychologists have learned about "earworms", the tunes we cannot stop hearing.',
      bn: 'টেস্ট ১ · প্যাসেজ ২ — মাথায় আটকে থাকা গান বা "earworm" নিয়ে মনোবিজ্ঞানীরা কী জেনেছেন।',
    },
    paragraphs: [
      'Almost everyone has experienced it: a fragment of a song, often just a few seconds long, that repeats in the mind for hours. Psychologists call this "involuntary musical imagery", though it is better known by the informal term "earworm", a translation of the German word Ohrwurm. Surveys suggest that more than 90 percent of people experience an earworm at least once a week, making it one of the most common forms of spontaneous thought.',
      'Early research on earworms relied largely on people\'s memories of past experiences, which are not always accurate. In the last two decades, researchers have adopted more reliable methods. In one approach, participants carry a diary or a smartphone app and record each earworm as it happens, noting the song, the time and what they were doing. Other studies have recreated the conditions in a laboratory, playing participants short extracts of music and then asking them to complete a puzzle while reporting any tunes that come to mind.',
      'These studies have revealed that some songs are far more likely than others to become earworms. A large study of 3,000 participants found that the most frequently reported tunes tended to have a fast tempo and a fairly common melody shape, rising and falling in a way that is typical of Western pop music. At the same time, they usually contained some unusual feature, such as an unexpected leap in pitch or an uncommon rhythm, which may make them more memorable.',
      'Personal circumstances matter too. Earworms are most likely to appear when the mind is not fully occupied — during routine tasks such as showering, walking or washing dishes. Recent exposure is another powerful trigger: a song heard on the radio in the morning is a likely candidate for an earworm later that day. Stress and tiredness also appear to increase their frequency, and people who score highly on a personality trait called "openness to experience" report more earworms than others.',
      'Although many people find earworms annoying, most studies suggest that they are generally neutral or even pleasant. Only around a third of earworm episodes are described as unwelcome. Some researchers believe that earworms may serve a useful purpose, helping the brain to rehearse and strengthen musical memories, in much the same way that people repeat a phone number to themselves in order to remember it.',
      'For those who wish to get rid of an unwanted tune, research offers a few practical suggestions. One study found that chewing gum reduced the number of times participants heard an earworm, probably because chewing interferes with the parts of the brain involved in imagining speech and song. Another approach is to do a moderately difficult task, such as a crossword or Sudoku puzzle; tasks that are too easy or too hard seem to be less effective. Listening to the whole song, rather than the fragment, also helps some people.',
    ],
    groups: [
      {
        title: 'Questions 14–19',
        section: 2,
        instruction: { en: 'The passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings (i–viii). There are more headings than paragraphs.', bn: 'অনুচ্ছেদে ছয়টি প্যারা (A–F) আছে। প্রতিটি প্যারার জন্য তালিকা (i–viii) থেকে সঠিক শিরোনাম বেছে নিন। শিরোনাম প্যারার চেয়ে বেশি।' },
        questions: [
          { id: 'rt1-q14', type: 'pick', prompt: 'Paragraph A', options: HEADINGS, answer: HEADINGS[0] as string, explanation: { en: 'A describes how common the experience is (90% weekly) and explains the name "earworm".', bn: 'A-তে অভিজ্ঞতাটি কত সাধারণ এবং "earworm" নামের উৎস বলা আছে।' } },
          { id: 'rt1-q15', type: 'pick', prompt: 'Paragraph B', options: HEADINGS, answer: HEADINGS[1] as string, explanation: { en: 'B compares old memory-based research with newer, more reliable methods (diaries, apps, labs).', bn: 'B-তে পুরনো ও নতুন গবেষণা-পদ্ধতির তুলনা।' } },
          { id: 'rt1-q16', type: 'pick', prompt: 'Paragraph C', options: HEADINGS, answer: HEADINGS[2] as string, explanation: { en: 'C lists musical features: fast tempo, common melody shape, an unusual leap or rhythm.', bn: 'C-তে সুরের বৈশিষ্ট্য: দ্রুত তাল, পরিচিত সুর, অপ্রত্যাশিত লাফ।' } },
          { id: 'rt1-q17', type: 'pick', prompt: 'Paragraph D', options: HEADINGS, answer: HEADINGS[3] as string, explanation: { en: 'D explains when earworms appear: routine tasks, recent exposure, stress.', bn: 'D-তে কখন earworm আসে: রুটিন কাজ, সম্প্রতি শোনা গান, মানসিক চাপ।' } },
          { id: 'rt1-q18', type: 'pick', prompt: 'Paragraph E', options: HEADINGS, answer: HEADINGS[4] as string, explanation: { en: 'E: earworms are "generally neutral or even pleasant"; only a third are unwelcome.', bn: 'E: earworm সাধারণত নিরপেক্ষ বা আনন্দদায়ক; মাত্র এক-তৃতীয়াংশ অপ্রিয়।' } },
          { id: 'rt1-q19', type: 'pick', prompt: 'Paragraph F', options: HEADINGS, answer: HEADINGS[5] as string, explanation: { en: 'F gives practical suggestions: chewing gum, a moderately hard puzzle, listening to the whole song. Distractors vii and viii are never discussed.', bn: 'F-এ সমাধান: চুইংগাম, মাঝারি কঠিন ধাঁধা, পুরো গান শোনা। vii ও viii কোথাও নেই।' } },
        ],
      },
      {
        title: 'Questions 20–23',
        section: 2,
        instruction: { en: 'Which paragraph contains the following information? Choose the correct letter, A–F. You may use any letter more than once.', bn: 'কোন প্যারায় নিচের তথ্যটি আছে? সঠিক অক্ষর (A–F) বেছে নিন। একটি অক্ষর একাধিকবার ব্যবহার করা যাবে।' },
        questions: [
          { id: 'rt1-q20', type: 'pick', prompt: 'a comparison with remembering a number', options: PARAS, answer: 'E', explanation: { en: 'E: "in much the same way that people repeat a phone number to themselves".', bn: 'E: ফোন নম্বর মনে রাখার সঙ্গে তুলনা।' } },
          { id: 'rt1-q21', type: 'pick', prompt: 'the origin of a term', options: PARAS, answer: 'A', explanation: { en: 'A: "earworm" is "a translation of the German word Ohrwurm".', bn: 'A: "earworm" শব্দটি জার্মান Ohrwurm-এর অনুবাদ।' } },
          { id: 'rt1-q22', type: 'pick', prompt: 'the number of people in one piece of research', options: PARAS, answer: 'C', explanation: { en: 'C: "A large study of 3,000 participants".', bn: 'C: "3,000 participants"।' } },
          { id: 'rt1-q23', type: 'pick', prompt: 'a link between a personality characteristic and earworms', options: PARAS, answer: 'D', explanation: { en: 'D: people high in "openness to experience" report more earworms.', bn: 'D: "openness to experience" বেশি যাদের, তাদের earworm বেশি হয়।' } },
        ],
      },
      {
        title: 'Questions 24–26',
        section: 2,
        instruction: { en: 'Choose the correct letter, A, B, C or D.', bn: 'সঠিক উত্তরটি বেছে নিন: A, B, C বা D।' },
        questions: [
          { id: 'rt1-q24', type: 'mcq', prompt: 'Why did researchers change their methods?', options: ['Earlier methods depended on memory, which can be unreliable.', 'Laboratory equipment became cheaper.', 'Participants refused to keep diaries.', 'Smartphones made earworms more common.'], answer: 0, explanation: { en: 'B: early research "relied largely on people\'s memories… which are not always accurate".', bn: 'B: পুরনো গবেষণা স্মৃতির ওপর নির্ভর করত, যা সবসময় নির্ভুল নয়।' } },
          { id: 'rt1-q25', type: 'mcq', prompt: 'According to paragraph C, songs that become earworms usually', options: ['are slow and simple.', 'combine a familiar pattern with something surprising.', 'are unknown to the listener.', 'have no words.'], answer: 1, explanation: { en: 'C: a "fairly common melody shape" plus "some unusual feature" — familiar + surprising.', bn: 'C: পরিচিত সুরের গঠন + অপ্রত্যাশিত বৈশিষ্ট্য।' } },
          { id: 'rt1-q26', type: 'mcq', prompt: 'Which activity is most likely to stop an earworm?', options: ['A very easy task', 'A moderately challenging puzzle', 'Listening to the fragment again', 'A very difficult task'], answer: 1, explanation: { en: 'F: "a moderately difficult task"; tasks "too easy or too hard seem to be less effective".', bn: 'F: মাঝারি কঠিন কাজ; খুব সহজ বা খুব কঠিন কাজ কম কার্যকর।' } },
        ],
      },
    ],
  },
  {
    id: 'rt1-p3',
    title: 'Can Machines Be Creative?',
    level: 'advanced',
    minutes: 20,
    summary: {
      en: 'Test 1 · Passage 3 — an argument about whether computer-generated art counts as creativity, with views from four (fictional) experts.',
      bn: 'টেস্ট ১ · প্যাসেজ ৩ — কম্পিউটারে তৈরি শিল্পকে সৃজনশীলতা বলা যায় কি না, চারজন (কাল্পনিক) বিশেষজ্ঞের মতসহ।',
    },
    paragraphs: [
      'When a computer-generated portrait sold at auction for more than $400,000 in 2018, newspapers around the world asked whether machines could now be called creative. The question is older than it appears. As early as the 1840s, the mathematician Ada Lovelace argued that a calculating machine "has no pretensions to originate anything"; it can only do what we know how to order it to perform. For more than a century, her view was widely accepted.',
      'The rapid development of machine learning has made Lovelace\'s position harder to defend. Modern systems are not given explicit rules for producing a picture or a melody. Instead, they are trained on millions of examples and learn statistical patterns, which they then use to generate new material. The results can surprise even the engineers who built the systems. In my view, it is no longer accurate to claim that such programs simply follow instructions in the way Lovelace imagined.',
      'Yet surprise alone is not the same as creativity. Psychologists generally define a creative product as one that is both novel and valuable — and the value of a work usually depends on its context and intention. A child who splashes paint randomly may produce something new, but we would not normally call it creative in the sense that we use the word for a mature artist. Professor Kenji Watanabe, a cognitive scientist, argues that machines currently lack the intentions that give human creative work its meaning. "A system generates," he says, "but it does not want to say anything."',
      'Others take a more practical view. Dr Helena Ortiz, who studies human–computer collaboration, points out that most creative work involving machines is in fact shared: a designer selects, edits and combines outputs until something satisfying emerges. In her experiments, professional illustrators who used generative tools produced more varied first sketches, although their final pieces were judged no more original than those made without the tools. For Ortiz, the important question is not whether machines are creative, but how they change the creative process for people.',
      'There are also concerns about where machine-generated material comes from. Because these systems are trained on existing works, critics argue that they may copy the styles of living artists without permission or payment. Dr Samuel Adeyemi, a lawyer specialising in intellectual property, notes that current copyright laws were written for human authors and struggle to deal with works produced with little human input. He predicts that many countries will have to update their legislation within the next decade.',
      'Economists have raised a different issue. Professor Lena Fischer has studied the market for commercial illustration and found that demand for low-cost, routine images such as stock pictures has already fallen as companies turn to automated tools. However, she found no clear evidence yet of a decline in commissions for highly skilled, original work. In her view, the technology is likely to change the kind of work artists are paid for rather than eliminate the profession.',
      'It seems to me that the debate will not be settled by a single definition. Machines can clearly produce work that is new and, in some cases, valued by audiences. Whether we choose to call this creativity may depend less on the machines themselves than on what we believe creativity is for. What is certain is that these tools have forced us to think more carefully about a quality that we once assumed was uniquely human.',
    ],
    groups: [
      {
        title: 'Questions 27–31',
        section: 3,
        instruction: { en: 'Do the following statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.', bn: 'নিচের বিবৃতিগুলো কি লেখকের মতের সঙ্গে মেলে? YES, NO বা NOT GIVEN বেছে নিন।' },
        questions: [
          { id: 'rt1-q27', type: 'ynng', prompt: 'Most people rejected Lovelace\'s view during the nineteenth century.', answer: 'NO', explanation: { en: 'Paragraph A: "For more than a century, her view was widely accepted."', bn: 'অনুচ্ছেদ A: শতাব্দীরও বেশি সময় তাঁর মত ব্যাপকভাবে গৃহীত ছিল।' } },
          { id: 'rt1-q28', type: 'ynng', prompt: 'Modern programs do more than simply follow instructions.', answer: 'YES', explanation: { en: 'Paragraph B: "In my view, it is no longer accurate to claim that such programs simply follow instructions."', bn: 'অনুচ্ছেদ B: লেখকের মতে প্রোগ্রামগুলো শুধু নির্দেশ মানে না।' } },
          { id: 'rt1-q29', type: 'ynng', prompt: 'The portrait sold in 2018 was worth less than the price paid for it.', answer: 'NOT GIVEN', explanation: { en: 'The sale is mentioned in A, but the writer never says whether the price was too high.', bn: 'বিক্রির কথা আছে, কিন্তু দাম বেশি ছিল কি না লেখক বলেননি।' } },
          { id: 'rt1-q30', type: 'ynng', prompt: 'Producing something new is not enough for it to be called creative.', answer: 'YES', explanation: { en: 'Paragraph C: "surprise alone is not the same as creativity"; a creative product must be novel AND valuable.', bn: 'অনুচ্ছেদ C: শুধু নতুন হলেই হবে না, মূল্যবানও হতে হবে।' } },
          { id: 'rt1-q31', type: 'ynng', prompt: 'A clear definition of creativity will soon end the debate.', answer: 'NO', explanation: { en: 'Paragraph G: "the debate will not be settled by a single definition".', bn: 'অনুচ্ছেদ G: একটি সংজ্ঞা দিয়ে বিতর্ক মিটবে না।' } },
        ],
      },
      {
        title: 'Questions 32–35',
        section: 3,
        instruction: { en: 'Match each statement with the correct person, A–D.', bn: 'প্রতিটি বিবৃতিকে সঠিক ব্যক্তির (A–D) সঙ্গে মেলান।' },
        questions: [
          { id: 'rt1-q32', type: 'pick', prompt: 'Machine tools led to a wider range of early ideas.', options: PEOPLE, answer: PEOPLE[1] as string, explanation: { en: 'Paragraph D, Ortiz: illustrators "produced more varied first sketches". Wider range = more varied.', bn: 'Ortiz: "more varied first sketches" — wider range = more varied।' } },
          { id: 'rt1-q33', type: 'pick', prompt: 'Machines have no purpose behind what they produce.', options: PEOPLE, answer: PEOPLE[0] as string, explanation: { en: 'Paragraph C, Watanabe: machines "lack the intentions"; "it does not want to say anything".', bn: 'Watanabe: যন্ত্রের উদ্দেশ্য নেই — "does not want to say anything"।' } },
          { id: 'rt1-q34', type: 'pick', prompt: 'The law will need to be changed.', options: PEOPLE, answer: PEOPLE[2] as string, explanation: { en: 'Paragraph E, Adeyemi: "many countries will have to update their legislation".', bn: 'Adeyemi: দেশগুলোকে আইন হালনাগাদ করতে হবে।' } },
          { id: 'rt1-q35', type: 'pick', prompt: 'Cheaper, everyday work has been affected first.', options: PEOPLE, answer: PEOPLE[3] as string, explanation: { en: 'Paragraph F, Fischer: demand for "low-cost, routine images" has fallen; skilled work not yet.', bn: 'Fischer: কম দামি, রুটিন ছবির চাহিদা কমেছে।' } },
        ],
      },
      {
        title: 'Questions 36–40',
        section: 3,
        instruction: { en: 'Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer.', bn: 'সারাংশটি পূর্ণ করুন। অনুচ্ছেদ থেকে দুইটির বেশি শব্দ নেবেন না।' },
        questions: [
          { id: 'rt1-q36', type: 'fill', prompt: 'Psychologists say a creative product must be new and ___.', answers: ['valuable'], maxWords: 2, explanation: { en: 'Paragraph C: "both novel and valuable". Novel = new.', bn: 'অনুচ্ছেদ C: "novel and valuable"।' } },
          { id: 'rt1-q37', type: 'fill', prompt: 'In Ortiz\'s study, final pieces made with the tools were not judged more ___.', answers: ['original'], maxWords: 2, explanation: { en: 'Paragraph D: "judged no more original than those made without the tools".', bn: 'অনুচ্ছেদ D: "no more original"।' } },
          { id: 'rt1-q38', type: 'fill', prompt: 'Critics fear the systems copy the styles of ___ without permission.', answers: ['living artists'], maxWords: 2, explanation: { en: 'Paragraph E: "copy the styles of living artists without permission or payment".', bn: 'অনুচ্ছেদ E: "living artists"।' } },
          { id: 'rt1-q39', type: 'fill', prompt: 'Fischer found that demand for images such as ___ has fallen.', answers: ['stock pictures'], maxWords: 2, explanation: { en: 'Paragraph F: "routine images such as stock pictures".', bn: 'অনুচ্ছেদ F: "stock pictures"।' } },
          { id: 'rt1-q40', type: 'fill', prompt: 'She thinks the technology will change artists\' work rather than ___ the profession.', answers: ['eliminate'], maxWords: 2, explanation: { en: 'Paragraph F: "change the kind of work artists are paid for rather than eliminate the profession".', bn: 'অনুচ্ছেদ F: "rather than eliminate the profession"।' } },
        ],
      },
    ],
  },
]
