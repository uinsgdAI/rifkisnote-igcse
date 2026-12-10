import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Clock, Layers, Lightbulb, PenTool, X } from 'lucide-react';
import type { PracticeMethodId } from '../utils/practiceSessionEngine';

interface PracticeMethodTutorialModalProps {
  open: boolean;
  activeMethod: PracticeMethodId;
  onClose: () => void;
  onApplyMethod: (method: PracticeMethodId) => void;
}

interface MethodTutorialSpec {
  id: PracticeMethodId;
  title: string;
  shortLabel: string;
  goal: string;
  whenToUse: string;
  steps: Array<{
    num: string;
    heading: string;
    detail: string;
  }>;
}

const METHOD_TUTORIALS: MethodTutorialSpec[] = [
  {
    id: 'blank-solve',
    title: 'Blank Solve Method',
    shortLabel: 'Blank Solve',
    goal: 'Train pure first-principles reasoning with zero hints, instant formulas, or multiple-choice guessing.',
    whenToUse: 'Best when testing whether you can start and structure an unfamiliar problem independently from a blank page.',
    steps: [
      {
        num: '01.',
        heading: 'Mix Past Papers, Generated Drills & Difficulty',
        detail: 'Pick Topical & Past Papers, Generated Variants, or Study Notes—and tune Level between Easy (foundation), Medium, or Challenging (stretch).',
      },
      {
        num: '02.',
        heading: 'Frame Your Reasoning (Doing Math)',
        detail: 'Note what is given and required, then pick or write an opening strategy before computing.',
      },
      {
        num: '03.',
        heading: 'Work on the Scratchpad Canvas',
        detail: 'Use Pen with Dots/Grid paper, and hold at the end of a stroke for 0.5s to snap clean straight lines.',
      },
      {
        num: '04.',
        heading: 'Reveal Mark Scheme & Synced Notes',
        detail: 'Click Check & Reveal Method to unlock the M1/A1 mark scheme, key formulas, matching Topical Paper PDFs, and auto-queue into the 48-hour rule.',
      },
    ],
  },
  {
    id: 'pyramid-build',
    title: 'Pyramid Build',
    shortLabel: 'Pyramid Build',
    goal: 'Build chapter mastery tier by tier: starting from Easy foundational concepts up to Challenging topical/past-paper synthesis.',
    whenToUse: 'Best when diving into a 0580 or 0606 chapter systematically before tackling tough multi-concept exam questions.',
    steps: [
      {
        num: '01.',
        heading: 'Choose a Chapter Pyramid',
        detail: 'Select the chapter you want to master from the Chapter Pyramid dropdown.',
      },
      {
        num: '02.',
        heading: 'Clear Tier 1 · Easy Base',
        detail: 'Start with Easy generated setups and core questions to build intuition and unlock Tier 2 · Medium Connected.',
      },
      {
        num: '03.',
        heading: 'Conquer Tier 3 · Challenging Peak',
        detail: 'Step up to Challenging topical & past-paper synthesis questions after Tier 2 (or toggle Unlock All Tiers to jump freely).',
      },
      {
        num: '04.',
        heading: 'Diagnose Concept Gaps',
        detail: 'Flagging Still Unsure / Concept Gap on an upper tier prompts a step-down check so weak foundations are reinforced.',
      },
    ],
  },
  {
    id: 'retrieval-48h',
    title: '48-Hour Retrieval Rule',
    shortLabel: '48h Rule',
    goal: 'Lock concepts into long-term memory through active retesting that adapts difficulty from Easy recovery up to Challenging retention checks.',
    whenToUse: 'Use at the start of every study session to retest topics marked Due Now.',
    steps: [
      {
        num: '01.',
        heading: 'Automatic Queue Scheduling',
        detail: 'Topics practiced in Blank Solve or flagged in Pyramid Build are automatically scheduled for retesting in 48 hours.',
      },
      {
        num: '02.',
        heading: 'Difficulty Adapts by Cycle',
        detail: 'Concept Gaps retest at Easy level to rebuild confidence; Cycle 1 tests at Medium exam standard; Cycle 2+ (7-day check) steps up to Challenging synthesis.',
      },
      {
        num: '03.',
        heading: 'Advance to Retained or Reset 48h',
        detail: 'Marking Mastered Independently advances the topic to longer reinforcement; arithmetic slips or gaps reset the 48-hour timer.',
      },
      {
        num: '04.',
        heading: 'Instant Preview (+48 Hours)',
        detail: 'Want to test the 48-hour flow immediately? Click Simulate +48 Hours in the queue header anytime.',
      },
    ],
  },
  {
    id: 'concepts-why',
    title: 'Key Concepts & Common "Why?"',
    shortLabel: 'Concepts & Why?',
    goal: 'Master first-principles intuition—understand "What is a function?", "What is a logarithm?", and common "Why?" exam questions before memorising rules.',
    whenToUse: 'Use whenever a formula feels mechanical or you want to lock down conceptual definitions and avoid common exam misconceptions.',
    steps: [
      {
        num: '01.',
        heading: 'Filter by Key Concepts or Common "Why?"',
        detail: 'Focus on foundational definitions ("What is...?") or conceptual intuition questions ("Why flip inequality signs?", "Why +c?"), or pick directly by chapter.',
      },
      {
        num: '02.',
        heading: 'Explain First in Your Own Words',
        detail: 'Draft your explanation on the left or sketch a diagram on the right scratchpad before revealing the breakdown—active recall beats passive reading.',
      },
      {
        num: '03.',
        heading: 'Compare Intuition, Exam Rule & Pitfalls',
        detail: 'Inspect the everyday intuition, exact Cambridge mark-scheme definition, concrete Example vs Non-Example, and common exam traps.',
      },
      {
        num: '04.',
        heading: 'Jump Straight to Exam Practice',
        detail: 'Practice problems on that exact topic via Blank Solve, review Study Notes, or save the concept into your 48-Hour Retrieval queue.',
      },
    ],
  },
];

export const PracticeMethodTutorialModal: React.FC<PracticeMethodTutorialModalProps> = ({
  open,
  activeMethod,
  onClose,
  onApplyMethod,
}) => {
  const [selectedTab, setSelectedTab] = useState<PracticeMethodId>(activeMethod);

  useEffect(() => {
    if (open) {
      setSelectedTab(activeMethod);
    }
  }, [open, activeMethod]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activeSpec =
    METHOD_TUTORIALS.find((m) => m.id === selectedTab) ?? METHOD_TUTORIALS[0];

  const renderMethodIcon = (id: PracticeMethodId) => {
    if (id === 'blank-solve') return <PenTool className="w-3.5 h-3.5 text-[var(--sk-pri)] shrink-0" />;
    if (id === 'pyramid-build') return <Layers className="w-3.5 h-3.5 text-[var(--sk-acc)] shrink-0" />;
    if (id === 'concepts-why') return <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0" />;
    return <Clock className="w-3.5 h-3.5 text-[var(--sk-pri)] shrink-0" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="practice-tutorial-title"
        data-testid="practice-tutorial-modal"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90dvh] flex flex-col bg-white border-2 border-[var(--sk-ink)] rounded-2xl shadow-[6px_7px_0_var(--sk-soft)] overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-5 py-4 bg-[var(--sk-surface)] border-b border-[var(--sk-line)] flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--sk-dim)]">
              <BookOpen className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
              <span>Practice Session Guide · Doing Math</span>
            </div>
            <h2
              id="practice-tutorial-title"
              className="font-display text-lg sm:text-xl font-extrabold text-[var(--sk-ink)] text-balance"
            >
              Guide to 4 Active Learning Methods
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close method guide"
            data-testid="close-tutorial-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl border border-[var(--sk-line)] bg-white text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Method Selector Tabs */}
        <div className="px-5 pt-4 pb-2 border-b border-[var(--sk-line)] bg-white">
          <div
            role="tablist"
            aria-label="Choose method tutorial"
            className="grid grid-cols-2 sm:grid-cols-4 sk-tabs w-full"
          >
            {METHOD_TUTORIALS.map((spec) => (
              <button
                key={spec.id}
                type="button"
                role="tab"
                aria-selected={selectedTab === spec.id}
                data-active={selectedTab === spec.id}
                data-testid={`tutorial-tab-${spec.id}`}
                onClick={() => setSelectedTab(spec.id)}
                className="inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-bold sk-tab cursor-pointer whitespace-nowrap"
              >
                {renderMethodIcon(spec.id)}
                <span>{spec.shortLabel}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Tutorial Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <div className="space-y-1">
            <h3 className="font-display text-base font-extrabold text-[var(--sk-ink)]">
              {activeSpec.title}
            </h3>
            <p className="text-sm text-[var(--sk-body)] leading-relaxed">
              {activeSpec.goal}
            </p>
            <p className="text-xs text-[var(--sk-dim)]">
              <span className="font-bold text-[var(--sk-ink)]">When to use: </span>
              {activeSpec.whenToUse}
            </p>
          </div>

          <ol className="space-y-2.5">
            {activeSpec.steps.map((step) => (
              <li
                key={step.num}
                className="p-3 rounded-xl bg-[var(--sk-surface)] border border-[var(--sk-line)] flex items-start gap-3"
              >
                <span className="font-mono text-xs font-extrabold text-[var(--sk-pri)] pt-0.5 shrink-0 tabular-nums">
                  {step.num}
                </span>
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-[var(--sk-ink)]">
                    {step.heading}
                  </div>
                  <p className="text-xs text-[var(--sk-body)] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 bg-[var(--sk-surface)] border-t border-[var(--sk-line)] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[var(--sk-dim)]">
            Re-open anytime via the <strong className="text-[var(--sk-ink)]">Method Guide</strong> button.
          </span>
          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              data-testid="dismiss-tutorial-btn"
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-bold sk-btn-secondary cursor-pointer whitespace-nowrap"
            >
              Close
            </button>
            <button
              type="button"
              data-testid="apply-tutorial-method-btn"
              onClick={() => onApplyMethod(activeSpec.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold sk-btn-primary cursor-pointer whitespace-nowrap"
            >
              <span>Start {activeSpec.shortLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
