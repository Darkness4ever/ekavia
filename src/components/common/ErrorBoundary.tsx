import React from 'react'
import NotFound from '../../pages/NotFound'

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Boundary caught', error, info)
  }

  render() {
    if (this.state.hasError) {
      return <NotFound />
    }
    return this.props.children
  }
}

