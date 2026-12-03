import type { SubjectCode } from '../types/syllabus';

export type MockPaperCode0580 = 'P1' | 'P2' | 'P3' | 'P4';
export type MockPaperCode0606 = 'P1' | 'P2';
export type MockPaperCode = MockPaperCode0580 | MockPaperCode0606;
export type MockDifficulty = 'Standard' | 'Challenging' | 'Exam-Ready';

export interface MockPaperSpec {
  subject: SubjectCode;
  paperCode: MockPaperCode;
  label: string;
  shortLabel: string;
  tier: 'Core' | 'Extended';
  calculatorMode: 'Non-Calculator' | 'Calculator';
  defaultDurationMinutes: number;
  defaultTotalMarks: number;
  defaultFocus: string;
}

export interface MockExamSlot {
  id: string; // e.g. '0580-p2-m1'
  subject: SubjectCode;
  paperCode: MockPaperCode;
  slotIndex: 1 | 2 | 3 | 4;
  title: string;
  difficulty: MockDifficulty;
  focusSummary: string;
  durationMinutes: number;
  totalMarks: number;
  qpUploaded: boolean;
  msUploaded: boolean;
  qpFilename?: string;
  msFilename?: string;
  qpSizeBytes?: number;
  msSizeBytes?: number;
  updatedAt?: string;
}

export const MOCK_PAPER_SPECS: MockPaperSpec[] = [
  {
    subject: '0580',
    paperCode: 'P1',
    label: 'Paper 1 — Core Non-Calculator',
    shortLabel: 'Paper 1 (Core)',
    tier: 'Core',
    calculatorMode: 'Non-Calculator',
    defaultDurationMinutes: 90,
    defaultTotalMarks: 80,
    defaultFocus: 'Number, Fractions, Basic Algebra, Angles & Mensuration (Non-Calc)',
  },
  {
    subject: '0580',
    paperCode: 'P2',
    label: 'Paper 2 — Extended Non-Calculator',
    shortLabel: 'Paper 2 (Ext Non-Calc)',
    tier: 'Extended',
    calculatorMode: 'Non-Calculator',
    defaultDurationMinutes: 120,
    defaultTotalMarks: 100,
    defaultFocus: 'Surds, Indices, Sequences, Circle Theorems, Vectors & Differentiation',
  },
  {
    subject: '0580',
    paperCode: 'P3',
    label: 'Paper 3 — Core Calculator',
    shortLabel: 'Paper 3 (Core Calc)',
    tier: 'Core',
    calculatorMode: 'Calculator',
    defaultDurationMinutes: 90,
    defaultTotalMarks: 80,
    defaultFocus: 'Percentages, Currency, Pythagoras, Statistics & Transformations',
  },
  {
    subject: '0580',
    paperCode: 'P4',
    label: 'Paper 4 — Extended Calculator',
    shortLabel: 'Paper 4 (Ext Calc)',
    tier: 'Extended',
    calculatorMode: 'Calculator',
    defaultDurationMinutes: 120,
    defaultTotalMarks: 100,
    defaultFocus: 'Extended Trigonometry, 3D Mensuration, Probability Trees & Histograms',
  },
  {
    subject: '0606',
    paperCode: 'P1',
    label: 'Paper 1 — 0606 Non-Calculator',
    shortLabel: 'Paper 1 (Non-Calc)',
    tier: 'Extended',
    calculatorMode: 'Non-Calculator',
    defaultDurationMinutes: 120,
    defaultTotalMarks: 80,
    defaultFocus: 'Functions, Quadratics, Logs, Trig Identities, Binomial & Calculus',
  },
  {
    subject: '0606',
    paperCode: 'P2',
    label: 'Paper 2 — 0606 Calculator',
    shortLabel: 'Paper 2 (Calc)',
    tier: 'Extended',
    calculatorMode: 'Calculator',
    defaultDurationMinutes: 120,
    defaultTotalMarks: 80,
    defaultFocus: 'Circular Measure, Linear Law, Vectors, Kinematics & Integration',
  },
];

export const MOCK_SLOTS_PER_PAPER = 4;

export function getPaperSpecsForSubject(subject: SubjectCode): MockPaperSpec[] {
  return MOCK_PAPER_SPECS.filter((s) => s.subject === subject);
}

export function buildSlotId(
  subject: SubjectCode,
  paperCode: MockPaperCode,
  slotIndex: 1 | 2 | 3 | 4
): string {
  return `${subject}-${paperCode.toLowerCase()}-m${slotIndex}`;
}

export interface ParsedMockSlotId {
  subject: SubjectCode;
  paperCode: MockPaperCode;
  slotIndex: 1 | 2 | 3 | 4;
}

export function validateSlotId(slotId: string): ParsedMockSlotId | null {
  const match = slotId.match(/^(0580-p[1-4]|0606-p[1-2])-m([1-4])$/);
  if (!match) return null;
  const [subjectRaw, paperRaw] = match[1].split('-');
  return {
    subject: subjectRaw as SubjectCode,
    paperCode: paperRaw.toUpperCase() as MockPaperCode,
    slotIndex: Number(match[2]) as 1 | 2 | 3 | 4,
  };
}

export function buildMockPdfR2Keys(slotId: string): {
  manifestKey: string;
  authKey: string;
  qpKey: string;
  msKey: string;
} {
  return {
    manifestKey: 'mock-pdfs/manifest.json',
    authKey: 'mock-pdfs/admin-auth.json',
    qpKey: `mock-pdfs/${slotId}/qp.pdf`,
    msKey: `mock-pdfs/${slotId}/ms.pdf`,
  };
}

const DEFAULT_DIFFICULTIES: Record<1 | 2 | 3 | 4, MockDifficulty> = {
  1: 'Standard',
  2: 'Exam-Ready',
  3: 'Exam-Ready',
  4: 'Challenging',
};

export function buildDefaultMockSlots(): MockExamSlot[] {
  const slots: MockExamSlot[] = [];
  for (const spec of MOCK_PAPER_SPECS) {
    for (const slotIndex of [1, 2, 3, 4] as const) {
      slots.push({
        id: buildSlotId(spec.subject, spec.paperCode, slotIndex),
        subject: spec.subject,
        paperCode: spec.paperCode,
        slotIndex,
        title: `${spec.subject} ${spec.paperCode} · AI Mock Set ${slotIndex}`,
        difficulty: DEFAULT_DIFFICULTIES[slotIndex],
        focusSummary: spec.defaultFocus,
        durationMinutes: spec.defaultDurationMinutes,
        totalMarks: spec.defaultTotalMarks,
        qpUploaded: false,
        msUploaded: false,
      });
    }
  }
  return slots;
}

export function mergeManifestWithDefaults(
  storedSlots?: Partial<MockExamSlot>[] | null
): MockExamSlot[] {
  const defaults = buildDefaultMockSlots();
  if (!storedSlots || !Array.isArray(storedSlots)) return defaults;

  const byId = new Map<string, Partial<MockExamSlot>>();
  for (const item of storedSlots) {
    if (item && typeof item.id === 'string' && validateSlotId(item.id)) {
      byId.set(item.id, item);
    }
  }

  return defaults.map((def) => {
    const saved = byId.get(def.id);
    if (!saved) return def;
    return {
      ...def,
      title: typeof saved.title === 'string' && saved.title.trim() ? saved.title.trim() : def.title,
      difficulty:
        saved.difficulty === 'Standard' ||
        saved.difficulty === 'Challenging' ||
        saved.difficulty === 'Exam-Ready'
          ? saved.difficulty
          : def.difficulty,
      focusSummary:
        typeof saved.focusSummary === 'string' && saved.focusSummary.trim()
          ? saved.focusSummary.trim()
          : def.focusSummary,
      durationMinutes:
        typeof saved.durationMinutes === 'number' &&
        Number.isFinite(saved.durationMinutes) &&
        saved.durationMinutes >= 15 &&
        saved.durationMinutes <= 240
          ? Math.round(saved.durationMinutes)
          : def.durationMinutes,
      totalMarks:
        typeof saved.totalMarks === 'number' &&
        Number.isFinite(saved.totalMarks) &&
        saved.totalMarks >= 10 &&
        saved.totalMarks <= 200
          ? Math.round(saved.totalMarks)
          : def.totalMarks,
      qpUploaded: Boolean(saved.qpUploaded),
      msUploaded: Boolean(saved.msUploaded),
      qpFilename: typeof saved.qpFilename === 'string' ? saved.qpFilename : undefined,
      msFilename: typeof saved.msFilename === 'string' ? saved.msFilename : undefined,
      qpSizeBytes: typeof saved.qpSizeBytes === 'number' ? saved.qpSizeBytes : undefined,
      msSizeBytes: typeof saved.msSizeBytes === 'number' ? saved.msSizeBytes : undefined,
      updatedAt: typeof saved.updatedAt === 'string' ? saved.updatedAt : undefined,
    };
  });
}

export function selectMockSlotForStudent(params: {
  slots: MockExamSlot[];
  subject: SubjectCode;
  paperCode: MockPaperCode;
  preferredDifficulty?: MockDifficulty | 'Any';
  preferredSlotId?: string;
  lastServedSlotId?: string;
}): MockExamSlot | null {
  const {
    slots,
    subject,
    paperCode,
    preferredDifficulty = 'Any',
    preferredSlotId,
    lastServedSlotId,
  } = params;

  const paperSlots = slots.filter(
    (s) => s.subject === subject && s.paperCode === paperCode && s.qpUploaded
  );
  if (paperSlots.length === 0) return null;

  if (preferredSlotId) {
    const exact = paperSlots.find((s) => s.id === preferredSlotId);
    if (exact) return exact;
  }

  let candidates = paperSlots;
  if (preferredDifficulty !== 'Any') {
    const diffMatched = paperSlots.filter((s) => s.difficulty === preferredDifficulty);
    if (diffMatched.length > 0) {
      candidates = diffMatched;
    }
  }

  if (candidates.length > 1 && lastServedSlotId) {
    const idx = candidates.findIndex((s) => s.id === lastServedSlotId);
    if (idx !== -1) {
      return candidates[(idx + 1) % candidates.length];
    }
  }

  return candidates[0];
}
