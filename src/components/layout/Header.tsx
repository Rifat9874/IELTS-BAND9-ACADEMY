import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, Moon, Search, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet } from '@/components/ui/sheet'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'
import { LogoMark } from './Logo'
import { NAV_GROUPS, SETTINGS_ITEM, type NavGroup } from './nav'
const SearchDialog = lazy(async () => ({ default: (await import('./SearchDialog')).SearchDialog }))

function DesktopGroup({ group }: { group: NavGroup }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const active = group.items.some((i) => pathname.startsWith(i.href))

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn('flex h-10 items-center gap-1 rounded-[8px] px-3 text-[0.95rem] font-medium hover:bg-surface-2', active && 'text-secondary')}
      >
        {t(group.key)}
        <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      {open && (
        <div className="absolute top-full left-0 z-40 mt-1 w-64 rounded-[14px] border border-border bg-surface p-1.5 shadow-lg">
          {group.items.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) => cn('flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-[0.95rem] hover:bg-surface-2', isActive && 'bg-surface-2 font-medium')}
            >
              <item.icon className="size-4 text-muted-foreground" aria-hidden />
              {t(item.key)}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}

export function Header() {
  const { t, prefs, setPrefs } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setMenuOpen(false), [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const typing = target.closest('input, textarea, select, [contenteditable="true"]')
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const toggleLang = () => setPrefs({ lang: prefs.lang === 'en' ? 'bn' : 'en' })
  const toggleTheme = () => setPrefs({ theme: prefs.theme === 'dark' ? 'light' : 'dark' })

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:px-6">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMenuOpen(true)} aria-label={t('nav.menu')}>
          <Menu className="!size-5" />
        </Button>
        <Link to="/" className="mr-2 flex items-center gap-2.5 rounded-md" aria-label={t('app.name')}>
          <LogoMark />
          <span className="hidden font-display text-[1.05rem] leading-tight font-semibold sm:block">
            IELTS Band 9 <span className="text-muted-foreground">Academy</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {NAV_GROUPS.map((g) => (
            <DesktopGroup key={g.key} group={g} />
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={() => setSearchOpen(true)} aria-label={t('nav.search')} className="gap-2 text-muted-foreground">
            <Search className="!size-[18px]" />
            <span className="hidden md:inline">{t('nav.search')}</span>
            <kbd className="hidden rounded border border-border px-1.5 text-xs md:inline">/</kbd>
          </Button>
          <Button variant="outline" size="sm" onClick={toggleLang} aria-label={`${t('lang.label')}: ${t('lang.switchTo')}`} lang={prefs.lang === 'en' ? 'bn' : 'en'} data-testid="lang-toggle">
            {t('lang.switchTo')}
          </Button>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={t('theme.toggle')} data-testid="theme-toggle">
            {prefs.theme === 'dark' ? <Sun className="!size-[18px]" /> : <Moon className="!size-[18px]" />}
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/dashboard">{t('nav.dashboard')}</Link>
          </Button>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen} title={t('nav.menu')} closeLabel={t('nav.closeMenu')}>
        <nav className="flex flex-col gap-5 p-4" aria-label="Mobile">
          {[...NAV_GROUPS].map((g) => (
            <div key={g.key}>
              <div className="mb-1 px-3 text-sm font-semibold text-muted-foreground">{t(g.key)}</div>
              {g.items.map((item) => (
                <NavLink key={item.href} to={item.href} className={({ isActive }) => cn('flex min-h-11 items-center gap-3 rounded-[8px] px-3 hover:bg-surface-2', isActive && 'bg-surface-2 font-medium')}>
                  <item.icon className="size-4 text-muted-foreground" aria-hidden />
                  {t(item.key)}
                </NavLink>
              ))}
            </div>
          ))}
          <NavLink to={SETTINGS_ITEM.href} className="flex min-h-11 items-center gap-3 rounded-[8px] px-3 hover:bg-surface-2">
            <SETTINGS_ITEM.icon className="size-4 text-muted-foreground" aria-hidden />
            {t(SETTINGS_ITEM.key)}
          </NavLink>
        </nav>
      </Sheet>
      {searchOpen && (
        <Suspense fallback={null}>
          <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
        </Suspense>
      )}
    </header>
  )
}
