/** Simple Leitner-style spaced repetition for vocabulary flashcards. */
export type CardStatus = 'new' | 'learning' | 'known' | 'difficult'

export interface CardState {
  id: string
  box: number
  status: CardStatus
  /** Epoch ms when the card is next due. */
  due: number
  favorite: boolean
  reviews: number
  updatedAt: number
}

export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30] as const
const DAY = 86_400_000

export function newCard(id: string, now = Date.now()): CardState {
  return { id, box: 0, status: 'new', due: now, favorite: false, reviews: 0, updatedAt: now }
}

export function review(card: CardState, grade: 'known' | 'learning' | 'difficult', now = Date.now()): CardState {
  let box = card.box
  if (grade === 'known') box = Math.min(box + 1, INTERVAL_DAYS.length - 1)
  else if (grade === 'learning') box = Math.max(1, Math.min(box, 2))
  else box = 0
  const days = grade === 'difficult' ? 0 : INTERVAL_DAYS[box] ?? 1
  // "Difficult" cards come back in 10 minutes in the same session.
  const due = grade === 'difficult' ? now + 10 * 60_000 : now + days * DAY
  return { ...card, box, status: grade, due, reviews: card.reviews + 1, updatedAt: now }
}

export function isDue(card: CardState | undefined, now = Date.now()): boolean {
  return !card || card.due <= now
}
