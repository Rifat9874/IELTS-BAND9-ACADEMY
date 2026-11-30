import type { Course } from './schema'

export const courses: Course[] = [
  {
    id: 'foundation',
    title: { en: 'English Foundations', bn: 'ইংরেজির ভিত্তি' },
    description: { en: 'Start from zero: sounds, greetings, the verb "to be", articles, word order, the present simple, time and questions.', bn: 'শূন্য থেকে শুরু: উচ্চারণ, অভিবাদন, "to be", আর্টিকেল, শব্দক্রম, present simple, সময় ও প্রশ্ন।' },
    stage: 0,
    skill: 'foundation',
    lessonIds: ['f-alphabet-sounds', 'f-greetings', 'f-pronouns-be', 'f-articles', 'f-word-order', 'f-present-simple', 'f-time-numbers', 'f-questions'],
  },
  {
    id: 'grammar-essentials',
    title: { en: 'Grammar Essentials for IELTS', bn: 'IELTS-এর জন্য প্রয়োজনীয় গ্রামার' },
    description: { en: 'The grammar that most affects accuracy in IELTS Writing and Speaking, from the past simple to relative clauses.', bn: 'IELTS Writing ও Speaking-এ নির্ভুলতায় সবচেয়ে প্রভাব ফেলে এমন গ্রামার — past simple থেকে relative clause পর্যন্ত।' },
    stage: 1,
    skill: 'grammar',
    lessonIds: ['g-past-simple', 'g-prepositions', 'g-present-perfect', 'g-subject-verb', 'g-passive', 'g-conditionals', 'g-relative-clauses'],
  },
  {
    id: 'ielts-strategy',
    title: { en: 'IELTS Strategy', bn: 'IELTS কৌশল' },
    description: { en: 'Core exam techniques: paraphrasing, True/False/Not Given, Task 1 overviews and Task 2 structure.', bn: 'মূল পরীক্ষা-কৌশল: paraphrasing, True/False/Not Given, Task 1 ওভারভিউ ও Task 2 কাঠামো।' },
    stage: 3,
    skill: 'strategy',
    lessonIds: ['s-paraphrasing', 's-tfng', 's-task1-overview', 's-task2-structure'],
  },
]
