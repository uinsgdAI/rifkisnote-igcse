import React, { useEffect, useState } from 'react';
import { FileSpreadsheet, LineChart } from 'lucide-react';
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

  if (hiddenInFullscreen) return null;

  return (
    <aside
      aria-label="Study sidebar tools"
      data-testid="study-tools-sidebar"
      className="hidden md:flex flex-col gap-1.5 fixed bottom-5 right-14 z-30 p-1.5 bg-white/95 backdrop-blur-sm border-2 border-[var(--sk-ink)] rounded-2xl shadow-[3px_4px_0_var(--sk-soft)]"
    >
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
