import React from 'react';
import {
  clearStaleBrowserCachesAndReload,
  isDynamicChunkLoadError,
  shouldAttemptChunkReload,
} from '../utils/chunkRecovery';

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  autoRecovering: boolean;
}

export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  AppErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
      autoRecovering: false,
    };
  }

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error',
      autoRecovering: false,
    };
  }

  componentDidCatch(error: Error) {
    if (isDynamicChunkLoadError(error) && shouldAttemptChunkReload()) {
      this.setState({ autoRecovering: true });
      void clearStaleBrowserCachesAndReload();
    }
  }

  private handleReload = () => {
    this.setState({ autoRecovering: true });
    void clearStaleBrowserCachesAndReload();
  };

  private handleResetAndReload = () => {
    this.setState({ autoRecovering: true });
    void clearStaleBrowserCachesAndReload({ clearAppLocalStorage: true });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="min-h-screen bg-[#f5f9ff] text-[#0f2557] flex items-center justify-center p-6">
        <section className="max-w-md w-full bg-white border-2 border-[#0f2557] rounded-2xl p-6 shadow-[4px_5px_0_#93c5fd] space-y-4">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563eb]">
            Rifki&apos;s Notes · Recovery Mode
          </p>
          <h1 className="text-xl font-bold leading-snug">
            {this.state.autoRecovering
              ? 'Loading the latest version of Rifki’s Notes...'
              : 'The page ran into a cached data or script error'}
          </h1>
          <p className="text-sm text-[#476299] leading-relaxed">
            {this.state.autoRecovering
              ? 'Refreshing cached app scripts automatically while keeping your saved offline PDFs.'
              : 'This usually happens after a new deployment when older browser storage or cached scripts conflict with the latest version.'}
          </p>
          {this.state.errorMessage && (
            <p className="text-xs font-mono bg-[#eef4ff] border border-[#cfe0fc] rounded-lg px-3 py-2 text-[#1e3a7a] break-words">
              {this.state.errorMessage}
            </p>
          )}
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={this.handleReload}
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#2563eb] text-white border-2 border-[#0f2557] cursor-pointer"
            >
              Reload Page
            </button>
            <button
              type="button"
              onClick={this.handleResetAndReload}
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-white text-[#0f2557] border-2 border-[#0f2557] cursor-pointer"
            >
              Reset Local Cache &amp; Reload
            </button>
          </div>
        </section>
      </main>
    );
  }
}
