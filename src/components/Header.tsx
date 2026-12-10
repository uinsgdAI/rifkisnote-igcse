import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ClipboardCheck, FileText, Menu, Sparkles, X } from 'lucide-react';
import type { AppRoute, SubjectCode } from '../types/syllabus';
import type { PracticeSectionMode } from '../utils/examLogic';
import { loadSubjectSyllabus, preloadRouteView } from '../utils/routePreloaders';
import {
  INITIAL_NAV_DROPDOWN_STATE,
  reduceNavDropdown,
  type NavDropdownEvent,
  type NavDropdownState,
} from '../utils/navDropdown';
import { getActiveSubjectVfxVariant, triggerSakugaBurst } from '../utils/sakugaVfx';

interface HeaderProps {
  activeSubject: SubjectCode;
  activeView: AppRoute['view'];
  activePracticeSection?: PracticeSectionMode;
  onSwitchSubject: (subject: SubjectCode) => void;
  onNavigate: (route: AppRoute) => void;
  onGoHome: () => void;
  onOpenFormulaSheet: () => void;
  onOpenGraphTool: () => void;
  onStartQuickMock: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

function getActivePageLabel(
  activeView: AppRoute['view'],
  activePracticeSection?: PracticeSectionMode
): string {
  if (activeView === 'dashboard') return 'Dashboard';
  if (activeView === 'notes') return 'Study Notes';
  if (activeView === 'past-papers') return 'Past Papers';
  if (activeView === 'practice-session') return 'Practice Session';
  if (activeView === 'flashcards') return 'Flashcards';
  if (activeView === 'practice') {
    if (activePracticeSection === 'mock-builder') return 'AI Mock Generator';
    if (activePracticeSection === 'topical-paper') return 'Topical Paper';
    return 'Practice Test';
  }
  return 'Study Notes';
}

export const Header: React.FC<HeaderProps> = ({
  activeSubject,
  activeView,
  activePracticeSection,
  onSwitchSubject,
  onNavigate,
  onGoHome,
  onOpenFormulaSheet,
  onOpenGraphTool,
  onStartQuickMock,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}) => {
  const [topicalDropdown, setTopicalDropdown] = useState<NavDropdownState>(
    INITIAL_NAV_DROPDOWN_STATE
  );
  const topicalMenuOpen = topicalDropdown.open;
  const topicalDropdownRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');

  const clearHoverCloseTimer = () => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const dispatchTopicalDropdown = (event: NavDropdownEvent) => {
    setTopicalDropdown((prev) => {
      const outcome = reduceNavDropdown(prev, event);
      if (outcome.cancelHoverClose) {
        clearHoverCloseTimer();
      }
      if (outcome.scheduleHoverClose) {
        clearHoverCloseTimer();
        hoverCloseTimerRef.current = window.setTimeout(() => {
          hoverCloseTimerRef.current = null;
          setTopicalDropdown((latest) =>
            latest.pinned ? latest : INITIAL_NAV_DROPDOWN_STATE
          );
        }, 220);
      }
      return outcome.next;
    });
  };

  useEffect(() => {
    return () => clearHoverCloseTimer();
  }, []);

  useEffect(() => {
    clearHoverCloseTimer();
    setTopicalDropdown(INITIAL_NAV_DROPDOWN_STATE);
    onCloseMobileMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeView, activePracticeSection, activeSubject]);

  useEffect(() => {
    if (!topicalMenuOpen && !mobileMenuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (
        topicalMenuOpen &&
        topicalDropdownRef.current &&
        !topicalDropdownRef.current.contains(e.target as Node)
      ) {
        clearHoverCloseTimer();
        setTopicalDropdown(INITIAL_NAV_DROPDOWN_STATE);
      }
      if (
        mobileMenuOpen &&
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        onCloseMobileMenu();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearHoverCloseTimer();
        setTopicalDropdown(INITIAL_NAV_DROPDOWN_STATE);
        if (mobileMenuOpen) onCloseMobileMenu();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [topicalMenuOpen, mobileMenuOpen, onCloseMobileMenu]);

  const navigateTopical = (mode: PracticeSectionMode) => {
    clearHoverCloseTimer();
    setTopicalDropdown(INITIAL_NAV_DROPDOWN_STATE);
    onCloseMobileMenu();
    onNavigate({ view: 'practice', subject: activeSubject, mode });
  };

  const handleDesktopNav = (route: AppRoute) => {
    clearHoverCloseTimer();
    setTopicalDropdown(INITIAL_NAV_DROPDOWN_STATE);
    onCloseMobileMenu();
    onNavigate(route);
  };

  const activePageLabel = getActivePageLabel(activeView, activePracticeSection);

  return (
    <header ref={headerRef} className="sticky top-0 z-30 bg-white border-b-[1.5px] border-[var(--sk-line)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 lg:gap-4 xl:gap-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href={activeSubject === '0606' ? '/0606' : '/'}
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="font-display text-lg font-extrabold tracking-tight text-[var(--sk-ink)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--sk-pri)] rounded"
        >
          Rifki&apos;s Notes
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1.5 xl:gap-3.5 text-xs xl:text-[13px] font-semibold min-w-0"
        >
          <button
            type="button"
            aria-current={activeView === 'dashboard' ? 'page' : undefined}
            onPointerEnter={() => preloadRouteView('dashboard')}
            onFocus={() => preloadRouteView('dashboard')}
            onClick={() => handleDesktopNav({ view: 'dashboard', subject: activeSubject })}
            className={`px-2 py-1.5 rounded-t-lg whitespace-nowrap shrink-0 border-b-[2.5px] transition-colors cursor-pointer ${
              activeView === 'dashboard'
                ? 'bg-[var(--sk-chip)] border-[var(--sk-pri)] text-[var(--sk-ink)] font-bold'
                : 'border-transparent text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
            }`}
          >
            Dashboard
          </button>
          <button
            type="button"
            aria-current={activeView === 'notes' ? 'page' : undefined}
            onClick={() =>
              handleDesktopNav({ view: 'notes', subject: activeSubject, chapterId: 1, topicId: '1.1' })
            }
            className={`px-2 py-1.5 rounded-t-lg whitespace-nowrap shrink-0 border-b-[2.5px] transition-colors cursor-pointer ${
              activeView === 'notes'
                ? 'bg-[var(--sk-chip)] border-[var(--sk-pri)] text-[var(--sk-ink)] font-bold'
                : 'border-transparent text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
            }`}
          >
            Study Notes
          </button>
          <button
            type="button"
            aria-current={activeView === 'past-papers' ? 'page' : undefined}
            onPointerEnter={() => preloadRouteView('past-papers')}
            onFocus={() => preloadRouteView('past-papers')}
            onClick={() => handleDesktopNav({ view: 'past-papers', subject: activeSubject })}
            className={`px-2 py-1.5 rounded-t-lg whitespace-nowrap shrink-0 border-b-[2.5px] transition-colors cursor-pointer ${
              activeView === 'past-papers'
                ? 'bg-[var(--sk-chip)] border-[var(--sk-pri)] text-[var(--sk-ink)] font-bold'
                : 'border-transparent text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
            }`}
          >
            Past Papers
          </button>

          {/* Topical hover/click dropdown: Practice Test & Topical Paper only */}
          <div
            ref={topicalDropdownRef}
            className="relative"
            onPointerDown={(e) => {
              lastPointerTypeRef.current = e.pointerType || 'mouse';
              clearHoverCloseTimer();
            }}
            onPointerEnter={(e) => {
              lastPointerTypeRef.current = e.pointerType || 'mouse';
              preloadRouteView('practice');
              dispatchTopicalDropdown({
                type: 'mouseEnter',
                pointerType: e.pointerType,
              });
            }}
            onMouseEnter={() => {
              preloadRouteView('practice');
              if (lastPointerTypeRef.current !== 'touch') {
                dispatchTopicalDropdown({
                  type: 'mouseEnter',
                  pointerType: lastPointerTypeRef.current,
                });
              }
            }}
            onMouseLeave={() => {
              if (lastPointerTypeRef.current !== 'touch') {
                dispatchTopicalDropdown({ type: 'mouseLeave' });
              }
            }}
          >
            <button
              type="button"
              aria-expanded={topicalMenuOpen}
              aria-controls="topical-nav-dropdown"
              onFocus={() => preloadRouteView('practice')}
              onClick={() => {
                preloadRouteView('practice');
                dispatchTopicalDropdown({ type: 'clickButton' });
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  dispatchTopicalDropdown({ type: 'keyOpen' });
                }
              }}
              className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-t-lg whitespace-nowrap shrink-0 border-b-[2.5px] transition-colors cursor-pointer ${
                activeView === 'practice' && activePracticeSection !== 'mock-builder'
                  ? 'bg-[var(--sk-chip)] border-[var(--sk-pri)] text-[var(--sk-ink)] font-bold'
                  : 'border-transparent text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
              }`}
            >
              <span>Topical</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  topicalMenuOpen ? 'rotate-180 text-[var(--sk-pri)]' : ''
                }`}
              />
            </button>

            {topicalMenuOpen && (
              <div
                id="topical-nav-dropdown"
                data-testid="topical-nav-dropdown"
                className="absolute left-0 top-full pt-1.5 w-64 z-50"
              >
                <div className="bg-white border-2 border-[var(--sk-ink)] rounded-2xl shadow-[4px_5px_0_var(--sk-soft)] p-1.5 space-y-1">
                  <button
                    type="button"
                    onClick={() => navigateTopical('practice-test')}
                    className={`w-full text-left px-3 py-2.5 rounded-xl flex items-start gap-2.5 transition-colors cursor-pointer ${
                      activeView === 'practice' && activePracticeSection === 'practice-test'
                        ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)] border border-[var(--sk-pri-bright)]'
                        : 'text-[var(--sk-ink)] hover:bg-[var(--sk-surface)] border border-transparent'
                    }`}
                  >
                    <ClipboardCheck className="w-4 h-4 mt-0.5 text-[var(--sk-pri)] shrink-0" />
                    <div>
                      <div className="text-xs font-bold leading-tight">Practice Test</div>
                      <div className="text-[11px] font-normal text-[var(--sk-dim)] mt-0.5">
                        {activeSubject === '0606'
                          ? 'Web 0606 Paper 1 & Paper 2 mocks'
                          : 'Web mock exams & chapter drills'}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTopical('topical-paper')}
                    className={`w-full text-left px-3 py-2.5 rounded-xl flex items-start gap-2.5 transition-colors cursor-pointer ${
                      activeView === 'practice' && activePracticeSection === 'topical-paper'
                        ? 'bg-[var(--sk-acc-soft)] text-[var(--sk-ink)] border border-[var(--sk-acc)]'
                        : 'text-[var(--sk-ink)] hover:bg-[var(--sk-surface)] border border-transparent'
                    }`}
                  >
                    <FileText className="w-4 h-4 mt-0.5 text-[var(--sk-acc)] shrink-0" />
                    <div>
                      <div className="text-xs font-bold leading-tight">Topical Paper</div>
                      <div className="text-[11px] font-normal text-[var(--sk-dim)] mt-0.5">
                        {activeSubject === '0606'
                          ? '28 annotatable 0606 topical PDFs'
                          : '78 annotatable Q + MS PDFs'}
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            aria-current={
              activeView === 'practice' && activePracticeSection === 'mock-builder'
                ? 'page'
                : undefined
            }
            onPointerEnter={() => preloadRouteView('practice')}
            onFocus={() => preloadRouteView('practice')}
            onClick={() =>
              handleDesktopNav({ view: 'practice', subject: activeSubject, mode: 'mock-builder' })
            }
            className={`inline-flex items-center gap-1.5 px-2 py-1.5 rounded-t-lg whitespace-nowrap shrink-0 border-b-[2.5px] transition-colors cursor-pointer ${
              activeView === 'practice' && activePracticeSection === 'mock-builder'
                ? 'bg-[var(--sk-chip)] border-[var(--sk-pri)] text-[var(--sk-ink)] font-bold'
                : 'border-transparent text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
            <span>AI Mock Generator</span>
          </button>

          <button
            type="button"
            aria-current={activeView === 'practice-session' ? 'page' : undefined}
            onPointerEnter={() => preloadRouteView('practice-session')}
            onFocus={() => preloadRouteView('practice-session')}
            onClick={() => handleDesktopNav({ view: 'practice-session', subject: activeSubject })}
            className={`px-2 py-1.5 rounded-t-lg whitespace-nowrap shrink-0 border-b-[2.5px] transition-colors cursor-pointer ${
              activeView === 'practice-session'
                ? 'bg-[var(--sk-chip)] border-[var(--sk-pri)] text-[var(--sk-ink)] font-bold'
                : 'border-transparent text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
            }`}
          >
            Practice Session
          </button>

          <button
            type="button"
            aria-current={activeView === 'flashcards' ? 'page' : undefined}
            onPointerEnter={() => preloadRouteView('flashcards')}
            onFocus={() => preloadRouteView('flashcards')}
            onClick={() => handleDesktopNav({ view: 'flashcards', subject: activeSubject })}
            className={`px-2 py-1.5 rounded-t-lg whitespace-nowrap shrink-0 border-b-[2.5px] transition-colors cursor-pointer ${
              activeView === 'flashcards'
                ? 'bg-[var(--sk-chip)] border-[var(--sk-pri)] text-[var(--sk-ink)] font-bold'
                : 'border-transparent text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
            }`}
          >
            Flashcards
          </button>
        </nav>

        {/* Zone 3: Subject switcher + 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-2 lg:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Select Cambridge IGCSE subject"
            data-testid="subject-switcher"
            className="inline-flex items-center gap-0.5 sk-tabs shrink-0"
          >
            {(['0580', '0606'] as const).map((code) => (
              <button
                key={code}
                type="button"
                data-testid={`subject-btn-${code}`}
                data-active={activeSubject === code}
                aria-pressed={activeSubject === code}
                onPointerEnter={() => void loadSubjectSyllabus(code).catch(() => undefined)}
                onFocus={() => void loadSubjectSyllabus(code).catch(() => undefined)}
                onClick={() => {
                  if (activeSubject !== code) {
                    onSwitchSubject(code);
                  }
                }}
                title={
                  code === '0580'
                    ? 'Cambridge IGCSE Mathematics (0580) · Blue Theme'
                    : 'Cambridge IGCSE Additional Mathematics (0606) · Red Theme'
                }
                className="px-2 sm:px-2.5 py-1 text-[11px] lg:text-xs font-mono font-bold cursor-pointer whitespace-nowrap shrink-0 sk-tab"
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onPointerEnter={() => preloadRouteView('practice')}
            onFocus={() => preloadRouteView('practice')}
            onClick={(e) => {
              triggerSakugaBurst(e, getActiveSubjectVfxVariant('primary'), 'GO!');
              onStartQuickMock();
            }}
            className="hidden xl:inline-flex items-center justify-center px-3.5 py-2 text-xs font-bold sk-btn-primary whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sk-ink)]"
          >
            Start Mock Exam
          </button>
          <button
            type="button"
            data-testid="mobile-menu-toggle-btn"
            onClick={onToggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-xl border-[1.5px] border-[var(--sk-line)] text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet active-page strip so users always see which page is open after the drawer closes */}
      <div className="lg:hidden border-t border-[var(--sk-line)] bg-[var(--sk-surface)] px-4 sm:px-6 py-1.5 flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[var(--sk-pri)] shrink-0" aria-hidden="true" />
          <span className="text-[var(--sk-dim)] font-medium shrink-0">Page:</span>
          <strong
            data-testid="mobile-active-page"
            className="font-display font-bold text-[var(--sk-ink)] truncate"
          >
            {activePageLabel}
          </strong>
        </div>
        <span className="font-mono text-[11px] font-semibold text-[var(--sk-dim)] shrink-0">
          IGCSE {activeSubject}
        </span>
      </div>

      {mobileMenuOpen && (
        <div
          data-testid="mobile-nav-drawer"
          className="lg:hidden border-t-[1.5px] border-[var(--sk-line)] bg-white px-4 sm:px-6 py-3 space-y-1 max-h-[calc(100dvh-6rem)] overflow-y-auto shadow-lg"
        >
          <div className="pb-2 mb-1 border-b border-[var(--sk-line)]">
            <div className="px-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--sk-dim)]">
              Syllabus Subject
            </div>
            <div className="grid grid-cols-2 gap-1.5 sk-tabs">
              <button
                type="button"
                data-active={activeSubject === '0580'}
                onClick={() => {
                  onCloseMobileMenu();
                  if (activeSubject !== '0580') onSwitchSubject('0580');
                }}
                className="px-2.5 py-1.5 text-xs font-bold sk-tab cursor-pointer whitespace-nowrap"
              >
                0580 Maths
              </button>
              <button
                type="button"
                data-active={activeSubject === '0606'}
                onClick={() => {
                  onCloseMobileMenu();
                  if (activeSubject !== '0606') onSwitchSubject('0606');
                }}
                className="px-2.5 py-1.5 text-xs font-bold sk-tab cursor-pointer whitespace-nowrap"
              >
                0606 Add Maths
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-current={activeView === 'dashboard' ? 'page' : undefined}
            onClick={() => {
              onCloseMobileMenu();
              onNavigate({ view: 'dashboard', subject: activeSubject });
            }}
            className={`block w-full text-left px-3 py-2.5 text-sm font-semibold rounded-xl cursor-pointer ${
              activeView === 'dashboard'
                ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)]'
                : 'text-[var(--sk-body)] hover:bg-[var(--sk-chip)]'
            }`}
          >
            Dashboard
          </button>
          <button
            type="button"
            aria-current={activeView === 'notes' ? 'page' : undefined}
            onClick={() => {
              onCloseMobileMenu();
              onNavigate({ view: 'notes', subject: activeSubject, chapterId: 1, topicId: '1.1' });
            }}
            className={`block w-full text-left px-3 py-2.5 text-sm font-semibold rounded-xl cursor-pointer ${
              activeView === 'notes'
                ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)]'
                : 'text-[var(--sk-body)] hover:bg-[var(--sk-chip)]'
            }`}
          >
            Study Notes
          </button>
          <button
            type="button"
            aria-current={activeView === 'past-papers' ? 'page' : undefined}
            onClick={() => {
              onCloseMobileMenu();
              onNavigate({ view: 'past-papers', subject: activeSubject });
            }}
            className={`block w-full text-left px-3 py-2.5 text-sm font-semibold rounded-xl cursor-pointer ${
              activeView === 'past-papers'
                ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)]'
                : 'text-[var(--sk-body)] hover:bg-[var(--sk-chip)]'
            }`}
          >
            Past Papers
          </button>

          <div className="pt-1 pb-0.5">
            <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--sk-dim)]">
              Topical
            </div>
            <div className="pl-2 space-y-1">
              <button
                type="button"
                aria-current={
                  activeView === 'practice' && activePracticeSection === 'practice-test'
                    ? 'page'
                    : undefined
                }
                onClick={() => {
                  onCloseMobileMenu();
                  onNavigate({ view: 'practice', subject: activeSubject, mode: 'practice-test' });
                }}
                className={`block w-full text-left px-3 py-2 text-sm font-semibold rounded-xl cursor-pointer ${
                  activeView === 'practice' && activePracticeSection === 'practice-test'
                    ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)]'
                    : 'text-[var(--sk-body)] hover:bg-[var(--sk-chip)]'
                }`}
              >
                Practice Test
              </button>
              <button
                type="button"
                aria-current={
                  activeView === 'practice' && activePracticeSection === 'topical-paper'
                    ? 'page'
                    : undefined
                }
                onClick={() => {
                  onCloseMobileMenu();
                  onNavigate({ view: 'practice', subject: activeSubject, mode: 'topical-paper' });
                }}
                className={`block w-full text-left px-3 py-2 text-sm font-semibold rounded-xl cursor-pointer ${
                  activeView === 'practice' && activePracticeSection === 'topical-paper'
                    ? 'bg-[var(--sk-acc-soft)] text-[var(--sk-ink)]'
                    : 'text-[var(--sk-body)] hover:bg-[var(--sk-chip)]'
                }`}
              >
                Topical Paper
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-current={
              activeView === 'practice' && activePracticeSection === 'mock-builder'
                ? 'page'
                : undefined
            }
            onClick={() => {
              onCloseMobileMenu();
              onNavigate({ view: 'practice', subject: activeSubject, mode: 'mock-builder' });
            }}
            className={`flex items-center gap-2 w-full text-left px-3 py-2.5 text-sm font-semibold rounded-xl cursor-pointer ${
              activeView === 'practice' && activePracticeSection === 'mock-builder'
                ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)]'
                : 'text-[var(--sk-body)] hover:bg-[var(--sk-chip)]'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[var(--sk-pri)] shrink-0" />
            <span>AI Mock Generator</span>
          </button>

          <button
            type="button"
            aria-current={activeView === 'practice-session' ? 'page' : undefined}
            onClick={() => {
              onCloseMobileMenu();
              onNavigate({ view: 'practice-session', subject: activeSubject });
            }}
            className={`block w-full text-left px-3 py-2.5 text-sm font-semibold rounded-xl cursor-pointer ${
              activeView === 'practice-session'
                ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)]'
                : 'text-[var(--sk-body)] hover:bg-[var(--sk-chip)]'
            }`}
          >
            Practice Session
          </button>

          <button
            type="button"
            aria-current={activeView === 'flashcards' ? 'page' : undefined}
            onClick={() => {
              onCloseMobileMenu();
              onNavigate({ view: 'flashcards', subject: activeSubject });
            }}
            className={`block w-full text-left px-3 py-2.5 text-sm font-semibold rounded-xl cursor-pointer ${
              activeView === 'flashcards'
                ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)]'
                : 'text-[var(--sk-body)] hover:bg-[var(--sk-chip)]'
            }`}
          >
            Flashcards
          </button>

          <div className="pt-2 mt-1 border-t border-[var(--sk-line)] space-y-1">
            <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--sk-dim)]">
              Study Sidebar Tools
            </div>
            <button
              type="button"
              onClick={() => {
                onCloseMobileMenu();
                onOpenFormulaSheet();
              }}
              className="block w-full text-left px-3 py-2 text-sm font-semibold rounded-xl text-[var(--sk-body)] hover:bg-[var(--sk-chip)] cursor-pointer"
            >
              Formula Sheet
            </button>
            <button
              type="button"
              onClick={() => {
                onCloseMobileMenu();
                onOpenGraphTool();
              }}
              className="block w-full text-left px-3 py-2 text-sm font-semibold rounded-xl text-[var(--sk-body)] hover:bg-[var(--sk-chip)] cursor-pointer"
            >
              Graph Tool
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              triggerSakugaBurst(e, getActiveSubjectVfxVariant('primary'), 'GO!');
              onCloseMobileMenu();
              onStartQuickMock();
            }}
            className="block w-full text-center mt-2 px-4 py-2.5 text-xs font-bold sk-btn-primary cursor-pointer"
          >
            Start Mock Exam
          </button>
        </div>
      )}
    </header>
  );
};
