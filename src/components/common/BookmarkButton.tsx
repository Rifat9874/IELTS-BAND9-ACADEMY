import { Bookmark, BookmarkCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useBookmark } from '@/hooks/useBookmark'
import { useI18n } from '@/i18n'
import type { Bookmark as B } from '@/lib/db'

export function BookmarkButton({ kind, refId, title, href }: { kind: B['kind']; refId: string; title: string; href: string }) {
  const { t } = useI18n()
  const { saved, toggle } = useBookmark(kind, refId, title, href)
  return (
    <Button variant="outline" size="sm" onClick={toggle} aria-pressed={saved}>
      {saved ? <BookmarkCheck className="text-secondary" /> : <Bookmark />}
      {saved ? t('common.bookmarked') : t('common.bookmark')}
    </Button>
  )
}
