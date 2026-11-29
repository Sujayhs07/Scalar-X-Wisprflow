import React, { Component } from 'react'
import { createRoot } from 'react-dom/client'
import App from './frontend/App.jsx'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }
  componentDidCatch(error, info) {
    console.error('App error boundary caught:', error, info)
  }
  render() {
    if (this.state.hasError) {
      return (
        <main className="wrap" style={{ textAlign: 'center', paddingTop: '60px' }}>
          <h2>Kisan Dhwani</h2>
          <p>An unexpected error occurred. Click below to reload.</p>
          <button
            type="button"
            className="chip go"
            onClick={() => {
              this.setState({ hasError: false, error: null })
              window.location.reload()
            }}
          >
            Restart App
          </button>
        </main>
      )
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
)
