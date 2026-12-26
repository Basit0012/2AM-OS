import { Component } from 'react'

/** Keeps one broken app, such as a chunk that failed to download, from taking the desktop down. */
export default class AppBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="app-failed" role="alert">
        <p>{this.props.label} couldn’t load. Check your connection, then reload the page.</p>
        <button type="button" className="push-button" onClick={() => window.location.reload()}>
          Reload page
        </button>
      </div>
    )
  }
}
