import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Bookmark, Trash2 } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { EmptyState } from '@/components/common/EmptyState'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { db } from '@/lib/db'
import { getLesson } from '@/content'

export function Bookmarks() {
  const { t, l } = useI18n()
  const list = useLiveQuery(() => db.bookmarks.orderBy('createdAt').reverse().toArray(), [])
  if (!list) return null
  return (
    <Container className="max-w-3xl">
      <PageHeader title={t('bookmarks.title')} crumbs={[{ label: t('nav.bookmarks') }]} />
      {list.length === 0 ? (
        <EmptyState icon={Bookmark} title={t('bookmarks.empty')} />
      ) : (
        <ul className="divide-y divide-border rounded-[var(--radius-panel)] border border-border bg-surface">
          {list.map((b) => {
            const lesson = b.kind === 'lesson' ? getLesson(b.refId) : undefined
            return (
              <li key={b.id} className="flex items-center gap-3 px-4 py-3">
                <Badge variant="outline">{b.kind}</Badge>
                <Link to={b.href} className="flex-1 font-medium hover:underline">{lesson ? l(lesson.title) : b.title}</Link>
                <Button variant="ghost" size="icon" onClick={() => db.bookmarks.delete(b.id)} aria-label={`${t('common.delete')}: ${b.title}`}><Trash2 /></Button>
              </li>
            )
          })}
        </ul>
      )}
    </Container>
  )
}
