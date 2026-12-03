import React from 'react';

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  AppErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error',
    };
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = async () => {
    try {
      const keysToClear: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (
          key &&
          (key.startsWith('rifkis_notes_') ||
            key.startsWith('cambridge_') ||
            key.startsWith('pdf_annotator_'))
        ) {
          keysToClear.push(key);
        }
      }
      keysToClear.forEach((k) => window.localStorage.removeItem(k));
    } catch {
      // ignore storage access issues
    }

    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
    } catch {
      // ignore SW issues
    }

    window.location.reload();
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
            The page ran into a cached data or script error
          </h1>
          <p className="text-sm text-[#476299] leading-relaxed">
            This usually happens after a new deployment when older browser storage or cached scripts conflict with the latest version.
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
              onClick={() => void this.handleResetAndReload()}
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
