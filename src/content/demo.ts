import type { Question } from './schema'

/** Three sample questions for the homepage demo (validated with the rest of the library). */
export const demoQuestions: Question[] = [
  { id: 'demo-q1', type: 'fill', prompt: 'My father ___ (read) the newspaper every morning.', answers: ['reads'], explanation: { en: '"My father" = he → reads (present simple, third person -s).', bn: '"My father" = he → reads (present simple, তৃতীয় পুরুষে -s)।' } },
  { id: 'demo-q2', type: 'mcq', prompt: 'She ___ her IELTS test in March.', options: ['has taken', 'took', 'has took', 'takes'], answer: 1, explanation: { en: '"In March" is a finished time, so use the past simple.', bn: '"In March" শেষ হওয়া সময়, তাই past simple।' } },
  { id: 'demo-q3', type: 'tfng', instruction: { en: 'Passage: "The library opened in 1998 and was extended in 2010 to include a computer room."', bn: 'অনুচ্ছেদ: "The library opened in 1998 and was extended in 2010 to include a computer room."' }, prompt: 'The extension was paid for by the city council.', answer: 'NOT GIVEN', explanation: { en: 'The passage does not mention who paid, so the answer is NOT GIVEN.', bn: 'কে খরচ দিয়েছে তা অনুচ্ছেদে নেই, তাই উত্তর NOT GIVEN।' } },
]
