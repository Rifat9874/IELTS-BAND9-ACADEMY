import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useI18n } from '@/i18n'
import { parseDateKey } from '@/lib/utils'

export function WeeklyChart({ data }: { data: Array<{ date: string; minutes: number }> }) {
  const { lang, t, n } = useI18n()
  const rows = data.map((d) => ({ ...d, label: parseDateKey(d.date).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { weekday: 'short' }) }))
  return (
    <div>
      <div className="h-48" role="img" aria-label={`${t('dash.weekly')}: ${rows.map((r) => `${r.label} ${n(r.minutes)}`).join(', ')}`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={rows} margin={{ top: 8, right: 4, bottom: 0, left: -24 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: 'var(--surface-2)' }} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)' }} formatter={(v) => [t('common.minutes', { n: Number(v) }), '']} />
            <Bar dataKey="minutes" fill="var(--secondary)" radius={[6, 6, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
