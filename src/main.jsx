import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// Without a boundary, any uncaught render error unmounts the whole root and
// leaves a blank page — degrade to a one-line note and a reload instead.
class ErrorBoundary extends React.Component {
  state = { error: null }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    if (this.state.error) {
      return (
        <div className="crash-note">
          <p>The desk hit a snag it couldn’t recover from.</p>
          <button onClick={() => window.location.reload()}>restart the night</button>
        </div>
      )
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
