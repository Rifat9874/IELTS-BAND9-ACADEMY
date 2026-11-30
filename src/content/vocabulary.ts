import type { VocabEntry } from './schema'

type Extra = Pick<VocabEntry, 'collocations' | 'synonyms' | 'forms'>
const v = (
  word: string,
  pos: string,
  level: VocabEntry['level'],
  topic: string,
  meaning: string,
  bn: string,
  example: string,
  extra: Extra = {},
): VocabEntry => ({ id: `v-${word.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, word, pos, level, topic, meaning, bn, example, ...extra })

export const VOCAB_TOPICS = [
  'everyday', 'education', 'environment', 'technology', 'health', 'science', 'business',
  'employment', 'society', 'government', 'culture', 'transportation', 'travel', 'economics',
] as const

/**
 * Original vocabulary set. Synonyms are only listed when they are genuinely interchangeable
 * in common academic contexts.
 */
export const vocabulary: VocabEntry[] = [
  // Everyday — beginner
  v('neighbour', 'noun', 'beginner', 'everyday', 'a person who lives next to or near you', 'প্রতিবেশী', 'Our neighbour helped us carry the furniture.', { forms: ['neighbourhood (n)'] }),
  v('busy', 'adjective', 'beginner', 'everyday', 'having a lot to do; full of activity', 'ব্যস্ত', 'The market is always busy on Friday mornings.', { collocations: ['a busy road', 'busy schedule'] }),
  v('cheap', 'adjective', 'beginner', 'everyday', 'low in price', 'সস্তা', 'Street food in Dhaka is cheap and tasty.', { synonyms: ['inexpensive'] }),
  v('weekend', 'noun', 'beginner', 'everyday', 'Saturday and Sunday, or the days you do not work', 'সাপ্তাহিক ছুটি', 'What do you usually do at the weekend?'),
  v('favourite', 'adjective', 'beginner', 'everyday', 'liked more than others of the same kind', 'প্রিয়', 'My favourite subject is mathematics.'),
  v('borrow', 'verb', 'beginner', 'everyday', 'to take something and promise to return it', 'ধার নেওয়া', 'Can I borrow your pen for a minute?', { collocations: ['borrow money from'] }),
  v('crowded', 'adjective', 'beginner', 'everyday', 'full of people', 'ভিড়ে ঠাসা', 'The bus was so crowded that I had to stand.'),
  v('hometown', 'noun', 'beginner', 'everyday', 'the town or city where you were born or grew up', 'নিজের শহর / জন্মস্থান', 'My hometown is famous for its tea gardens.'),

  // Education
  v('curriculum', 'noun', 'academic', 'education', 'the subjects taught in a school or course', 'পাঠ্যক্রম', 'Coding has been added to the national curriculum.', { forms: ['curricula (pl)'] }),
  v('tuition', 'noun', 'intermediate', 'education', 'teaching, or the money paid for it', 'শিক্ষাদান; টিউশন ফি', 'Tuition fees at private universities have risen.', { collocations: ['tuition fees', 'private tuition'] }),
  v('literacy', 'noun', 'academic', 'education', 'the ability to read and write', 'সাক্ষরতা', 'Adult literacy rates have improved significantly.', { forms: ['literate (adj)', 'illiterate (adj)'] }),
  v('assessment', 'noun', 'academic', 'education', 'the process of judging ability or quality', 'মূল্যায়ন', 'Continuous assessment reduces exam pressure.', { forms: ['assess (v)'] }),
  v('rote learning', 'noun phrase', 'advanced', 'education', 'learning by repetition rather than understanding', 'মুখস্থবিদ্যা', 'Critics argue that rote learning discourages creativity.'),

  // Environment
  v('emission', 'noun', 'academic', 'environment', 'gas or other substance released into the air', 'নির্গমন', 'Carbon emissions from vehicles are a major concern.', { collocations: ['reduce emissions', 'greenhouse gas emissions'], forms: ['emit (v)'] }),
  v('renewable', 'adjective', 'intermediate', 'environment', 'able to be replaced naturally, such as solar or wind energy', 'নবায়নযোগ্য', 'Bangladesh is expanding renewable energy in rural areas.', { collocations: ['renewable energy', 'renewable resources'] }),
  v('deforestation', 'noun', 'academic', 'environment', 'cutting down large areas of forest', 'বন উজাড়', 'Deforestation increases the risk of landslides.'),
  v('biodiversity', 'noun', 'advanced', 'environment', 'the variety of plants and animals in an area', 'জীববৈচিত্র্য', 'The Sundarbans has remarkable biodiversity.'),
  v('sustainable', 'adjective', 'academic', 'environment', 'able to continue without damaging the environment', 'টেকসই', 'Cities need sustainable transport systems.', { forms: ['sustainability (n)'] }),

  // Technology
  v('innovation', 'noun', 'academic', 'technology', 'a new idea, method or product', 'উদ্ভাবন', 'Mobile banking is an innovation that changed rural life.', { forms: ['innovate (v)', 'innovative (adj)'] }),
  v('device', 'noun', 'intermediate', 'technology', 'a machine or tool made for a purpose', 'যন্ত্র / ডিভাইস', 'Most students own at least one digital device.'),
  v('automation', 'noun', 'academic', 'technology', 'the use of machines to do work previously done by people', 'স্বয়ংক্রিয়করণ', 'Automation may replace some factory jobs.', { forms: ['automate (v)', 'automated (adj)'] }),
  v('privacy', 'noun', 'intermediate', 'technology', 'the right to keep personal information to yourself', 'গোপনীয়তা', 'Social media raises serious privacy concerns.', { forms: ['private (adj)'] }),
  v('obsolete', 'adjective', 'advanced', 'technology', 'no longer used because something newer exists', 'অপ্রচলিত / সেকেলে', 'Fax machines have become largely obsolete.', { synonyms: ['outdated'] }),

  // Health
  v('sedentary', 'adjective', 'advanced', 'health', 'involving a lot of sitting and little exercise', 'বসে-থাকা / নিষ্ক্রিয়', 'A sedentary lifestyle increases the risk of heart disease.', { collocations: ['sedentary lifestyle', 'sedentary job'] }),
  v('nutrition', 'noun', 'academic', 'health', 'the process of getting the food needed for health', 'পুষ্টি', 'Good nutrition is vital in early childhood.', { forms: ['nutritious (adj)', 'nutritional (adj)'] }),
  v('obesity', 'noun', 'academic', 'health', 'the condition of being very overweight', 'স্থূলতা', 'Childhood obesity is rising in many cities.', { forms: ['obese (adj)'] }),
  v('prevention', 'noun', 'intermediate', 'health', 'stopping something bad from happening', 'প্রতিরোধ', 'Prevention is cheaper than treatment.', { forms: ['prevent (v)', 'preventive (adj)'] }),
  v('life expectancy', 'noun phrase', 'academic', 'health', 'the average number of years a person is expected to live', 'গড় আয়ু', 'Life expectancy in Bangladesh has risen over recent decades.'),

  // Science
  v('hypothesis', 'noun', 'academic', 'science', 'an idea that is tested by experiment', 'অনুমান / প্রকল্প', 'The researchers tested their hypothesis on 200 volunteers.', { forms: ['hypotheses (pl)'] }),
  v('evidence', 'noun', 'academic', 'science', 'facts or signs that show something is true', 'প্রমাণ', 'There is strong evidence that exercise improves memory.', { collocations: ['provide evidence', 'scientific evidence'] }),
  v('breakthrough', 'noun', 'advanced', 'science', 'an important new discovery', 'যুগান্তকারী আবিষ্কার', 'The vaccine was a major medical breakthrough.'),
  v('conduct', 'verb', 'academic', 'science', 'to organise and carry out (research, a survey)', 'পরিচালনা করা', 'Scientists conducted a survey of 5,000 households.', { collocations: ['conduct research', 'conduct an experiment'] }),

  // Business
  v('revenue', 'noun', 'academic', 'business', 'money a company receives from sales', 'রাজস্ব / আয়', 'The company\'s revenue doubled in five years.', { collocations: ['generate revenue'] }),
  v('entrepreneur', 'noun', 'intermediate', 'business', 'a person who starts a business', 'উদ্যোক্তা', 'Young entrepreneurs are using social media to sell products.', { forms: ['entrepreneurship (n)'] }),
  v('consumer', 'noun', 'academic', 'business', 'a person who buys goods or services', 'ভোক্তা', 'Consumers increasingly shop online.', { forms: ['consume (v)', 'consumption (n)'] }),
  v('competitive', 'adjective', 'intermediate', 'business', 'trying hard to be better than others; offering good value', 'প্রতিযোগিতামূলক', 'The garment industry is highly competitive.', { forms: ['compete (v)', 'competition (n)'] }),

  // Employment
  v('workforce', 'noun', 'academic', 'employment', 'all the people who work in a country, industry or company', 'কর্মীবাহিনী / শ্রমশক্তি', 'Women make up a large share of the garment workforce.'),
  v('unemployment', 'noun', 'intermediate', 'employment', 'the state of not having a job', 'বেকারত্ব', 'Youth unemployment is a challenge for many countries.', { collocations: ['unemployment rate'] }),
  v('qualification', 'noun', 'intermediate', 'employment', 'an official record that you have passed an exam or course', 'যোগ্যতা / সনদ', 'Many jobs require a university qualification.', { forms: ['qualify (v)', 'qualified (adj)'] }),
  v('flexible', 'adjective', 'intermediate', 'employment', 'able to change easily', 'নমনীয়', 'Flexible working hours help parents.', { collocations: ['flexible hours', 'flexible working'] }),
  v('promotion', 'noun', 'intermediate', 'employment', 'a move to a higher position at work', 'পদোন্নতি', 'She received a promotion after two years.'),

  // Society
  v('urbanisation', 'noun', 'academic', 'society', 'the movement of people from rural areas to cities', 'নগরায়ণ', 'Rapid urbanisation has put pressure on housing.', { forms: ['urban (adj)'] }),
  v('inequality', 'noun', 'academic', 'society', 'an unfair difference between groups', 'বৈষম্য', 'Income inequality has widened in some regions.'),
  v('community', 'noun', 'intermediate', 'society', 'people living in one area or sharing interests', 'সম্প্রদায় / সমাজ', 'Community libraries encourage reading.'),
  v('elderly', 'adjective', 'intermediate', 'society', 'old (a polite word)', 'বয়স্ক', 'Many elderly people live with their children.', { collocations: ['elderly people', 'care for the elderly'] }),

  // Government
  v('legislation', 'noun', 'academic', 'government', 'a law or set of laws', 'আইন / আইন প্রণয়ন', 'New legislation bans single-use plastic bags.', { forms: ['legislate (v)'] }),
  v('policy', 'noun', 'academic', 'government', 'a plan of action agreed by a government or organisation', 'নীতি', 'The government introduced a new education policy.'),
  v('subsidy', 'noun', 'advanced', 'government', 'money a government pays to reduce costs', 'ভর্তুকি', 'Fuel subsidies are expensive for governments.', { forms: ['subsidise (v)'] }),
  v('infrastructure', 'noun', 'academic', 'government', 'basic systems such as roads, power and water', 'অবকাঠামো', 'Investment in infrastructure creates jobs.'),

  // Culture
  v('heritage', 'noun', 'academic', 'culture', 'traditions and buildings passed down from the past', 'ঐতিহ্য', 'Old Dhaka is rich in cultural heritage.', { collocations: ['cultural heritage', 'heritage site'] }),
  v('tradition', 'noun', 'intermediate', 'culture', 'a custom that has existed for a long time', 'প্রথা / ঐতিহ্য', 'Pohela Boishakh is celebrated with many traditions.', { forms: ['traditional (adj)'] }),
  v('globalisation', 'noun', 'academic', 'culture', 'the process of the world becoming more connected', 'বিশ্বায়ন', 'Globalisation has spread fast food around the world.'),
  v('diverse', 'adjective', 'academic', 'culture', 'including many different types', 'বৈচিত্র্যময়', 'London has a diverse population.', { forms: ['diversity (n)'] }),

  // Transportation
  v('congestion', 'noun', 'academic', 'transportation', 'too much traffic, causing delays', 'যানজট', 'Traffic congestion costs the city millions of working hours.', { collocations: ['traffic congestion', 'reduce congestion'] }),
  v('commute', 'verb / noun', 'intermediate', 'transportation', 'to travel regularly between home and work', 'নিয়মিত যাতায়াত করা', 'Many people commute two hours a day.', { forms: ['commuter (n)'] }),
  v('pedestrian', 'noun', 'intermediate', 'transportation', 'a person walking, not in a vehicle', 'পথচারী', 'Wider footpaths make streets safer for pedestrians.'),
  v('public transport', 'noun phrase', 'intermediate', 'transportation', 'buses, trains and other shared transport', 'গণপরিবহন', 'The metro rail has improved public transport in Dhaka.'),

  // Travel
  v('destination', 'noun', 'intermediate', 'travel', 'the place someone is going to', 'গন্তব্য', 'Sylhet is a popular tourist destination.'),
  v('itinerary', 'noun', 'advanced', 'travel', 'a planned route or list of places to visit', 'ভ্রমণসূচি', 'Our itinerary includes three national parks.'),
  v('accommodation', 'noun', 'intermediate', 'travel', 'a place to live or stay', 'থাকার ব্যবস্থা', 'Student accommodation near the campus is expensive.', { collocations: ['find accommodation'] }),

  // Economics
  v('inflation', 'noun', 'academic', 'economics', 'a general rise in prices', 'মুদ্রাস্ফীতি', 'High inflation reduces people\'s purchasing power.', { collocations: ['inflation rate'] }),
  v('export', 'verb / noun', 'intermediate', 'economics', 'to sell goods to another country', 'রপ্তানি (করা)', 'Bangladesh exports large quantities of clothing.', { forms: ['exporter (n)'] }),
  v('remittance', 'noun', 'advanced', 'economics', 'money sent home by people working abroad', 'প্রবাসী আয় / রেমিট্যান্স', 'Remittances support millions of families.'),
  v('fluctuate', 'verb', 'academic', 'economics', 'to rise and fall irregularly', 'ওঠানামা করা', 'Rice prices fluctuated throughout the year.', { forms: ['fluctuation (n)'] }),
  v('decline', 'verb / noun', 'academic', 'economics', 'to become smaller or worse; a decrease', 'হ্রাস (পাওয়া)', 'Sales declined steadily after 2018.', { synonyms: ['decrease', 'fall'] }),
]
