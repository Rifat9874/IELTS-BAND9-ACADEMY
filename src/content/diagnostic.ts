import type { Question } from './schema'

/**
 * A short placement check (15 questions, increasing difficulty). It suggests a starting stage only.
 * It is not a CEFR certificate and does not predict an IELTS band.
 */
export const diagnosticQuestions: Array<Question & { type: 'mcq'; level: number }> = [
  { level: 0, id: 'd-01', type: 'mcq', prompt: 'My name ___ Sara.', options: ['am', 'is', 'are', 'be'], answer: 1, explanation: { en: '"My name" = it → is.', bn: '"My name" = it → is।' } },
  { level: 0, id: 'd-02', type: 'mcq', prompt: 'I have ___ apple.', options: ['a', 'an', 'two', 'the some'], answer: 1, explanation: { en: '"Apple" starts with a vowel sound → an.', bn: '"Apple" স্বরধ্বনি দিয়ে শুরু → an।' } },
  { level: 0, id: 'd-03', type: 'mcq', prompt: 'She ___ to school every day.', options: ['go', 'goes', 'going', 'gone'], answer: 1, explanation: { en: 'She + verb-s (present simple).', bn: 'She + ক্রিয়া-s (present simple)।' } },
  { level: 1, id: 'd-04', type: 'mcq', prompt: 'We ___ football yesterday.', options: ['play', 'plays', 'played', 'have played'], answer: 2, explanation: { en: '"Yesterday" → past simple.', bn: '"Yesterday" → past simple।' } },
  { level: 1, id: 'd-05', type: 'mcq', prompt: 'The meeting is ___ Monday.', options: ['in', 'at', 'on', 'by'], answer: 2, explanation: { en: 'Days take "on".', bn: 'দিনের আগে "on"।' } },
  { level: 1, id: 'd-06', type: 'mcq', prompt: 'Choose the word that means "not expensive".', options: ['busy', 'cheap', 'crowded', 'heavy'], answer: 1, explanation: { en: '"Cheap" = low in price.', bn: '"Cheap" = কম দামি।' } },
  { level: 2, id: 'd-07', type: 'mcq', prompt: 'I ___ in this city since 2020.', options: ['live', 'lived', 'have lived', 'am living'], answer: 2, explanation: { en: '"Since" + continuing situation → present perfect.', bn: '"Since" + চলমান অবস্থা → present perfect।' } },
  { level: 2, id: 'd-08', type: 'mcq', prompt: 'If it rains tomorrow, we ___ the match.', options: ['cancel', 'will cancel', 'would cancel', 'cancelled'], answer: 1, explanation: { en: 'First conditional: if + present, will + verb.', bn: 'First conditional: if + present, will + ক্রিয়া।' } },
  { level: 2, id: 'd-09', type: 'mcq', prompt: 'The number of students ___ increased.', options: ['have', 'has', 'are', 'were'], answer: 1, explanation: { en: '"The number" is singular.', bn: '"The number" একবচন।' } },
  { level: 3, id: 'd-10', type: 'mcq', prompt: 'The bridge ___ in 2022.', options: ['opened by', 'was opened', 'has opened', 'is opening'], answer: 1, explanation: { en: 'Past passive: was + past participle.', bn: 'অতীত passive: was + past participle।' } },
  { level: 3, id: 'd-11', type: 'mcq', prompt: 'Which word best replaces "go up" in academic writing?', options: ['jump', 'increase', 'climb up high', 'get bigger'], answer: 1, explanation: { en: '"Increase" is the precise academic choice.', bn: '"Increase" সঠিক একাডেমিক শব্দ।' } },
  { level: 3, id: 'd-12', type: 'mcq', prompt: 'Dhaka, ___ is the capital, has a population of millions.', options: ['that', 'which', 'who', 'where'], answer: 1, explanation: { en: 'Non-defining clause about a thing → which.', bn: 'বস্তু সম্পর্কে non-defining clause → which।' } },
  { level: 4, id: 'd-13', type: 'mcq', prompt: 'If she had left earlier, she ___ the train.', options: ['would catch', 'will catch', 'would have caught', 'had caught'], answer: 2, explanation: { en: 'Third conditional: would have + past participle.', bn: 'Third conditional: would have + past participle।' } },
  { level: 4, id: 'd-14', type: 'mcq', prompt: '"The policy had a detrimental effect." "Detrimental" means…', options: ['harmful', 'helpful', 'temporary', 'unexpected'], answer: 0, explanation: { en: '"Detrimental" = causing harm.', bn: '"Detrimental" = ক্ষতিকর।' } },
  { level: 5, id: 'd-15', type: 'mcq', prompt: 'Choose the most natural and precise sentence.', options: ['Not only the cost rose, but also the quality fell.', 'Not only did the cost rise, but the quality also fell.', 'Not only the cost did rise, but also quality falls.', 'Not only rose the cost, the quality fell also.'], answer: 1, explanation: { en: '"Not only" at the start needs inversion: "Not only did the cost rise…".', bn: 'শুরুতে "Not only" থাকলে inversion হয়: "Not only did the cost rise…"।' } },
]

/** Deterministic placement: number of correct answers → suggested starting stage. */
export function placementStage(correct: number): number {
  if (correct <= 3) return 0
  if (correct <= 6) return 1
  if (correct <= 9) return 2
  if (correct <= 11) return 3
  if (correct <= 13) return 4
  return 5
}
