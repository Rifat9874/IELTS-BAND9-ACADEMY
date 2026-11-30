import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Bookmark } from '@/lib/db'

export function useBookmark(kind: Bookmark['kind'], refId: string, title: string, href: string) {
  const id = `${kind}:${refId}`
  const existing = useLiveQuery(() => db.bookmarks.get(id), [id])
  const toggle = async () => {
    if (existing) await db.bookmarks.delete(id)
    else await db.bookmarks.put({ id, kind, refId, title, href, createdAt: Date.now() })
  }
  return { saved: !!existing, toggle }
}
