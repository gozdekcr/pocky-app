import { Component } from 'react'
import i18n from '../i18n.js'

// If a page crashes while drawing, this shows a friendly message instead of a white page.
// React only offers this as a class component (getDerivedStateFromError), so this is the one
// class in the app. App.jsx gives it a new key on every page change, so moving to another page
// from the menu starts fresh.
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    // Kept in the browser console, to help find the bug.
    console.error(error)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    const t = i18n.t.bind(i18n)
    return (
      <section className="card crash-card" role="alert">
        <h1>{t('crash.title')}</h1>
        <p>{t('crash.text')}</p>
        <button type="button" className="button-primary" onClick={() => window.location.reload()}>
          {t('crash.reload')}
        </button>
      </section>
    )
  }
}

export default ErrorBoundary
