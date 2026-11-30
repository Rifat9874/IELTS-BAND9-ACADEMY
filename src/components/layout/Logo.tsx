/** Mark: six rising rungs, the last in amber — the band ladder in miniature. */
export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" fill="var(--primary)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="7" y={23 - i * 3.6} width={6 + i * 3} height="2.2" rx="1.1" fill="var(--primary-foreground)" opacity={0.45 + i * 0.12} />
      ))}
      <circle cx="24.5" cy="7.6" r="2.6" fill="var(--accent)" />
    </svg>
  )
}
