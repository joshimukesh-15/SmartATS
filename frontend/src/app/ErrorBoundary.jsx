import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback({
          error: this.state.error,
          reset: this.handleReset,
        });
      }

      return (
        <div className="min-h-[360px] flex items-center justify-center p-8 bg-surface text-ink">
          <div className="max-w-md w-full p-8 border border-outline-variant/60 rounded-[28px] bg-surface-container-low text-center space-y-4">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-error-container text-on-error-container font-semibold">
              !
            </div>
            <div className="space-y-1.5">
              <h2 className="text-[18px] font-semibold text-ink">Studio view failed to render</h2>
              <p className="text-[14px] text-ink-muted leading-relaxed">
                {this.state.error?.message ||
                  'A rendering exception interrupted this SmartATS Studio view. Retry below or reload the session.'}
              </p>
            </div>
            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="px-5 py-2 text-[13px] font-medium rounded-full bg-secondary-container hover:bg-surface-container-highest text-on-secondary-container transition-colors cursor-pointer"
              >
                Try again
              </button>
              <button
                type="button"
                onClick={this.handleReload}
                className="px-5 py-2 text-[13px] font-medium rounded-full bg-primary text-on-primary transition-opacity hover:opacity-90 cursor-pointer"
              >
                Reload application
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
