import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Download, Trash2, Upload } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/form'
import { useI18n, type TranslationKey } from '@/i18n'
import { db } from '@/lib/db'
import { eraseAllData, exportData, importData } from '@/lib/backup'

export function Settings() {
  const { t, prefs, setPrefs } = useI18n()
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<{ tone: 'info' | 'warning'; text: string } | null>(null)
  const [confirm, setConfirm] = useState<null | 'erase' | { file: string }>(null)
  const counts = useLiveQuery(async () => ({ a: await db.attempts.count(), l: await db.lessonProgress.filter((p) => p.completed).count(), d: await db.drafts.count(), m: await db.mistakes.count() }), [])

  const doExport = async () => {
    const data = await exportData()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `ielts-band9-academy-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const onFile = async (file: File) => {
    const text = await file.text()
    setConfirm({ file: text })
  }

  const runImport = async (text: string) => {
    const r = await importData(text)
    setConfirm(null)
    setMessage(r.ok ? { tone: 'info', text: t('settings.importOk') } : { tone: 'warning', text: t(`settings.importErr.${r.error}` as TranslationKey) })
  }

  return (
    <Container className="max-w-3xl">
      <PageHeader title={t('settings.title')} crumbs={[{ label: t('nav.settings') }]} />
      {message && <Notice tone={message.tone} className="mb-6"><span role="status">{message.text}</span></Notice>}

      <section className="rounded-[var(--radius-panel)] border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold">{t('settings.appearance')}</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-2 text-sm font-medium">{t('settings.language')}</legend>
            <div className="flex gap-2">
              {(['en', 'bn'] as const).map((lg) => (
                <Button key={lg} variant={prefs.lang === lg ? 'primary' : 'outline'} onClick={() => setPrefs({ lang: lg })} aria-pressed={prefs.lang === lg} lang={lg}>
                  {lg === 'en' ? 'English' : 'বাংলা'}
                </Button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">{t('settings.theme')}</legend>
            <div className="flex gap-2">
              {(['light', 'dark'] as const).map((th) => (
                <Button key={th} variant={prefs.theme === th ? 'primary' : 'outline'} onClick={() => setPrefs({ theme: th })} aria-pressed={prefs.theme === th}>
                  {t(`theme.${th}`)}
                </Button>
              ))}
            </div>
          </fieldset>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{t('settings.languageHelp')}</p>
      </section>

      <section className="mt-6 rounded-[var(--radius-panel)] border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold">{t('settings.motivation')}</h2>
        <label className="mt-4 flex items-center gap-3">
          <input type="checkbox" className="size-5 accent-[var(--secondary)]" checked={prefs.gamification} onChange={(e) => setPrefs({ gamification: e.target.checked })} />
          {t('settings.gamification')}
        </label>
        <div className="mt-4 flex items-center gap-3">
          <Label htmlFor="goal">{t('settings.dailyGoal')}</Label>
          <Input id="goal" type="number" min={5} max={480} value={prefs.dailyGoal} onChange={(e) => setPrefs({ dailyGoal: Math.max(5, Math.min(480, Number(e.target.value) || 30)) })} className="w-24" disabled={!prefs.gamification} />
        </div>
      </section>

      <section className="mt-6 rounded-[var(--radius-panel)] border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold">{t('settings.profile')}</h2>
        <Button asChild variant="outline" className="mt-3"><Link to="/onboarding">{t('settings.editProfile')}</Link></Button>
      </section>

      <section className="mt-6 rounded-[var(--radius-panel)] border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold">{t('settings.data')}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t('settings.dataHelp')}</p>
        {counts && <p className="mt-2 text-sm">{t('settings.storageCounts', { a: counts.a, l: counts.l, d: counts.d, m: counts.m })}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => void doExport()} data-testid="export"><Download /> {t('settings.export')}</Button>
          <Button variant="outline" onClick={() => fileRef.current?.click()}><Upload /> {t('settings.import')}</Button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" aria-label={t('settings.import')} onChange={(e) => { const f = e.target.files?.[0]; if (f) void onFile(f); e.target.value = '' }} />
          <Button variant="danger" onClick={() => setConfirm('erase')}><Trash2 /> {t('settings.erase')}</Button>
        </div>
        {confirm && (
          <div role="alertdialog" aria-labelledby="confirm-text" className="mt-4 rounded-[var(--radius-control)] border-2 border-danger bg-danger-soft p-4">
            <p id="confirm-text" className="font-medium">{confirm === 'erase' ? t('settings.eraseConfirm') : t('settings.importConfirm')}</p>
            <div className="mt-3 flex gap-2">
              <Button
                variant="danger"
                onClick={async () => {
                  if (confirm === 'erase') {
                    await eraseAllData()
                    try { Object.keys(localStorage).filter((k) => k.startsWith('ib9.')).forEach((k) => localStorage.removeItem(k)) } catch { /* ignore */ }
                    setConfirm(null)
                    setMessage({ tone: 'info', text: t('settings.erased') })
                  } else await runImport(confirm.file)
                }}
                data-testid="confirm-action"
              >
                {t('common.yes')}
              </Button>
              <Button variant="outline" onClick={() => setConfirm(null)}>{t('common.cancel')}</Button>
            </div>
          </div>
        )}
      </section>
    </Container>
  )
}
