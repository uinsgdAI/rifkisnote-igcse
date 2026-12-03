import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Layers,
  Plus,
  RotateCw,
  Search,
  Shuffle,
  Trash2,
  X,
} from 'lucide-react';
import type { SubjectCode, SyllabusChapter } from '../types/syllabus';
import {
  buildAutoFlashcardsFromSyllabus,
  countFlashcardMastery,
  filterFlashcards,
  shuffleFlashcards,
  type FlashcardItem,
  type FlashcardMasteryStatus,
} from '../utils/flashcardEngine';
import { MathText } from './MathText';

interface FlashcardsViewProps {
  subject: SubjectCode;
  syllabus: SyllabusChapter[];
  customCards: FlashcardItem[];
  masteryMap: Record<string, FlashcardMasteryStatus>;
  onAddCustomCard: (card: Omit<FlashcardItem, 'id' | 'source'>) => void;
  onDeleteCustomCard: (cardId: string) => void;
  onSetCardMastery: (cardId: string, status: FlashcardMasteryStatus) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  subject,
  syllabus,
  customCards,
  masteryMap,
  onAddCustomCard,
  onDeleteCustomCard,
  onSetCardMastery,
}) => {
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'auto' | 'custom' | 'review'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shuffledSeed, setShuffledSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Add Custom Card Drawer
  const [showAddForm, setShowAddForm] = useState(false);
  const [newChapterId, setNewChapterId] = useState<number>(syllabus[0]?.id ?? 1);
  const [newTopicLabel, setNewTopicLabel] = useState('');
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newHint, setNewHint] = useState('');

  useEffect(() => {
    setChapterFilter('all');
    setCurrentIndex(0);
    setFlipped(false);
    setShowHint(false);
    setNewChapterId(syllabus[0]?.id ?? 1);
  }, [subject, syllabus]);

  const autoCards = useMemo(
    () => buildAutoFlashcardsFromSyllabus(subject, syllabus),
    [subject, syllabus]
  );

  const allSubjectCards = useMemo(
    () => [...customCards.filter((c) => c.subject === subject), ...autoCards],
    [customCards, autoCards, subject]
  );

  const masteryCounts = useMemo(
    () => countFlashcardMastery(allSubjectCards, masteryMap),
    [allSubjectCards, masteryMap]
  );

  const filteredCards = useMemo(() => {
    const filtered = filterFlashcards({
      cards: allSubjectCards,
      subject,
      chapterId: chapterFilter,
      sourceFilter,
      searchQuery,
      masteryMap,
    });
    return shuffledSeed > 0 ? shuffleFlashcards(filtered) : filtered;
  }, [allSubjectCards, subject, chapterFilter, sourceFilter, searchQuery, masteryMap, shuffledSeed]);

  useEffect(() => {
    setCurrentIndex(0);
    setFlipped(false);
    setShowHint(false);
  }, [chapterFilter, sourceFilter, searchQuery, shuffledSeed, subject]);

  const activeCard =
    filteredCards.length > 0
      ? filteredCards[Math.min(currentIndex, filteredCards.length - 1)]
      : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (!activeCard) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setFlipped(false);
        setShowHint(false);
        setCurrentIndex((i) => (i + 1) % filteredCards.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setFlipped(false);
        setShowHint(false);
        setCurrentIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCard, filteredCards.length]);

  const goNext = () => {
    if (filteredCards.length === 0) return;
    setFlipped(false);
    setShowHint(false);
    setCurrentIndex((i) => (i + 1) % filteredCards.length);
  };

  const goPrev = () => {
    if (filteredCards.length === 0) return;
    setFlipped(false);
    setShowHint(false);
    setCurrentIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleMarkAndAdvance = (status: FlashcardMasteryStatus) => {
    if (!activeCard) return;
    onSetCardMastery(activeCard.id, status);
    if (filteredCards.length > 1) {
      goNext();
    } else {
      setFlipped(false);
    }
  };

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    const front = newFront.trim();
    const back = newBack.trim();
    if (!front || !back) return;
    const ch = syllabus.find((c) => c.id === newChapterId) ?? syllabus[0];
    onAddCustomCard({
      subject,
      chapterId: ch?.id ?? 1,
      chapterTitle: ch?.title ?? 'General',
      topicId: newTopicLabel.trim() || `${ch?.id ?? 1}.0`,
      topicTitle: newTopicLabel.trim() || ch?.title || 'Custom Note',
      front,
      back,
      hint: newHint.trim() || undefined,
    });
    setNewFront('');
    setNewBack('');
    setNewHint('');
    setNewTopicLabel('');
    setShowAddForm(false);
    setSourceFilter('custom');
  };

  const activeStatus = activeCard ? masteryMap[activeCard.id] ?? 'new' : 'new';

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-7 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--sk-line)] pb-5">
        <div className="space-y-1">
          <div className="text-xs font-medium text-[var(--sk-dim)] font-mono tabular-nums">
            Cambridge IGCSE {subject} Active Recall · {masteryCounts.mastered} mastered ·{' '}
            {masteryCounts.review} needs review · {masteryCounts.unseen} unseen
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--sk-ink)] flex items-center gap-2.5">
            <Layers className="w-6 h-6 text-[var(--sk-pri)]" />
            Syllabus Flashcards
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShuffledSeed((s) => (s === 0 ? 1 : s + 1))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold sk-btn-subtle cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
            Shuffle Deck
          </button>
          <button
            type="button"
            data-testid="flashcards-add-btn"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold sk-btn-primary cursor-pointer"
          >
            {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            {showAddForm ? 'Close Form' : 'New Flashcard'}
          </button>
        </div>
      </div>

      {/* Add Custom Flashcard Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateCard}
          className="p-5 sm:p-6 sk-card-accent space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[var(--sk-ink)]">
              Create Custom {subject} Flashcard (Supports $LaTeX$)
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <label className="text-xs font-semibold text-[var(--sk-ink)]">
              Chapter
              <select
                value={newChapterId}
                onChange={(e) => setNewChapterId(Number(e.target.value))}
                className="mt-1 w-full px-3 py-2 text-xs sk-input"
              >
                {syllabus.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.id}. {ch.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-[var(--sk-ink)]">
              Topic Tag (optional)
              <input
                type="text"
                value={newTopicLabel}
                onChange={(e) => setNewTopicLabel(e.target.value)}
                placeholder="e.g. 4.8 Cyclic Quad"
                className="mt-1 w-full px-3 py-2 text-xs sk-input"
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <label className="text-xs font-semibold text-[var(--sk-ink)]">
              Front (Prompt / Question)
              <textarea
                rows={3}
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                placeholder="e.g. State the Quadratic Formula for $ax^2 + bx + c = 0$"
                className="mt-1 w-full px-3 py-2 text-xs sk-input"
                required
              />
            </label>
            <label className="text-xs font-semibold text-[var(--sk-ink)]">
              Back (Answer / Formula)
              <textarea
                rows={3}
                value={newBack}
                onChange={(e) => setNewBack(e.target.value)}
                placeholder="e.g. $$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$"
                className="mt-1 w-full px-3 py-2 text-xs sk-input"
                required
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              value={newHint}
              onChange={(e) => setNewHint(e.target.value)}
              placeholder="Optional memory hint..."
              aria-label="Optional flashcard hint"
              className="flex-1 min-w-[200px] px-3 py-2 text-xs sk-input"
            />
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold sk-btn-primary cursor-pointer"
            >
              Save Flashcard
            </button>
          </div>
        </form>
      )}

      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Flashcard deck filter"
          className="inline-flex flex-nowrap gap-1 sk-tabs self-start max-w-full overflow-x-auto"
        >
          {(
            [
              { id: 'all', label: `All (${allSubjectCards.length})` },
              { id: 'auto', label: `Notes & Formulas (${autoCards.length})` },
              {
                id: 'custom',
                label: `My Custom (${customCards.filter((c) => c.subject === subject).length})`,
              },
              { id: 'review', label: `Needs Review (${masteryCounts.review + masteryCounts.unseen})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={sourceFilter === tab.id}
              data-active={sourceFilter === tab.id}
              onClick={() => setSourceFilter(tab.id)}
              className="px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 sk-tab"
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter flashcards by chapter"
            value={chapterFilter}
            onChange={(e) =>
              setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            className="px-3 py-2 text-xs sk-input font-semibold"
          >
            <option value="all">All Chapters</option>
            {syllabus.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.id}. {ch.title}
              </option>
            ))}
          </select>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[var(--sk-dim)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cards..."
              aria-label="Search flashcards"
              className="pl-8 pr-3 py-2 text-xs sk-input w-48 sm:w-56"
            />
          </div>
        </div>
      </div>

      {/* Main Active Recall Card Stage */}
      {!activeCard ? (
        <section className="p-10 sk-card text-center space-y-3">
          <p className="text-sm font-semibold text-[var(--sk-ink)]">
            No flashcards match the current filter.
          </p>
          <p className="text-xs text-[var(--sk-dim)]">
            Try switching back to All Cards or create a new custom flashcard.
          </p>
        </section>
      ) : (
        <section className="max-w-3xl mx-auto space-y-4">
          {/* Card Progress Header */}
          <div className="flex items-center justify-between text-xs text-[var(--sk-dim)] font-mono tabular-nums">
            <span>
              Card {currentIndex + 1} of {filteredCards.length} · {activeCard.topicId}{' '}
              {activeCard.topicTitle}
            </span>
            <span className="font-sans font-bold text-[var(--sk-ink)]">
              {activeStatus === 'mastered'
                ? 'Status: Mastered'
                : activeStatus === 'review'
                  ? 'Status: Needs Review'
                  : 'Status: New'}
            </span>
          </div>

          {/* Interactive Card Surface */}
          <div className="p-6 sm:p-8 sk-card-accent bg-white min-h-[270px] flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[var(--sk-pri)]">
                {flipped ? 'Back · Answer & Key Formula' : 'Front · Active Recall Prompt'}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[var(--sk-dim)]">
                  {activeCard.source === 'custom'
                    ? 'Custom Card'
                    : activeCard.source === 'formula'
                      ? 'Formula'
                      : activeCard.source === 'rule'
                        ? 'Exam Rule'
                        : 'Summary'}
                </span>
                {activeCard.source === 'custom' && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomCard(activeCard.id)}
                    aria-label="Delete custom flashcard"
                    className="text-[var(--sk-mute)] hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              data-testid="flashcard-flip-surface"
              onClick={() => setFlipped((f) => !f)}
              className="flex-1 flex flex-col items-center justify-center text-center py-4 px-2 cursor-pointer rounded-xl hover:bg-[var(--sk-surface)]/50 transition-colors"
            >
              <div className="text-base sm:text-lg font-semibold text-[var(--sk-ink)] leading-relaxed max-w-2xl whitespace-pre-line">
                <MathText text={flipped ? activeCard.back : activeCard.front} />
              </div>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--sk-line)]">
              <div className="flex items-center gap-2">
                {activeCard.hint && !flipped && (
                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--sk-dim)] hover:text-[var(--sk-ink)] cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {showHint ? 'Hide Hint' : 'Show Hint'}
                  </button>
                )}
                {showHint && !flipped && activeCard.hint && (
                  <span className="text-xs text-[var(--sk-dim)] italic">
                    <MathText text={activeCard.hint} />
                  </span>
                )}
              </div>

              <button
                type="button"
                data-testid="flashcard-flip-btn"
                onClick={() => setFlipped((f) => !f)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold sk-btn-subtle cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
                {flipped ? 'Show Front (Space)' : 'Reveal Answer (Space)'}
              </button>
            </div>
          </div>

          {/* Review Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1 px-4 py-2 text-xs font-bold sk-btn-subtle cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="flashcard-mark-review-btn"
                onClick={() => handleMarkAndAdvance('review')}
                className="px-4 py-2 text-xs font-bold sk-btn-secondary cursor-pointer"
              >
                Needs Review
              </button>
              <button
                type="button"
                data-testid="flashcard-mark-mastered-btn"
                onClick={() => handleMarkAndAdvance('mastered')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold sk-btn-primary cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Mastered
              </button>
            </div>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1 px-4 py-2 text-xs font-bold sk-btn-subtle cursor-pointer"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
