import { z } from 'zod'

/**
 * Content schemas. Every piece of educational content is validated against these
 * schemas in tests (tests/unit/content.test.ts) so a broken answer key fails CI.
 */

export const Localized = z.object({ en: z.string().min(1), bn: z.string().min(1).optional() })
export type Localized = z.infer<typeof Localized>

const base = {
  id: z.string().regex(/^[a-z0-9-]+$/),
  /** Optional bilingual instruction shown above the prompt. */
  instruction: Localized.optional(),
  explanation: Localized,
  hint: Localized.optional(),
}

export const QuestionSchema = z.discriminatedUnion('type', [
  z.object({
    ...base,
    type: z.literal('mcq'),
    prompt: z.string().min(1),
    options: z.array(z.string().min(1)).min(2),
    answer: z.number().int().nonnegative(),
  }),
  z.object({ ...base, type: z.literal('tf'), prompt: z.string().min(1), answer: z.boolean() }),
  z.object({
    ...base,
    type: z.literal('tfng'),
    prompt: z.string().min(1),
    answer: z.enum(['TRUE', 'FALSE', 'NOT GIVEN']),
  }),
  z.object({
    ...base,
    type: z.literal('ynng'),
    prompt: z.string().min(1),
    answer: z.enum(['YES', 'NO', 'NOT GIVEN']),
  }),
  z.object({
    ...base,
    type: z.literal('fill'),
    /** Use ___ (three underscores) to mark the blank. */
    prompt: z.string().includes('___'),
    answers: z.array(z.string().min(1)).min(1),
    maxWords: z.number().int().positive().optional(),
  }),
  z.object({
    ...base,
    type: z.literal('short'),
    prompt: z.string().min(1),
    answers: z.array(z.string().min(1)).min(1),
    maxWords: z.number().int().positive().optional(),
  }),
  z.object({
    ...base,
    type: z.literal('correction'),
    prompt: z.string().min(1),
    answers: z.array(z.string().min(1)).min(1),
  }),
  z.object({
    ...base,
    type: z.literal('matching'),
    prompt: z.string().min(1),
    pairs: z.array(z.object({ left: z.string().min(1), right: z.string().min(1) })).min(2),
  }),
  z.object({
    ...base,
    type: z.literal('ordering'),
    prompt: z.string().min(1),
    /** Items in the CORRECT order. The UI shuffles them deterministically. */
    items: z.array(z.string().min(1)).min(2),
  }),
])
export type Question = z.infer<typeof QuestionSchema>
export type QuestionType = Question['type']

export const StageId = z.number().int().min(0).max(5)
export const Cefr = z.enum(['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'])
export type Cefr = z.infer<typeof Cefr>

export const LessonSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  courseId: z.string(),
  stage: StageId,
  cefr: Cefr,
  title: Localized,
  summary: Localized,
  minutes: z.number().int().positive(),
  objectives: z.array(Localized).min(1),
  prerequisites: z.array(z.string()),
  sections: z
    .array(
      z.object({
        heading: Localized,
        body: Localized,
        examples: z.array(z.object({ en: z.string(), bn: z.string().optional(), note: z.string().optional() })).optional(),
      }),
    )
    .min(1),
  mistakes: z.array(z.object({ wrong: z.string(), right: z.string(), note: Localized })),
  exercises: z.array(QuestionSchema).min(3),
  next: z.string().optional(),
  tags: z.array(z.string()),
})
export type Lesson = z.infer<typeof LessonSchema>

export const CourseSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: Localized,
  description: Localized,
  stage: StageId,
  skill: z.enum(['foundation', 'grammar', 'strategy']),
  lessonIds: z.array(z.string()).min(1),
})
export type Course = z.infer<typeof CourseSchema>

export const VocabSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  word: z.string().min(1),
  pos: z.string(),
  level: z.enum(['beginner', 'intermediate', 'advanced', 'academic']),
  topic: z.string(),
  meaning: z.string().min(1),
  bn: z.string().min(1),
  example: z.string().min(1),
  collocations: z.array(z.string()).optional(),
  synonyms: z.array(z.string()).optional(),
  forms: z.array(z.string()).optional(),
})
export type VocabEntry = z.infer<typeof VocabSchema>

export const ReadingSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  level: z.enum(['intermediate', 'upper-intermediate', 'advanced']),
  minutes: z.number().int().positive(),
  summary: Localized,
  /** Paragraphs labelled A, B, C… in order. */
  paragraphs: z.array(z.string().min(20)).min(3),
  groups: z
    .array(z.object({ title: z.string(), instruction: Localized, questions: z.array(QuestionSchema).min(1) }))
    .min(1),
})
export type ReadingPassage = z.infer<typeof ReadingSchema>

export const ListeningSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  part: z.number().int().min(1).max(4),
  level: z.enum(['elementary', 'intermediate', 'upper-intermediate']),
  context: Localized,
  /** Spoken lines. Audio is produced with the browser's speech synthesis and disclosed as such. */
  script: z.array(z.object({ speaker: z.string(), voice: z.enum(['a', 'b']), text: z.string().min(1) })).min(4),
  groups: z
    .array(z.object({ title: z.string(), instruction: Localized, questions: z.array(QuestionSchema).min(1) }))
    .min(1),
})
export type ListeningExercise = z.infer<typeof ListeningSchema>

const ChartSeries = z.object({ name: z.string(), values: z.array(z.number()) })
export const WritingTaskSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  task: z.union([z.literal(1), z.literal(2)]),
  kind: z.enum([
    'line',
    'bar',
    'pie',
    'table',
    'process',
    'agree-disagree',
    'discussion',
    'problem-solution',
    'advantages-disadvantages',
    'two-part',
  ]),
  prompt: z.string().min(20),
  minutes: z.number().int().positive(),
  minWords: z.number().int().positive(),
  chart: z
    .object({
      title: z.string(),
      unit: z.string(),
      categories: z.array(z.string()),
      series: z.array(ChartSeries),
    })
    .optional(),
  steps: z.array(z.string()).optional(),
  plan: z.array(Localized).min(2),
  usefulLanguage: z.array(z.string()).min(3),
  modelAnswer: z.string().optional(),
})
export type WritingTask = z.infer<typeof WritingTaskSchema>

export const SpeakingPromptSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  part: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  topic: z.string(),
  questions: z.array(z.string()).min(1),
  cueCard: z.object({ title: z.string(), points: z.array(z.string()).min(3), closing: z.string() }).optional(),
  tips: z.array(Localized).min(1),
  example: z.string().optional(),
})
export type SpeakingPrompt = z.infer<typeof SpeakingPromptSchema>

export const ResourceSchema = z.object({
  id: z.string(),
  title: z.string(),
  provider: z.string(),
  url: z.string().url().startsWith('https://'),
  skills: z.array(z.enum(['official', 'listening', 'reading', 'writing', 'speaking', 'grammar', 'vocabulary', 'pronunciation', 'scoring', 'exam-day'])),
  level: z.enum(['all', 'beginner', 'intermediate', 'advanced']),
  access: z.enum(['free', 'free-registration', 'mixed']),
  description: Localized,
  verified: z.string(),
})
export type Resource = z.infer<typeof ResourceSchema>

export const MockTestSchema = z.object({
  id: z.string(),
  title: z.string(),
  kind: z.literal('mini'),
  skill: z.enum(['reading', 'listening', 'writing']),
  ref: z.string(),
  minutes: z.number().int().positive(),
  description: Localized,
})
export type MockTest = z.infer<typeof MockTestSchema>
