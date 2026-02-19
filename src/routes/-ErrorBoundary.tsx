import { Component, ReactNode } from "react"
import { testLog } from "~/utils/test-log"


export const ErrorBoundary = (props: {
  children: ReactNode
}) => {
  return (
    <ErrorBoundaryInner
      children={({ error }) => {
        if (error) {
          return <div>ErrorBoundary: {error.message}</div>
        }

        return props.children
      }}
    />
  )
}

class ErrorBoundaryInner extends Component<{
  children: (props: {
    error: Error | null
  }) => React.ReactNode
}> {
  state = { error: null } as { error: Error | null }

  static getDerivedStateFromError(error: Error) {
    testLog('ErrorBoundary getDerivedStateFromError');
    return { error }
  }

  componentDidCatch() {
    testLog('ErrorBoundary componentDidCatch');
  }
  render() {
    return this.props.children({ error: this.state.error })
  }
}
