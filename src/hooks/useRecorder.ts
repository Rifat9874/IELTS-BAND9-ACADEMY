import { useCallback, useEffect, useRef, useState } from 'react'

export type RecorderState = 'idle' | 'requesting' | 'recording' | 'denied' | 'unsupported' | 'error'

export function recorderSupported(): boolean {
  return typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof window.MediaRecorder === 'function'
}

/** Microphone recording kept in memory only. Object URLs are revoked when replaced or unmounted. */
export function useRecorder() {
  const [state, setState] = useState<RecorderState>(() => (recorderSupported() ? 'idle' : 'unsupported'))
  const [url, setUrl] = useState<string | null>(null)
  const [mime, setMime] = useState('audio/webm')
  const recRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunks = useRef<Blob[]>([])

  const cleanupStream = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
  }

  useEffect(() => () => {
    cleanupStream()
    setUrl((u) => {
      if (u) URL.revokeObjectURL(u)
      return null
    })
  }, [])

  const start = useCallback(async () => {
    if (!recorderSupported()) return setState('unsupported')
    setState('requesting')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find((t) => MediaRecorder.isTypeSupported?.(t))
      const rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined)
      chunks.current = []
      rec.ondataavailable = (e) => e.data.size && chunks.current.push(e.data)
      rec.onstop = () => {
        const blob = new Blob(chunks.current, { type: rec.mimeType || type || 'audio/webm' })
        setMime(blob.type)
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old)
          return URL.createObjectURL(blob)
        })
        cleanupStream()
        setState('idle')
      }
      recRef.current = rec
      rec.start()
      setState('recording')
    } catch (err) {
      cleanupStream()
      const name = (err as DOMException)?.name
      setState(name === 'NotAllowedError' || name === 'SecurityError' ? 'denied' : 'error')
    }
  }, [])

  const stop = useCallback(() => {
    if (recRef.current && recRef.current.state !== 'inactive') recRef.current.stop()
  }, [])

  const discard = useCallback(() => {
    setUrl((u) => {
      if (u) URL.revokeObjectURL(u)
      return null
    })
  }, [])

  return { state, url, mime, start, stop, discard }
}
