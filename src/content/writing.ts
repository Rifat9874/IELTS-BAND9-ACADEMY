import type { WritingTask } from './schema'

/** Original Academic Writing prompts. Chart data is invented for practice and does not describe real countries. */
export const writingTasks: WritingTask[] = [
  {
    id: 'w1-internet-access',
    task: 1,
    kind: 'line',
    prompt:
      'The line graph below shows the percentage of households with home internet access in three countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    minutes: 20,
    minWords: 150,
    chart: {
      title: 'Households with home internet access (%)',
      unit: '%',
      categories: ['2000', '2005', '2010', '2015', '2020'],
      series: [
        { name: 'Country A', values: [40, 55, 68, 79, 88] },
        { name: 'Country B', values: [15, 30, 52, 70, 83] },
        { name: 'Country C', values: [5, 8, 15, 32, 61] },
      ],
    },
    plan: [
      { en: 'Introduction: paraphrase what the graph shows (what, where, when).', bn: 'ভূমিকা: গ্রাফটি কী দেখায় তা paraphrase করুন (কী, কোথায়, কখন)।' },
      { en: 'Overview: all three rose; A highest throughout; C grew fastest late in the period.', bn: 'ওভারভিউ: তিনটিই বেড়েছে; A সবসময় সর্বোচ্চ; শেষ দিকে C সবচেয়ে দ্রুত বেড়েছে।' },
      { en: 'Body 1: 2000–2010 figures and comparisons.', bn: 'মূল অনুচ্ছেদ ১: ২০০০–২০১০ সালের সংখ্যা ও তুলনা।' },
      { en: 'Body 2: 2010–2020, B closing the gap, C accelerating.', bn: 'মূল অনুচ্ছেদ ২: ২০১০–২০২০, B-এর ব্যবধান কমানো, C-এর দ্রুত বৃদ্ধি।' },
    ],
    usefulLanguage: ['rose steadily', 'more than tripled', 'narrowed the gap', 'from a low base', 'accelerated sharply', 'percentage points'],
    modelAnswer: `The line graph illustrates the percentage of households with home internet access in three countries between 2000 and 2020.

Overall, internet access rose considerably in all three countries over the period. Country A had the highest level throughout, while Country C, despite starting from a very low base, saw the most rapid growth in the final decade.

In 2000, 40% of households in Country A were connected to the internet, compared with 15% in Country B and just 5% in Country C. Over the next ten years, the figure for Country A climbed steadily to 68%, while that for Country B more than tripled to 52%. Growth in Country C was much slower, reaching only 15% by 2010.

From 2010 onwards, Country B narrowed the gap with Country A, reaching 83% in 2020, just five percentage points below Country A's 88%. Meanwhile, access in Country C accelerated sharply, roughly doubling to 32% by 2015 and then rising to 61% by the end of the period.`,
  },
  {
    id: 'w1-student-time',
    task: 1,
    kind: 'bar',
    prompt:
      'The bar chart below shows the average number of hours per week that university students in one country spent on four activities in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    minutes: 20,
    minWords: 150,
    chart: {
      title: 'Average weekly hours spent by university students',
      unit: 'hours',
      categories: ['Social media', 'Independent study', 'Exercise', 'Part-time work'],
      series: [
        { name: '2015', values: [6, 18, 4, 8] },
        { name: '2025', values: [14, 15, 3, 10] },
      ],
    },
    plan: [
      { en: 'Introduction: four activities, two years, hours per week.', bn: 'ভূমিকা: চারটি কাজ, দুটি বছর, সপ্তাহে কত ঘণ্টা।' },
      { en: 'Overview: social media time more than doubled; study fell slightly but stayed highest.', bn: 'ওভারভিউ: সোশ্যাল মিডিয়ার সময় দ্বিগুণের বেশি; পড়াশোনা সামান্য কমলেও সর্বোচ্চ।' },
      { en: 'Body 1: study and social media.', bn: 'মূল অনুচ্ছেদ ১: পড়াশোনা ও সোশ্যাল মিডিয়া।' },
      { en: 'Body 2: work and exercise.', bn: 'মূল অনুচ্ছেদ ২: কাজ ও ব্যায়াম।' },
    ],
    usefulLanguage: ['more than doubled', 'remained the most time-consuming', 'a slight decrease', 'by contrast', 'rose modestly'],
    modelAnswer: `The bar chart compares the average number of hours per week that university students in one country spent on four activities in 2015 and 2025.

Overall, the most noticeable change was the sharp rise in time spent on social media, which more than doubled. Independent study remained the most time-consuming activity in both years, although it decreased slightly, while exercise took up the least time throughout.

In 2015, students devoted 18 hours a week to independent study, three times as much as the 6 hours they spent on social media. By 2025, however, study time had fallen to 15 hours, whereas social media use had risen dramatically to 14 hours, leaving a gap of just one hour between the two.

As for the other activities, the time spent in part-time work grew modestly from 8 to 10 hours per week. Exercise, by contrast, was the least popular activity in both years, falling from 4 hours to only 3 hours over the decade.`,
  },
  {
    id: 'w1-city-waste',
    task: 1,
    kind: 'pie',
    prompt:
      'The pie chart below shows the composition of household waste collected in a city in 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    minutes: 20,
    minWords: 150,
    chart: {
      title: 'Household waste by type, 2025 (%)',
      unit: '%',
      categories: ['Food', 'Paper', 'Plastic', 'Glass', 'Metal', 'Other'],
      series: [{ name: 'Share', values: [42, 18, 16, 6, 5, 13] }],
    },
    plan: [
      { en: 'Introduction: one city, one year, six categories.', bn: 'ভূমিকা: একটি শহর, একটি বছর, ছয়টি শ্রেণি।' },
      { en: 'Overview: food waste dominant; glass and metal smallest.', bn: 'ওভারভিউ: খাদ্য বর্জ্য সবচেয়ে বেশি; কাচ ও ধাতু সবচেয়ে কম।' },
      { en: 'Body: group similar shares (paper/plastic; glass/metal).', bn: 'মূল অনুচ্ছেদ: কাছাকাছি অংশগুলো একসঙ্গে লিখুন (কাগজ/প্লাস্টিক; কাচ/ধাতু)।' },
    ],
    usefulLanguage: ['accounted for', 'the largest proportion', 'just over two-fifths', 'a similar share', 'a mere 5%'],
    modelAnswer: `The pie chart illustrates the proportion of different types of household waste collected in a city in 2025.

Overall, food waste made up by far the largest share of household rubbish, while glass and metal together accounted for only a small fraction of the total.

Food waste was the dominant category, representing 42% of all household waste, which is more than twice the figure for any other single type. Paper and plastic came next, with similar shares of 18% and 16% respectively. Together, these three categories accounted for more than three-quarters of all the waste collected.

At the other end of the scale, glass and metal made up just 6% and 5% of the total, so their combined share was smaller than that of paper alone. The remaining 13% consisted of other materials, a figure slightly lower than the proportion of plastic.

In short, the city's household waste was dominated by food, with recyclable materials such as glass and metal forming only a minor part.`,
  },
  {
    id: 'w1-museum-visitors',
    task: 1,
    kind: 'table',
    prompt:
      'The table below shows the number of visitors (in thousands) to three museums in a city in 2019, 2021, 2023 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    minutes: 20,
    minWords: 150,
    chart: {
      title: 'Museum visitors (thousands)',
      unit: 'thousand',
      categories: ['2019', '2021', '2023', '2025'],
      series: [
        { name: 'Science Museum', values: [520, 180, 460, 610] },
        { name: 'History Museum', values: [410, 150, 390, 400] },
        { name: 'Art Gallery', values: [230, 90, 260, 340] },
      ],
    },
    plan: [
      { en: 'Overview: all fell sharply in 2021 then recovered; Science Museum most popular.', bn: 'ওভারভিউ: ২০২১ সালে সবগুলো তীব্রভাবে কমে পরে পুনরুদ্ধার হয়; Science Museum সবচেয়ে জনপ্রিয়।' },
      { en: 'Body 1: the drop in 2021.', bn: 'মূল অনুচ্ছেদ ১: ২০২১ সালের পতন।' },
      { en: 'Body 2: recovery to 2025 — which exceeded 2019 levels?', bn: 'মূল অনুচ্ছেদ ২: ২০২৫ পর্যন্ত পুনরুদ্ধার — কোনগুলো ২০১৯-এর স্তর ছাড়িয়েছে?' },
    ],
    usefulLanguage: ['plummeted', 'recovered', 'surpassed its 2019 level', 'remained slightly below', 'the most visited'],
  },
  {
    id: 'w1-recycled-paper',
    task: 1,
    kind: 'process',
    prompt:
      'The diagram below shows the stages in the production of recycled paper. Summarise the information by selecting and reporting the main features.',
    minutes: 20,
    minWords: 150,
    steps: [
      'Used paper is collected from homes and offices',
      'Paper is sorted by type and grade',
      'Sorted paper is mixed with water to make pulp',
      'Ink and impurities are removed from the pulp',
      'The clean pulp is pressed and rolled into thin sheets',
      'The sheets are dried using heated rollers',
      'The paper is cut into rolls or sheets and delivered',
    ],
    plan: [
      { en: 'Overview: number of stages, start and end points.', bn: 'ওভারভিউ: ধাপের সংখ্যা, শুরু ও শেষ।' },
      { en: 'Body 1: collection to pulping (passive voice).', bn: 'মূল অনুচ্ছেদ ১: সংগ্রহ থেকে মণ্ড তৈরি (passive voice)।' },
      { en: 'Body 2: cleaning to delivery, with sequencing words.', bn: 'মূল অনুচ্ছেদ ২: পরিষ্কার থেকে সরবরাহ, ক্রমবাচক শব্দসহ।' },
    ],
    usefulLanguage: ['is collected', 'once this has been done', 'subsequently', 'at the next stage', 'finally'],
  },
  {
    id: 'w2-free-university',
    task: 2,
    kind: 'agree-disagree',
    prompt: 'Some people believe that university education should be free for all students. To what extent do you agree or disagree?',
    minutes: 40,
    minWords: 250,
    plan: [
      { en: 'Decide your position (e.g. partly agree) and state it in the introduction.', bn: 'নিজের অবস্থান ঠিক করুন (যেমন আংশিক একমত) এবং ভূমিকায় তা বলুন।' },
      { en: 'Body 1: benefits of free education — equal opportunity, skilled workforce.', bn: 'মূল অনুচ্ছেদ ১: বিনামূল্যে শিক্ষার সুবিধা — সমান সুযোগ, দক্ষ কর্মীবাহিনী।' },
      { en: 'Body 2: limits — cost to taxpayers; targeted support may be fairer.', bn: 'মূল অনুচ্ছেদ ২: সীমাবদ্ধতা — করদাতাদের খরচ; লক্ষ্যভিত্তিক সহায়তা বেশি ন্যায্য হতে পারে।' },
      { en: 'Conclusion: restate your position.', bn: 'উপসংহার: নিজের অবস্থান পুনরায় বলুন।' },
    ],
    usefulLanguage: ['equality of opportunity', 'a burden on taxpayers', 'means-tested grants', 'in the long term', 'it could be argued that'],
    modelAnswer: `Whether university education should be free for everyone is a question that many governments are debating. While I agree that higher education should be accessible to all capable students, I do not believe that making it completely free is the fairest way to achieve this.

There are strong reasons to remove financial barriers to university. Talented young people from low-income families often abandon their studies because they cannot afford fees, which wastes potential that society needs. When access is based on ability rather than wealth, a country is likely to develop a larger pool of skilled doctors, engineers and teachers. In this sense, public spending on universities can be seen as an investment that later returns to society through higher productivity and tax revenue.

However, making university free for every student, regardless of family income, has significant drawbacks. Universities are expensive to run, and the cost would fall on all taxpayers, including many who never attended university themselves. Furthermore, free tuition for wealthy families who could easily pay means that less money is available for schools, healthcare or targeted scholarships. A system of means-tested grants and low-interest loans, repaid only once graduates earn above a certain income, would arguably protect poorer students while sharing costs more fairly.

In conclusion, I agree that no capable student should be excluded from university because of money, but I disagree that education should be free for all. Targeted financial support offers a more balanced solution, ensuring both opportunity and responsible use of public funds.`,
  },
  {
    id: 'w2-online-learning',
    task: 2,
    kind: 'discussion',
    prompt:
      'Some people think that online courses are as effective as traditional classroom learning. Others believe that face-to-face teaching is essential. Discuss both views and give your own opinion.',
    minutes: 40,
    minWords: 250,
    plan: [
      { en: 'Introduction: paraphrase both views + your opinion.', bn: 'ভূমিকা: দুটি মতের paraphrase + আপনার মতামত।' },
      { en: 'Body 1: arguments for online learning (flexibility, access, cost).', bn: 'মূল অনুচ্ছেদ ১: অনলাইন শিক্ষার পক্ষে যুক্তি (নমনীয়তা, সুযোগ, খরচ)।' },
      { en: 'Body 2: arguments for classrooms (interaction, motivation, practical skills).', bn: 'মূল অনুচ্ছেদ ২: শ্রেণিকক্ষের পক্ষে যুক্তি (পারস্পরিক যোগাযোগ, অনুপ্রেরণা, ব্যবহারিক দক্ষতা)।' },
      { en: 'Conclusion: your balanced opinion.', bn: 'উপসংহার: আপনার ভারসাম্যপূর্ণ মতামত।' },
    ],
    usefulLanguage: ['self-paced', 'immediate feedback', 'learner autonomy', 'on the other hand', 'a blended approach'],
  },
  {
    id: 'w2-traffic',
    task: 2,
    kind: 'problem-solution',
    prompt: 'Traffic congestion is a serious problem in many large cities. What are the causes of this problem, and what measures could be taken to solve it?',
    minutes: 40,
    minWords: 250,
    plan: [
      { en: 'Body 1: causes — rapid urbanisation, private car ownership, poor planning.', bn: 'মূল অনুচ্ছেদ ১: কারণ — দ্রুত নগরায়ণ, ব্যক্তিগত গাড়ির সংখ্যা বৃদ্ধি, দুর্বল পরিকল্পনা।' },
      { en: 'Body 2: solutions — public transport investment, congestion charges, flexible working.', bn: 'মূল অনুচ্ছেদ ২: সমাধান — গণপরিবহনে বিনিয়োগ, যানজট শুল্ক, নমনীয় কর্মঘণ্টা।' },
      { en: 'Link each solution to a cause.', bn: 'প্রতিটি সমাধানকে একটি কারণের সঙ্গে যুক্ত করুন।' },
    ],
    usefulLanguage: ['a key contributing factor', 'mass transit', 'congestion charge', 'alleviate', 'staggered working hours'],
  },
  {
    id: 'w2-remote-work',
    task: 2,
    kind: 'advantages-disadvantages',
    prompt: 'More and more people are working from home rather than in an office. Do the advantages of this trend outweigh the disadvantages?',
    minutes: 40,
    minWords: 250,
    plan: [
      { en: 'State clearly whether advantages outweigh disadvantages.', bn: 'সুবিধা অসুবিধার চেয়ে বেশি কি না তা স্পষ্টভাবে বলুন।' },
      { en: 'Body 1: advantages — no commute, flexibility, wider talent pool.', bn: 'মূল অনুচ্ছেদ ১: সুবিধা — যাতায়াত নেই, নমনীয়তা, বিস্তৃত কর্মী নির্বাচন।' },
      { en: 'Body 2: disadvantages — isolation, blurred work-life boundaries.', bn: 'মূল অনুচ্ছেদ ২: অসুবিধা — একাকীত্ব, কাজ ও ব্যক্তিগত জীবনের সীমানা অস্পষ্ট হওয়া।' },
    ],
    usefulLanguage: ['outweigh', 'work-life balance', 'social isolation', 'productivity', 'on balance'],
  },
  {
    id: 'w2-living-alone',
    task: 2,
    kind: 'two-part',
    prompt: 'In many countries, an increasing number of people are choosing to live alone. Why is this happening? Is it a positive or negative development?',
    minutes: 40,
    minWords: 250,
    plan: [
      { en: 'Answer BOTH questions: reasons, then your evaluation.', bn: 'দুটি প্রশ্নেরই উত্তর দিন: কারণ, তারপর আপনার মূল্যায়ন।' },
      { en: 'Body 1: reasons — financial independence, later marriage, urban jobs.', bn: 'মূল অনুচ্ছেদ ১: কারণ — আর্থিক স্বাধীনতা, দেরিতে বিয়ে, শহরে চাকরি।' },
      { en: 'Body 2: positive or negative, with justification.', bn: 'মূল অনুচ্ছেদ ২: ইতিবাচক না নেতিবাচক, যুক্তিসহ।' },
    ],
    usefulLanguage: ['financial independence', 'a growing trend', 'loneliness', 'personal freedom', 'a double-edged sword'],
  },
  {
    id: 'w2-social-media-children',
    task: 2,
    kind: 'agree-disagree',
    prompt: 'Some people think that children under the age of 16 should not be allowed to use social media. To what extent do you agree or disagree?',
    minutes: 40,
    minWords: 250,
    plan: [
      { en: 'Introduction: paraphrase the statement and give a clear position (e.g. disagree with a complete ban).', bn: 'ভূমিকা: বিবৃতিটি paraphrase করুন এবং স্পষ্ট অবস্থান দিন (যেমন সম্পূর্ণ নিষেধাজ্ঞার সঙ্গে দ্বিমত)।' },
      { en: 'Argument 1: the real risks — addictive design, lost sleep, cyberbullying. Add a real-life example.', bn: 'যুক্তি ১: বাস্তব ঝুঁকি — আসক্তিকর নকশা, ঘুম কমে যাওয়া, সাইবার বুলিং। বাস্তব জীবনের উদাহরণ দিন।' },
      { en: 'Argument 2: why a ban is the wrong answer — family contact, learning, bans are hard to enforce.', bn: 'যুক্তি ২: নিষেধাজ্ঞা কেন সঠিক সমাধান নয় — পরিবারের সঙ্গে যোগাযোগ, শেখা, নিষেধাজ্ঞা কার্যকর করা কঠিন।' },
      { en: 'Conclusion: restate your position and suggest a better solution.', bn: 'উপসংহার: অবস্থান পুনরায় বলুন এবং ভালো সমাধান প্রস্তাব করুন।' },
    ],
    usefulLanguage: ['an outright ban', 'vulnerable to', 'self-esteem', 'difficult to enforce', 'age-appropriate settings', 'neither practical nor desirable'],
    modelAnswer: `Social media has become part of daily life for millions of teenagers, and some people argue that it should be banned for anyone under sixteen. Although I accept that social media can harm young people, I disagree with a complete ban, because careful, supervised use offers real benefits.

On the one hand, there are genuine reasons for concern. Many platforms are designed to keep users scrolling for as long as possible, and children, whose self-control is still developing, are especially vulnerable to this. Excessive use can take time away from sleep, homework and physical activity. In addition, young users may be exposed to cyberbullying or to unrealistic images of beauty and success, which can damage their self-esteem. A younger cousin of mine, for example, became anxious about her appearance after spending hours comparing herself with online influencers.

On the other hand, a ban would remove important opportunities. Social media allows teenagers to stay in touch with friends and relatives, which matters greatly for families separated by migration, as many in Bangladesh are. It also gives students access to educational content, from science channels to language-learning communities, and lets them develop digital skills they will need at work. Moreover, bans are difficult to enforce: children who are determined to go online often lie about their age, and then use these platforms without any adult guidance at all.

In conclusion, while the risks of social media for children are serious, I believe an outright ban is neither practical nor desirable. A better approach is to combine age-appropriate settings, time limits and education about online safety, so that young people learn to use social media wisely rather than secretly.`,
  },
  {
    id: 'w2-free-public-transport',
    task: 2,
    kind: 'agree-disagree',
    prompt: 'Some people believe that public transport in large cities should be free for everyone. To what extent do you agree or disagree?',
    minutes: 40,
    minWords: 250,
    plan: [
      { en: 'Introduction: paraphrase the topic and state your position (e.g. largely agree).', bn: 'ভূমিকা: বিষয়টি paraphrase করুন এবং অবস্থান বলুন (যেমন অনেকাংশে একমত)।' },
      { en: 'Argument 1: environment — fewer cars, less congestion, cleaner air (example: traffic in Dhaka).', bn: 'যুক্তি ১: পরিবেশ — কম গাড়ি, কম যানজট, পরিষ্কার বাতাস (উদাহরণ: ঢাকার যানজট)।' },
      { en: 'Argument 2: fairness — helps low-income workers; answer the cost objection.', bn: 'যুক্তি ২: ন্যায্যতা — নিম্ন আয়ের কর্মীদের সাহায্য; খরচের আপত্তির জবাব দিন।' },
      { en: 'Conclusion: restate your view with one condition.', bn: 'উপসংহার: একটি শর্তসহ নিজের মত আবার বলুন।' },
    ],
    usefulLanguage: ['free of charge', 'outweigh the costs', 'leave their cars at home', 'a large proportion of their wages', 'public investment', 'a worthwhile policy'],
    modelAnswer: `In many large cities, roads are crowded and the air is polluted, and some people have suggested that buses and trains should be free of charge for all residents. I largely agree with this idea, because the benefits for the environment and for society would outweigh the costs.

The strongest argument for free public transport is that it would persuade more people to leave their cars at home. When travelling by bus costs nothing, it becomes far more attractive than paying for fuel and parking. Fewer cars on the road would mean less congestion and cleaner air, which would improve the health of everyone living in the city. In Dhaka, for instance, a journey of a few kilometres can take more than an hour in traffic, and a free alternative to private cars could make a noticeable difference.

Free travel would also make cities fairer. Low-income workers often spend a large proportion of their wages on transport, and some cannot afford to travel to better-paid jobs in other parts of the city. Removing fares would leave them more money for food, housing and education, and would help elderly people and students to take part in city life. Critics argue that governments cannot afford to lose fare income, but the savings from reduced pollution, fewer road accidents and lower healthcare costs could balance part of this expense, especially if the service were funded through a tax on car use.

In conclusion, although free public transport would require significant public investment, I believe it is a worthwhile policy for large cities. It would reduce traffic and pollution while giving poorer citizens greater opportunities, as long as governments also invest in making the service reliable and comfortable.`,
  },
]
