import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Countdown (when `limitSec` is given) or stopwatch. Uses wall-clock deltas so it stays accurate
 * when the tab is throttled in the background.
 */
export function useTimer({ limitSec, initialElapsed = 0, onExpire }: { limitSec?: number; initialElapsed?: number; onExpire?: () => void } = {}) {
  const [elapsed, setElapsed] = useState(initialElapsed)
  const [running, setRunning] = useState(false)
  const startRef = useRef<number | null>(null)
  const baseRef = useRef(initialElapsed)
  const expireRef = useRef(onExpire)
  useEffect(() => {
    expireRef.current = onExpire
  }, [onExpire])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      if (startRef.current === null) return
      const next = baseRef.current + (Date.now() - startRef.current) / 1000
      if (limitSec !== undefined && next >= limitSec) {
        setElapsed(limitSec)
        setRunning(false)
        startRef.current = null
        baseRef.current = limitSec
        expireRef.current?.()
      } else setElapsed(next)
    }, 250)
    return () => window.clearInterval(id)
  }, [running, limitSec])

  const start = useCallback(() => {
    if (limitSec !== undefined && baseRef.current >= limitSec) return
    startRef.current = Date.now()
    setRunning(true)
  }, [limitSec])

  const pause = useCallback(() => {
    if (startRef.current !== null) baseRef.current += (Date.now() - startRef.current) / 1000
    startRef.current = null
    setElapsed(baseRef.current)
    setRunning(false)
  }, [])

  const reset = useCallback(() => {
    startRef.current = null
    baseRef.current = 0
    setElapsed(0)
    setRunning(false)
  }, [])

  const remaining = limitSec !== undefined ? Math.max(0, limitSec - elapsed) : undefined
  return { elapsed, remaining, running, start, pause, reset, expired: limitSec !== undefined && elapsed >= limitSec }
}
