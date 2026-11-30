import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { WritingTask } from '@/content/schema'
import { useI18n } from '@/i18n'

const COLORS = ['var(--ladder-5)', 'var(--secondary)', 'var(--accent)', 'var(--ladder-2)', 'var(--danger)', 'var(--muted-foreground)']

/** Renders the original Task 1 data as a chart, table or process diagram, plus an accessible data table. */
export function WritingStimulus({ task }: { task: WritingTask }) {
  const { t, n } = useI18n()
  const c = task.chart
  if (task.kind === 'process' && task.steps) {
    return (
      <figure>
        <figcaption className="mb-3 font-semibold">{t('write.process')}</figcaption>
        <ol className="grid gap-2 sm:grid-cols-2">
          {task.steps.map((s, i) => (
            <li key={i} className="flex items-start gap-3 rounded-[var(--radius-control)] border border-border bg-surface p-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{n(i + 1)}</span>
              <span className="text-[0.95rem]">{s}</span>
            </li>
          ))}
        </ol>
      </figure>
    )
  }
  if (!c) return null
  const rows = c.categories.map((cat, i) => ({ name: cat, ...Object.fromEntries(c.series.map((s) => [s.name, s.values[i] ?? 0])) }))
  const table = (
    <table className="w-full text-sm">
      <caption className="mb-2 text-left font-semibold">{c.title}</caption>
      <thead>
        <tr className="border-b border-border">
          <th scope="col" className="py-1.5 pr-3 text-left font-medium"> </th>
          {c.categories.map((cat) => <th key={cat} scope="col" className="px-2 py-1.5 text-right font-medium">{cat}</th>)}
        </tr>
      </thead>
      <tbody>
        {c.series.map((s) => (
          <tr key={s.name} className="border-b border-border/60">
            <th scope="row" className="py-1.5 pr-3 text-left font-medium">{s.name}</th>
            {s.values.map((v, i) => <td key={i} className="px-2 py-1.5 text-right tabular-nums">{v}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  )
  if (task.kind === 'table') return <div className="overflow-x-auto rounded-[var(--radius-control)] border border-border bg-surface p-4">{table}</div>

  const axisStyle = { fontSize: 12, fill: 'var(--muted-foreground)' }
  return (
    <figure className="rounded-[var(--radius-control)] border border-border bg-surface p-4">
      <figcaption className="mb-2 font-semibold">{c.title}</figcaption>
      <div className="h-72" role="img" aria-label={`${c.title}. ${t('write.chart')} below.`}>
        <ResponsiveContainer width="100%" height="100%">
          {task.kind === 'line' ? (
            <LineChart data={rows} margin={{ top: 8, right: 16, bottom: 0, left: -8 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={axisStyle} />
              <YAxis tick={axisStyle} unit={c.unit === '%' ? '%' : ''} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)' }} />
              <Legend />
              {c.series.map((s, i) => <Line key={s.name} type="monotone" dataKey={s.name} stroke={COLORS[i]} strokeWidth={2.5} dot={{ r: 3 }} isAnimationActive={false} />)}
            </LineChart>
          ) : task.kind === 'bar' ? (
            <BarChart data={rows} margin={{ top: 8, right: 16, bottom: 0, left: -8 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={axisStyle} interval={0} />
              <YAxis tick={axisStyle} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)' }} />
              <Legend />
              {c.series.map((s, i) => <Bar key={s.name} dataKey={s.name} fill={COLORS[i]} radius={[4, 4, 0, 0]} isAnimationActive={false} />)}
            </BarChart>
          ) : (
            <PieChart>
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)' }} />
              <Legend />
              <Pie data={c.categories.map((cat, i) => ({ name: cat, value: c.series[0]?.values[i] ?? 0 }))} dataKey="value" nameKey="name" outerRadius="80%" label={({ value }) => `${value}%`} isAnimationActive={false}>
                {c.categories.map((cat, i) => <Cell key={cat} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
      <details className="mt-3">
        <summary className="cursor-pointer text-sm text-muted-foreground">{t('write.chart')}</summary>
        <div className="mt-2 overflow-x-auto">{table}</div>
      </details>
    </figure>
  )
}
