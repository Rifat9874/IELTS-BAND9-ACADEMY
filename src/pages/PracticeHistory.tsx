import { useLiveQuery } from 'dexie-react-hooks'
import { History } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { EmptyState } from '@/components/common/EmptyState'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/i18n'
import { db } from '@/lib/db'
import { formatSeconds } from '@/lib/utils'

export function PracticeHistory() {
  const { t, n, lang } = useI18n()
  const attempts = useLiveQuery(() => db.attempts.orderBy('createdAt').reverse().limit(300).toArray(), [])
  return (
    <Container className="max-w-5xl">
      <PageHeader title={t('history.title')} subtitle={t('history.subtitle')} crumbs={[{ label: t('nav.history') }]} />
      {attempts && attempts.length === 0 && <EmptyState icon={History} title={t('history.empty')} />}
      {attempts && attempts.length > 0 && (
        <div className="overflow-x-auto rounded-[var(--radius-panel)] border border-border bg-surface">
          <table className="w-full text-sm">
            <thead className="bg-surface-2 text-left">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">{t('common.date')}</th>
                <th scope="col" className="px-4 py-3 font-medium">{t('history.title2')}</th>
                <th scope="col" className="px-4 py-3 font-medium">{t('history.type')}</th>
                <th scope="col" className="px-4 py-3 font-medium">{t('history.mode')}</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">{t('history.score')}</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((a) => (
                <tr key={a.id} className="border-t border-border" data-testid="history-row">
                  <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">{new Date(a.createdAt).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</td>
                  <td className="px-4 py-3 font-medium">{a.title}</td>
                  <td className="px-4 py-3"><Badge variant="outline">{a.kind}</Badge></td>
                  <td className="px-4 py-3">{a.mode === 'exam' ? t('common.examMode') : t('common.practiceMode')}{a.durationSec ? ` · ${formatSeconds(a.durationSec)}` : ''}</td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    <span className="font-semibold">{n(a.points)}/{n(a.total)}</span> <span className="text-muted-foreground">({n(a.percent)}%)</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Container>
  )
}
