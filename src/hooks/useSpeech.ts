import { useCallback, useEffect, useRef, useState } from 'react'

export interface SpeechLine {
  text: string
  voice: 'a' | 'b'
  /** Speed for this line, multiplied by the playback rate (1 = normal). */
  rate?: number
  /** Silence after this line in milliseconds (default 350). Used for exam reading time. */
  pauseAfterMs?: number
}

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function'
}

function pickVoices(): [SpeechSynthesisVoice | undefined, SpeechSynthesisVoice | undefined] {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'))
  const pref = (re: RegExp) => voices.filter((v) => re.test(v.lang))
  const ordered = [...pref(/en-GB/i), ...pref(/en-AU|en-IE|en-NZ/i), ...pref(/en-US/i), ...voices]
  const unique = [...new Map(ordered.map((v) => [v.name, v])).values()]
  return [unique[0], unique[1] ?? unique[0]]
}

const clampRate = (r: number) => Math.min(2, Math.max(0.5, r))

/**
 * Plays a script line by line with the Web Speech API. Two voices (a/b) are used when the device
 * has them; otherwise the second speaker gets a slightly different pitch.
 */
export function useSpeech() {
  const supported = speechSupported()
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused' | 'ended'>('idle')
  const [lineIndex, setLineIndex] = useState(-1)
  const cancelledRef = useRef(false)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    if (!supported) return
    // Voices load asynchronously in some browsers.
    window.speechSynthesis.getVoices()
    return () => {
      cancelledRef.current = true
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
      window.speechSynthesis.cancel()
    }
  }, [supported])

  const play = useCallback(
    (lines: SpeechLine[], rate = 1, onEnd?: () => void) => {
      if (!supported || !lines.length) return
      const synth = window.speechSynthesis
      synth.cancel()
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
      cancelledRef.current = false
      const [voiceA, voiceB] = pickVoices()
      setStatus('playing')
      const speakAt = (i: number) => {
        if (cancelledRef.current) return
        if (i >= lines.length) {
          setStatus('ended')
          setLineIndex(-1)
          onEnd?.()
          return
        }
        const line = lines[i] as SpeechLine
        const u = new SpeechSynthesisUtterance(line.text)
        u.lang = 'en-GB'
        u.rate = clampRate(rate * (line.rate ?? 1))
        const v = line.voice === 'a' ? voiceA : voiceB
        if (v) u.voice = v
        u.pitch = line.voice === 'b' && voiceA === voiceB ? 1.25 : 1
        u.onstart = () => setLineIndex(i)
        u.onend = () => {
          timeoutRef.current = window.setTimeout(() => speakAt(i + 1), line.pauseAfterMs ?? 350)
        }
        u.onerror = (e) => {
          if (e.error === 'interrupted' || e.error === 'canceled') return
          speakAt(i + 1)
        }
        synth.speak(u)
      }
      speakAt(0)
    },
    [supported],
  )

  const pause = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.pause()
    setStatus('paused')
  }, [supported])

  const resume = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.resume()
    setStatus('playing')
  }, [supported])

  const stop = useCallback(() => {
    if (!supported) return
    cancelledRef.current = true
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    window.speechSynthesis.cancel()
    setStatus('idle')
    setLineIndex(-1)
  }, [supported])

  const speakWord = useCallback(
    (text: string) => {
      if (!supported) return
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = 'en-GB'
      u.rate = 0.9
      const [v] = pickVoices()
      if (v) u.voice = v
      window.speechSynthesis.speak(u)
    },
    [supported],
  )

  return { supported, status, lineIndex, play, pause, resume, stop, speakWord }
}
