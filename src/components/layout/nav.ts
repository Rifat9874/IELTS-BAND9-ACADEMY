import {
  BarChart3, BookA, BookOpen, Bookmark, Calculator, CalendarCheck, ClipboardCheck, Compass, FileQuestion,
  GraduationCap, Headphones, History, Info, Library, LayoutDashboard, Map, Mic, NotebookPen, PenLine,
  Settings, SpellCheck, Target, Timer, type LucideIcon,
} from 'lucide-react'
import type { TranslationKey } from '@/i18n'

export interface NavItem {
  href: string
  key: TranslationKey
  icon: LucideIcon
}
export interface NavGroup {
  key: TranslationKey
  items: NavItem[]
}

export const NAV_GROUPS: NavGroup[] = [
  {
    key: 'nav.learn',
    items: [
      { href: '/roadmap', key: 'nav.roadmap', icon: Map },
      { href: '/courses', key: 'nav.courses', icon: GraduationCap },
      { href: '/grammar', key: 'nav.grammar', icon: SpellCheck },
      { href: '/vocabulary', key: 'nav.vocabulary', icon: BookA },
      { href: '/diagnostic', key: 'nav.diagnostic', icon: Target },
    ],
  },
  {
    key: 'nav.practice',
    items: [
      { href: '/listening', key: 'nav.listening', icon: Headphones },
      { href: '/reading', key: 'nav.reading', icon: BookOpen },
      { href: '/writing', key: 'nav.writing', icon: PenLine },
      { href: '/speaking', key: 'nav.speaking', icon: Mic },
      { href: '/mock-tests', key: 'nav.mockTests', icon: Timer },
      { href: '/band-calculator', key: 'nav.bandCalculator', icon: Calculator },
    ],
  },
  {
    key: 'nav.plan',
    items: [
      { href: '/dashboard', key: 'nav.dashboard', icon: LayoutDashboard },
      { href: '/study-planner', key: 'nav.planner', icon: CalendarCheck },
      { href: '/progress', key: 'nav.progress', icon: BarChart3 },
      { href: '/practice-history', key: 'nav.history', icon: History },
      { href: '/mistakes', key: 'nav.mistakes', icon: NotebookPen },
      { href: '/bookmarks', key: 'nav.bookmarks', icon: Bookmark },
    ],
  },
  {
    key: 'nav.info',
    items: [
      { href: '/ielts-guide', key: 'nav.guide', icon: Compass },
      { href: '/band-scores', key: 'nav.bandScores', icon: ClipboardCheck },
      { href: '/resources', key: 'nav.resources', icon: Library },
      { href: '/faq', key: 'nav.faq', icon: FileQuestion },
      { href: '/about', key: 'nav.about', icon: Info },
    ],
  },
]

export const SETTINGS_ITEM: NavItem = { href: '/settings', key: 'nav.settings', icon: Settings }

/** Static pages for global search. */
export const SEARCH_PAGES: Array<{ key: TranslationKey; href: string; keywords: string }> = [
  ...NAV_GROUPS.flatMap((g) => g.items.map((i) => ({ key: i.key, href: i.href, keywords: i.href.replace(/[/-]/g, ' ') }))),
  { key: 'nav.settings', href: '/settings', keywords: 'settings language theme export import backup erase data' },
  { key: 'nav.privacy', href: '/privacy', keywords: 'privacy data storage' },
  { key: 'nav.disclaimer', href: '/disclaimer', keywords: 'disclaimer official affiliation' },
  { key: 'nav.onboarding', href: '/onboarding', keywords: 'start setup profile target band' },
]
