import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useI18n } from '@/i18n'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export interface Crumb {
  label: string
  href?: string
}

export function PageHeader({ title, subtitle, crumbs, actions, docTitle }: { title: string; subtitle?: string; crumbs?: Crumb[]; actions?: ReactNode; docTitle?: string }) {
  const { t } = useI18n()
  useDocumentTitle(docTitle ?? title, subtitle)
  return (
    <header className="mb-8">
      {crumbs && crumbs.length > 0 && (
        <nav aria-label={t('nav.breadcrumb')} className="mb-3">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-foreground hover:underline">{t('nav.home')}</Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={i} className="flex items-center gap-1">
                <ChevronRight className="size-3.5" aria-hidden />
                {c.href ? (
                  <Link to={c.href} className="hover:text-foreground hover:underline">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-foreground">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-3 text-lg text-muted-foreground">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </header>
  )
}
