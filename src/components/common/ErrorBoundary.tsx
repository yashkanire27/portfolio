import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#111111] p-6 text-center text-white">
          <span className="font-mono-telemetry bg-[#C8102E] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]">
            TELEMETRY RECOVERY
          </span>
          <h1 className="font-display mt-4 text-5xl uppercase">
            PIT STOP REQUIRED
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#A8A29E]">
            An unexpected rendering issue occurred. Reload the page to re-enter the grid.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 bg-[#FFD43B] px-5 py-2.5 font-mono-telemetry text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]"
          >
            RELOAD PORTFOLIO
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
