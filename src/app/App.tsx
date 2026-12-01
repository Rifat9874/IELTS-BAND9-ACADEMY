import { lazy } from 'react'
import { createBrowserRouter, createMemoryRouter, RouterProvider, type RouteObject } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { PreferencesProvider } from '@/i18n'
import { AppShell } from '@/components/layout/AppShell'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { Home } from '@/pages/Home'

// Every page except the homepage is code-split so the first load stays small.
const page = <T extends Record<string, unknown>>(loader: () => Promise<T>, name: keyof T) =>
  lazy(async () => ({ default: (await loader())[name] as React.ComponentType }))

const Dashboard = page(() => import('@/pages/Dashboard'), 'Dashboard')
const Onboarding = page(() => import('@/pages/Onboarding'), 'Onboarding')
const Diagnostic = page(() => import('@/pages/Diagnostic'), 'Diagnostic')
const Roadmap = page(() => import('@/pages/Roadmap'), 'Roadmap')
const Courses = page(() => import('@/pages/Courses'), 'Courses')
const CourseDetail = page(() => import('@/pages/Courses'), 'CourseDetail')
const LessonPage = page(() => import('@/pages/Lesson'), 'LessonPage')
const Grammar = page(() => import('@/pages/Grammar'), 'Grammar')
const Vocabulary = page(() => import('@/pages/Vocabulary'), 'Vocabulary')
const ListeningList = page(() => import('@/pages/Listening'), 'ListeningList')
const ListeningPractice = page(() => import('@/pages/Listening'), 'ListeningPractice')
const ReadingList = page(() => import('@/pages/Reading'), 'ReadingList')
const ReadingPractice = page(() => import('@/pages/Reading'), 'ReadingPractice')
const WritingList = page(() => import('@/pages/Writing'), 'WritingList')
const WritingStudio = page(() => import('@/pages/Writing'), 'WritingStudio')
const Speaking = page(() => import('@/pages/Speaking'), 'Speaking')
const ListeningTestPage = page(() => import('@/pages/tests/ListeningTest'), 'ListeningTestPage')
const ReadingTestPage = page(() => import('@/pages/tests/ReadingTest'), 'ReadingTestPage')
const WritingTestPage = page(() => import('@/pages/tests/WritingTest'), 'WritingTestPage')
const SpeakingTestPage = page(() => import('@/pages/tests/SpeakingTest'), 'SpeakingTestPage')
const MockTests = page(() => import('@/pages/MockTests'), 'MockTests')
const MockRunner = page(() => import('@/pages/MockTests'), 'MockRunner')
const PracticeHistory = page(() => import('@/pages/PracticeHistory'), 'PracticeHistory')
const BandCalculator = page(() => import('@/pages/BandCalculator'), 'BandCalculator')
const StudyPlanner = page(() => import('@/pages/StudyPlanner'), 'StudyPlanner')
const ProgressPage = page(() => import('@/pages/Progress'), 'ProgressPage')
const Mistakes = page(() => import('@/pages/Mistakes'), 'Mistakes')
const Bookmarks = page(() => import('@/pages/Bookmarks'), 'Bookmarks')
const Settings = page(() => import('@/pages/Settings'), 'Settings')
const Resources = page(() => import('@/pages/Resources'), 'Resources')
const Guide = page(() => import('@/pages/Guide'), 'Guide')
const BandScores = page(() => import('@/pages/Guide'), 'BandScores')
const About = page(() => import('@/pages/StaticPages'), 'About')
const Faq = page(() => import('@/pages/StaticPages'), 'Faq')
const Privacy = page(() => import('@/pages/StaticPages'), 'Privacy')
const Disclaimer = page(() => import('@/pages/StaticPages'), 'Disclaimer')
const NotFound = page(() => import('@/pages/StaticPages'), 'NotFound')

export const routes: RouteObject[] = [
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/ielts-guide', element: <Guide /> },
      { path: '/band-scores', element: <BandScores /> },
      { path: '/resources', element: <Resources /> },
      { path: '/faq', element: <Faq /> },
      { path: '/privacy', element: <Privacy /> },
      { path: '/disclaimer', element: <Disclaimer /> },
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/onboarding', element: <Onboarding /> },
      { path: '/diagnostic', element: <Diagnostic /> },
      { path: '/roadmap', element: <Roadmap /> },
      { path: '/courses', element: <Courses /> },
      { path: '/courses/:courseId', element: <CourseDetail /> },
      { path: '/lessons/:lessonId', element: <LessonPage /> },
      { path: '/grammar', element: <Grammar /> },
      { path: '/vocabulary', element: <Vocabulary /> },
      { path: '/listening', element: <ListeningList /> },
      { path: '/listening/:id', element: <ListeningPractice /> },
      { path: '/listening/test/:id', element: <ListeningTestPage /> },
      { path: '/reading/test/:id', element: <ReadingTestPage /> },
      { path: '/writing/test/:id', element: <WritingTestPage /> },
      { path: '/speaking/test/:id', element: <SpeakingTestPage /> },
      { path: '/reading', element: <ReadingList /> },
      { path: '/reading/:id', element: <ReadingPractice /> },
      { path: '/writing', element: <WritingList /> },
      { path: '/writing/:id', element: <WritingStudio /> },
      { path: '/speaking', element: <Speaking /> },
      { path: '/mock-tests', element: <MockTests /> },
      { path: '/mock-tests/:id', element: <MockRunner /> },
      { path: '/practice-history', element: <PracticeHistory /> },
      { path: '/band-calculator', element: <BandCalculator /> },
      { path: '/study-planner', element: <StudyPlanner /> },
      { path: '/progress', element: <ProgressPage /> },
      { path: '/mistakes', element: <Mistakes /> },
      { path: '/bookmarks', element: <Bookmarks /> },
      { path: '/settings', element: <Settings /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]

// Vercel serves history routes via the vercel.json rewrite. In-memory routing exists only for
// sandboxed static previews that cannot rewrite URLs (VITE_ROUTER=memory); it is never used on Vercel.
export const IS_SANDBOX_PREVIEW = import.meta.env.VITE_ROUTER === 'memory'
const router = IS_SANDBOX_PREVIEW ? createMemoryRouter(routes) : createBrowserRouter(routes)

export function App() {
  return (
    <ErrorBoundary>
      <PreferencesProvider>
        {IS_SANDBOX_PREVIEW && <PreviewBanner />}
        <RouterProvider router={router} />
        <SpeedInsights />
      </PreferencesProvider>
    </ErrorBoundary>
  )
}

function PreviewBanner() {
  return (
    <div className="bg-accent px-4 py-1.5 text-center text-xs text-accent-foreground" role="note">
      Preview build: microphone recording and file downloads are disabled in this preview window. They work on the deployed Vercel site.{' '}
      <span lang="bn">প্রিভিউ: এখানে রেকর্ডিং ও ডাউনলোড বন্ধ; Vercel-এ ডিপ্লয় করা সাইটে কাজ করবে।</span>
    </div>
  )
}
