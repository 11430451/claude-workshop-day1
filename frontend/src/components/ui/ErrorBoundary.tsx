import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  label?: string
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(
      `[ErrorBoundary${this.props.label ? ':' + this.props.label : ''}]`,
      error.message,
      info.componentStack,
    )
  }

  private handleRetry = () => this.setState({ hasError: false, error: null })

  override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="rounded-xl bg-white p-5 shadow-sm border border-red-100">
          <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-lg">
              ⚠️
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">
                {this.props.label ? `${this.props.label} failed to load` : 'This section failed to load'}
              </p>
              <p className="mt-1 text-xs text-slate-400 max-w-xs mx-auto">
                {this.state.error?.message ?? 'An unexpected error occurred'}
              </p>
            </div>
            <button
              onClick={this.handleRetry}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
