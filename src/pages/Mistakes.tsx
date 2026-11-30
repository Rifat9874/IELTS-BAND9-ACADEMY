import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { CheckCircle2, NotebookPen, Trash2 } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { EmptyState } from '@/components/common/EmptyState'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Segmented } from '@/components/ui/segmented'
import { useI18n } from '@/i18n'
import { db, type MistakeEntry } from '@/lib/db'
import { getLesson, getMock } from '@/content'

function practiceHref(m: MistakeEntry): string | null {
  if (m.source === 'lesson') return `/lessons/${m.refId}`
  if (m.source === 'reading') return `/reading/${m.refId}`
  if (m.source === 'listening') return `/listening/${m.refId}`
  if (m.source === 'mock') return getMock(m.refId) ? `/mock-tests/${m.refId}` : null
  if (m.source === 'diagnostic') return '/diagnostic'
  if (m.source === 'vocab') return '/vocabulary'
  return null
}

export function Mistakes() {
  const { t, l, n, lang } = useI18n()
  const [tab, setTab] = useState<'open' | 'resolved'>('open')
  const all = useLiveQuery(() => db.mistakes.orderBy('createdAt').reverse().toArray(), [])
  if (!all) return null
  const list = all.filter((m) => (tab === 'open' ? !m.resolved : m.resolved))
  return (
    <Container className="max-w-4xl">
      <PageHeader title={t('mistakes.title')} subtitle={t('mistakes.subtitle')} crumbs={[{ label: t('nav.mistakes') }]} />
      <Segmented
        label={t('mistakes.title')}
        value={tab}
        onChange={setTab}
        options={[
          { value: 'open', label: `${t('mistakes.open')} (${n(all.filter((m) => !m.resolved).length)})` },
          { value: 'resolved', label: `${t('mistakes.resolved')} (${n(all.filter((m) => m.resolved).length)})` },
        ]}
      />
      <div className="mt-6">
        {list.length === 0 ? (
          <EmptyState icon={NotebookPen} title={t('mistakes.empty')} />
        ) : (
          <ul className="flex flex-col gap-3">
            {list.map((m) => {
              const href = practiceHref(m)
              const lesson = m.source === 'lesson' ? getLesson(m.refId) : undefined
              return (
                <li key={m.id} className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <Badge variant="outline">{m.source}</Badge>
                    <span className="text-muted-foreground">{lesson ? l(lesson.title) : m.refId}</span>
                    {m.timesWrong > 1 && <Badge variant="danger">{t('mistakes.times', { n: m.timesWrong })}</Badge>}
                  </div>
                  <p className="mt-2 font-medium">{m.prompt}</p>
                  <p className="mt-2 text-sm"><span className="text-muted-foreground">{t('common.yourAnswer')}:</span> <span className="text-danger">{m.given}</span></p>
                  <p className="text-sm"><span className="text-muted-foreground">{t('common.correctAnswer')}:</span> <strong>{m.expected}</strong></p>
                  <p className="mt-2 text-sm text-muted-foreground" lang={lang === 'bn' && m.explanationBn ? 'bn' : 'en'}>{lang === 'bn' && m.explanationBn ? m.explanationBn : m.explanation}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {href && <Button asChild size="sm" variant="outline"><Link to={href}>{t('mistakes.practice')}</Link></Button>}
                    {!m.resolved && <Button size="sm" variant="ghost" onClick={() => db.mistakes.update(m.id, { resolved: true })}><CheckCircle2 /> {t('mistakes.markResolved')}</Button>}
                    <Button size="sm" variant="ghost" onClick={() => db.mistakes.delete(m.id)} aria-label={`${t('common.delete')}: ${m.prompt}`}><Trash2 /></Button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </Container>
  )
}
