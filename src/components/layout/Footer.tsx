import { Link } from 'react-router-dom'
import { useI18n } from '@/i18n'
import { LogoMark } from './Logo'
import { NAV_GROUPS } from './nav'

export function Footer() {
  const { t } = useI18n()
  const [learn, practice] = NAV_GROUPS
  const platform = [
    { href: '/about', label: t('nav.about') },
    { href: '/ielts-guide', label: t('nav.guide') },
    { href: '/resources', label: t('nav.resources') },
    { href: '/faq', label: t('nav.faq') },
    { href: '/privacy', label: t('nav.privacy') },
    { href: '/disclaimer', label: t('nav.disclaimer') },
    { href: '/settings', label: t('nav.settings') },
  ]
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="font-display font-semibold">{t('app.name')}</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">{t('footer.privacyLine')}</p>
        </div>
        {[
          { title: t('footer.learn'), links: learn?.items.map((i) => ({ href: i.href, label: t(i.key) })) ?? [] },
          { title: t('footer.practice'), links: practice?.items.map((i) => ({ href: i.href, label: t(i.key) })) ?? [] },
          { title: t('footer.platform'), links: platform },
        ].map((col) => (
          <div key={col.title}>
            <h2 className="mb-3 text-sm font-semibold">{col.title}</h2>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className="hover:text-foreground hover:underline">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground sm:px-6">
          <p data-testid="independence-statement">{t('app.independent')}</p>
          <p>{t('footer.ieltsTrademark')}</p>
          <p>{t('footer.license')}</p>
        </div>
      </div>
    </footer>
  )
}
