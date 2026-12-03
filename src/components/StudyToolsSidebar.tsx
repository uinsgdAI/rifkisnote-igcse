import React, { useEffect, useState } from 'react';
import { ChevronLeft, EyeOff, FileSpreadsheet, LineChart } from 'lucide-react';
import { readToolsSidebarHidden, writeToolsSidebarHidden } from '../utils/examLogic';
import { preloadRouteView } from '../utils/routePreloaders';

interface StudyToolsSidebarProps {
  onOpenFormulaSheet: () => void;
  onOpenGraphTool: () => void;
}

export const StudyToolsSidebar: React.FC<StudyToolsSidebarProps> = ({
  onOpenFormulaSheet,
  onOpenGraphTool,
}) => {
  const [hiddenInFullscreen, setHiddenInFullscreen] = useState(
    () =>
      typeof document !== 'undefined' &&
      document.body?.dataset.annotatorFullscreen === 'true'
  );
  const [userHidden, setUserHidden] = useState<boolean>(() => readToolsSidebarHidden());
  const [sessionAutoHidden, setSessionAutoHidden] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined' || !document.body) return;
    const syncFullscreenFlag = () => {
      setHiddenInFullscreen(document.body.dataset.annotatorFullscreen === 'true');
    };
    syncFullscreenFlag();
    const observer = new MutationObserver(syncFullscreenFlag);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['data-annotator-fullscreen'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-pdf-annotator-root]')) {
        setSessionAutoHidden(true);
      }
    };
    window.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', onPointerDown, { capture: true });
    };
  }, []);

  if (hiddenInFullscreen) return null;

  const effectiveHidden = userHidden || sessionAutoHidden;

  if (effectiveHidden) {
    return (
      <div
        data-testid="study-tools-sidebar-collapsed"
        className="hidden md:flex fixed bottom-5 right-0 z-30"
      >
        <button
          type="button"
          data-testid="show-tools-sidebar-btn"
          aria-label="Show Formula and Graph sidebar"
          title="Show Formula & Graph sidebar"
          onPointerEnter={() => {
            preloadRouteView('formula');
            preloadRouteView('graph');
          }}
          onClick={() => {
            setUserHidden(false);
            setSessionAutoHidden(false);
            writeToolsSidebarHidden(false);
          }}
          className="inline-flex items-center gap-1.5 pl-2.5 pr-2 py-2 bg-white/95 backdrop-blur-sm border-2 border-r-0 border-[var(--sk-ink)] rounded-l-xl shadow-[-2px_3px_0_var(--sk-soft)] text-xs font-bold text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5 text-[var(--sk-pri)] shrink-0" />
          <FileSpreadsheet className="w-3.5 h-3.5 text-[var(--sk-pri)] shrink-0" />
          <span>Show</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Study sidebar tools"
      data-testid="study-tools-sidebar"
      className="hidden md:flex flex-col gap-1 fixed bottom-5 right-14 z-30 p-1.5 bg-white/95 backdrop-blur-sm border-2 border-[var(--sk-ink)] rounded-2xl shadow-[3px_4px_0_var(--sk-soft)]"
    >
      <div className="flex items-center justify-between gap-3 px-2 pt-0.5 pb-1 border-b border-[var(--sk-line)]">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--sk-dim)]">
          Tools
        </span>
        <button
          type="button"
          data-testid="hide-tools-sidebar-btn"
          aria-label="Hide Formula and Graph sidebar"
          title="Hide sidebar while annotating"
          onClick={() => {
            setUserHidden(true);
            writeToolsSidebarHidden(true);
          }}
          className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-semibold rounded-md text-[var(--sk-dim)] hover:text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] transition-colors cursor-pointer"
        >
          <EyeOff className="w-3 h-3 shrink-0" />
          <span>Hide</span>
        </button>
      </div>
      <button
        type="button"
        data-testid="sidebar-formula-btn"
        onPointerEnter={() => preloadRouteView('formula')}
        onFocus={() => preloadRouteView('formula')}
        onClick={onOpenFormulaSheet}
        className="inline-flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-xl text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] transition-colors cursor-pointer whitespace-nowrap"
      >
        <FileSpreadsheet className="w-4 h-4 text-[var(--sk-pri)] shrink-0" />
        <span>Formula Sheet</span>
      </button>
      <button
        type="button"
        data-testid="sidebar-graph-btn"
        onPointerEnter={() => preloadRouteView('graph')}
        onFocus={() => preloadRouteView('graph')}
        onClick={onOpenGraphTool}
        className="inline-flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-xl text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] transition-colors cursor-pointer whitespace-nowrap"
      >
        <LineChart className="w-4 h-4 text-[var(--sk-acc)] shrink-0" />
        <span>Graph Tool</span>
      </button>
    </aside>
  );
};
