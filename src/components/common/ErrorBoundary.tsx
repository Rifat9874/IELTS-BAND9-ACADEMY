import { Component, type ReactNode } from 'react'
import { translate, loadPreferences } from '@/i18n'

export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null }
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  componentDidCatch(error: Error) {
    console.error('[IELTS Band 9 Academy]', error)
  }
  render() {
    if (!this.state.error) return this.props.children
    const lang = loadPreferences().lang
    return (
      <div role="alert" className="mx-auto max-w-xl p-8">
        <h1 className="text-2xl font-bold">{translate(lang, 'error.title')}</h1>
        <p className="mt-2 text-muted-foreground">{translate(lang, 'error.body')}</p>
        <button type="button" className="mt-4 rounded-[10px] bg-primary px-4 py-2 text-primary-foreground" onClick={() => window.location.reload()}>
          {translate(lang, 'error.reload')}
        </button>
      </div>
    )
  }
}
