import type { Localized } from './schema'

/** The full Grammar Academy syllabus. Topics without a lessonId are shown as "coming soon" — never as complete. */
export const grammarTopics: Array<{ id: string; title: Localized; level: string; lessonId?: string }> = [
  { id: 'parts-of-speech', title: { en: 'Parts of speech', bn: 'পদ প্রকরণ' }, level: 'A1', lessonId: 'f-word-order' },
  { id: 'nouns', title: { en: 'Nouns: countable and uncountable', bn: 'বিশেষ্য: গণনীয় ও অগণনীয়' }, level: 'A1', lessonId: 'g-subject-verb' },
  { id: 'pronouns', title: { en: 'Pronouns', bn: 'সর্বনাম' }, level: 'A1', lessonId: 'f-pronouns-be' },
  { id: 'verbs-be', title: { en: 'Verbs and "to be"', bn: 'ক্রিয়া ও "to be"' }, level: 'A1', lessonId: 'f-pronouns-be' },
  { id: 'articles', title: { en: 'Articles', bn: 'আর্টিকেল' }, level: 'A1', lessonId: 'f-articles' },
  { id: 'present-simple', title: { en: 'Present simple', bn: 'সাধারণ বর্তমান কাল' }, level: 'A1', lessonId: 'f-present-simple' },
  { id: 'questions', title: { en: 'Questions', bn: 'প্রশ্নবাক্য' }, level: 'A1', lessonId: 'f-questions' },
  { id: 'past-simple', title: { en: 'Past simple', bn: 'সাধারণ অতীত কাল' }, level: 'A2', lessonId: 'g-past-simple' },
  { id: 'prepositions', title: { en: 'Prepositions of time and place', bn: 'সময় ও স্থানের preposition' }, level: 'A2', lessonId: 'g-prepositions' },
  { id: 'adjectives-adverbs', title: { en: 'Adjectives and adverbs', bn: 'বিশেষণ ও ক্রিয়া-বিশেষণ' }, level: 'A2' },
  { id: 'future-forms', title: { en: 'Future forms', bn: 'ভবিষ্যৎ কালের রূপ' }, level: 'A2' },
  { id: 'present-perfect', title: { en: 'Perfect forms', bn: 'Perfect কাল' }, level: 'B1', lessonId: 'g-present-perfect' },
  { id: 'continuous', title: { en: 'Continuous forms', bn: 'Continuous কাল' }, level: 'B1' },
  { id: 'subject-verb', title: { en: 'Subject–verb agreement', bn: 'কর্তা-ক্রিয়ার মিল' }, level: 'B1', lessonId: 'g-subject-verb' },
  { id: 'modals', title: { en: 'Modal verbs', bn: 'Modal ক্রিয়া' }, level: 'B1' },
  { id: 'passive', title: { en: 'Active and passive voice', bn: 'কর্তৃবাচ্য ও কর্মবাচ্য' }, level: 'B2', lessonId: 'g-passive' },
  { id: 'conditionals', title: { en: 'Conditionals', bn: 'শর্তবাচক বাক্য' }, level: 'B2', lessonId: 'g-conditionals' },
  { id: 'relative-clauses', title: { en: 'Relative clauses', bn: 'Relative clause' }, level: 'B2', lessonId: 'g-relative-clauses' },
  { id: 'conjunctions', title: { en: 'Conjunctions and linking words', bn: 'সংযোজক ও সংযোগ-শব্দ' }, level: 'B2' },
  { id: 'punctuation', title: { en: 'Punctuation', bn: 'যতিচিহ্ন' }, level: 'B2' },
  { id: 'advanced-structures', title: { en: 'Advanced sentence structures', bn: 'উচ্চতর বাক্য গঠন' }, level: 'C1' },
  { id: 'ielts-mistakes', title: { en: 'Common IELTS grammar mistakes', bn: 'IELTS-এর সাধারণ গ্রামার ভুল' }, level: 'B1–C1', lessonId: 'g-subject-verb' },
]
