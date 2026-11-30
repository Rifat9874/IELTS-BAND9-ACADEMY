import { useEffect } from 'react'
import { db } from '@/lib/db'

/** Remember the last 12 pages of learning content for "Recently viewed". */
export function useRecentView(href: string, title: string | undefined) {
  useEffect(() => {
    if (!title) return
    void (async () => {
      try {
        await db.recent.put({ id: href, title, viewedAt: Date.now() })
        const all = await db.recent.orderBy('viewedAt').reverse().toArray()
        const extra = all.slice(12).map((r) => r.id)
        if (extra.length) await db.recent.bulkDelete(extra)
      } catch {
        /* non-critical */
      }
    })()
  }, [href, title])
}
