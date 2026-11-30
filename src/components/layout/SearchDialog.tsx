import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Sheet } from '@/components/ui/sheet'
import { Input } from '@/components/ui/form'
import { Badge } from '@/components/ui/badge'
import { buildSearchIndex, searchIndex } from '@/content'
import { useI18n } from '@/i18n'
import { translate } from '@/i18n'
import { SEARCH_PAGES } from './nav'

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { t, lang } = useI18n()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const index = useMemo(
    () => buildSearchIndex(SEARCH_PAGES.map((p) => ({ title: translate('en', p.key), titleBn: translate('bn', p.key), href: p.href, keywords: p.keywords }))),
    [],
  )
  const results = useMemo(() => (q.trim().length >= 2 ? searchIndex(index, q, 25) : []), [index, q])

  useEffect(() => {
    if (open) {
      setQ('')
      setActive(0)
      window.setTimeout(() => inputRef.current?.focus(), 30)
    }
  }, [open])

  const go = (href: string) => {
    onOpenChange(false)
    navigate(href)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange} title={t('nav.search')} side="top" closeLabel={t('common.close')}>
      <div className="p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
              if (e.key === 'Enter' && results[active]) go(results[active].href)
            }}
            placeholder={t('nav.searchPlaceholder')}
            aria-label={t('nav.search')}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
            className="pl-9"
          />
        </div>
        <div className="mt-3" aria-live="polite">
          {q.trim().length < 2 ? (
            <p className="text-sm text-muted-foreground">{t('nav.searchHint')}</p>
          ) : results.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('nav.searchNoResults', { q })}</p>
          ) : (
            <ul id="search-results" role="listbox" className="flex flex-col">
              {results.map((r, i) => (
                <li key={r.id} id={`sr-${i}`} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onClick={() => go(r.href)}
                    onMouseEnter={() => setActive(i)}
                    className={`flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left ${i === active ? 'bg-surface-2' : ''}`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{lang === 'bn' && r.titleBn && r.type !== 'vocabulary' ? r.titleBn : r.title}</span>
                      {r.type === 'vocabulary' && r.titleBn && <span className="block truncate text-sm text-muted-foreground" lang="bn">{r.titleBn}</span>}
                    </span>
                    <Badge variant="outline">{r.type}</Badge>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Sheet>
  )
}
