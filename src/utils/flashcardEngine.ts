import type { SubjectCode, SyllabusChapter } from '../types/syllabus';

export type FlashcardSource = 'formula' | 'rule' | 'summary' | 'custom';
export type FlashcardMasteryStatus = 'new' | 'review' | 'mastered';

export interface FlashcardItem {
  id: string;
  subject: SubjectCode;
  chapterId: number;
  chapterTitle: string;
  topicId: string;
  topicTitle: string;
  source: FlashcardSource;
  front: string;
  back: string;
  hint?: string;
}

export const CUSTOM_FLASHCARDS_STORAGE_KEY = 'rifkis_notes_custom_flashcards_v1';
export const FLASHCARD_MASTERY_STORAGE_KEY = 'rifkis_notes_flashcard_mastery_v1';

export function buildAutoFlashcardsFromSyllabus(
  subject: SubjectCode,
  chapters: SyllabusChapter[]
): FlashcardItem[] {
  const cards: FlashcardItem[] = [];

  for (const chapter of chapters) {
    for (const subtopic of chapter.subtopics) {
      // 1. Key Formulas (KaTeX math back)
      subtopic.keyFormulas.forEach((f, idx) => {
        const noteSuffix = f.note ? `\n\n${f.note}` : '';
        cards.push({
          id: `auto:${subject}:${subtopic.id}:formula:${idx}`,
          subject,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          topicId: subtopic.id,
          topicTitle: subtopic.title,
          source: 'formula',
          front: `${f.label} (${subtopic.code} ${subtopic.title})`,
          back: `$$${f.latex}$$${noteSuffix}`,
          hint: subtopic.summary,
        });
      });

      // 2. Key Findings & Underlined Exam Rules
      subtopic.keyFindings?.forEach((kf, idx) => {
        const extra = kf.noteBox ? `\n\nTip: ${kf.noteBox}` : '';
        cards.push({
          id: `auto:${subject}:${subtopic.id}:rule:${idx}`,
          subject,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          topicId: subtopic.id,
          topicTitle: subtopic.title,
          source: 'rule',
          front: `Key Rule: ${kf.title} (${subtopic.code})`,
          back: `${kf.finding}${extra}`,
          hint: `Chapter ${chapter.id}: ${chapter.title}`,
        });
      });

      // 3. Rapid Exam Summary OR Quick Check recall card
      if (subtopic.rapidSummary && subtopic.rapidSummary.length > 0) {
        subtopic.rapidSummary.slice(0, 2).forEach((rs, idx) => {
          cards.push({
            id: `auto:${subject}:${subtopic.id}:summary:${idx}`,
            subject,
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            topicId: subtopic.id,
            topicTitle: subtopic.title,
            source: 'summary',
            front: `${rs.rule} — explain or state the rule (${subtopic.code})`,
            back: rs.detail,
            hint: subtopic.title,
          });
        });
      } else if (subtopic.quickCheck) {
        cards.push({
          id: `auto:${subject}:${subtopic.id}:summary:0`,
          subject,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          topicId: subtopic.id,
          topicTitle: subtopic.title,
          source: 'summary',
          front: subtopic.quickCheck.prompt,
          back: `Answer: ${subtopic.quickCheck.answer}${subtopic.quickCheck.unit ?? ''}\n\n${subtopic.quickCheck.solution}`,
          hint: subtopic.quickCheck.hint,
        });
      }
    }
  }

  return cards;
}

export function loadCustomFlashcards(): FlashcardItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_FLASHCARDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (c): c is FlashcardItem =>
        Boolean(c) &&
        typeof c === 'object' &&
        typeof (c as Partial<FlashcardItem>).id === 'string' &&
        typeof (c as Partial<FlashcardItem>).front === 'string' &&
        typeof (c as Partial<FlashcardItem>).back === 'string'
    );
  } catch {
    return [];
  }
}

export function saveCustomFlashcards(cards: FlashcardItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CUSTOM_FLASHCARDS_STORAGE_KEY, JSON.stringify(cards));
  } catch {
    // ignore storage quota errors
  }
}

export function loadFlashcardMasteryMap(): Record<string, FlashcardMasteryStatus> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(FLASHCARD_MASTERY_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const safe: Record<string, FlashcardMasteryStatus> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (v === 'new' || v === 'review' || v === 'mastered') {
        safe[k] = v;
      }
    }
    return safe;
  } catch {
    return {};
  }
}

export function saveFlashcardMasteryMap(map: Record<string, FlashcardMasteryStatus>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FLASHCARD_MASTERY_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function filterFlashcards(params: {
  cards: FlashcardItem[];
  subject: SubjectCode;
  chapterId: number | 'all';
  sourceFilter: 'all' | 'auto' | 'custom' | 'review';
  searchQuery: string;
  masteryMap: Record<string, FlashcardMasteryStatus>;
}): FlashcardItem[] {
  const { cards, subject, chapterId, sourceFilter, searchQuery, masteryMap } = params;
  const q = searchQuery.trim().toLowerCase();

  return cards.filter((card) => {
    if (card.subject !== subject) return false;
    if (chapterId !== 'all' && card.chapterId !== chapterId) return false;
    if (sourceFilter === 'custom' && card.source !== 'custom') return false;
    if (sourceFilter === 'auto' && card.source === 'custom') return false;
    if (sourceFilter === 'review') {
      const status = masteryMap[card.id] ?? 'new';
      if (status === 'mastered') return false;
    }
    if (q) {
      const hay = `${card.front} ${card.back} ${card.topicId} ${card.topicTitle}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function countFlashcardMastery(
  cards: FlashcardItem[],
  masteryMap: Record<string, FlashcardMasteryStatus>
): { total: number; mastered: number; review: number; unseen: number } {
  let mastered = 0;
  let review = 0;
  let unseen = 0;

  for (const card of cards) {
    const st = masteryMap[card.id] ?? 'new';
    if (st === 'mastered') mastered += 1;
    else if (st === 'review') review += 1;
    else unseen += 1;
  }

  return { total: cards.length, mastered, review, unseen };
}

export function shuffleFlashcards<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
