import { Component } from 'react'

/** one broken unit must not blank the page */
export class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    if (!this.state.error) return this.props.children
    return <pre className="overflow-auto border border-brand p-16 font-mono text-[13px] whitespace-pre-wrap">{this.props.name}: {String(this.state.error.stack || this.state.error)}</pre>
  }
}
