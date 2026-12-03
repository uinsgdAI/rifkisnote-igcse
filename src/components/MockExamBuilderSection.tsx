import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  FileCheck2,
  FileText,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
} from 'lucide-react';
import type { SubjectCode } from '../types/syllabus';
import { formatCountdown } from '../utils/examLogic';
import {
  getPaperSpecsForSubject,
  selectMockSlotForStudent,
  type MockDifficulty,
  type MockExamSlot,
  type MockPaperCode,
} from '../utils/mockExamCatalog';
import { PdfAnnotator } from './PdfAnnotator';

interface MockExamBuilderSectionProps {
  subject: SubjectCode;
  onRecordMockCompletion?: (record: {
    subject: SubjectCode;
    title: string;
    mode: string;
    scorePct?: number;
    earnedMarks?: number;
    totalMarks?: number;
    durationSeconds: number;
    source: 'ai-pdf-vault';
  }) => void;
}

interface AdminStatusResponse {
  configured: boolean;
  canClaimInitialPin: boolean;
  source: 'env' | 'claimed' | 'none';
}

const SYNTHESIS_STEPS = [
  'Analyzing Cambridge syllabus weightings and topic balance...',
  'Calibrating mark distribution and paper difficulty profile...',
  'Typesetting Question Paper & Mark Scheme into exam workspace...',
];

function formatBytesCompact(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const MockExamBuilderSection: React.FC<MockExamBuilderSectionProps> = ({
  subject,
  onRecordMockCompletion,
}) => {
  const paperSpecs = useMemo(() => getPaperSpecsForSubject(subject), [subject]);
  const [selectedPaper, setSelectedPaper] = useState<MockPaperCode>(
    paperSpecs[0]?.paperCode ?? 'P1'
  );
  const [difficultyPref, setDifficultyPref] = useState<MockDifficulty | 'Any'>('Any');
  const [timedMode, setTimedMode] = useState(true);
  const [selectedSlotOverride, setSelectedSlotOverride] = useState<string>('auto');

  const [slots, setSlots] = useState<MockExamSlot[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  // Student AI Synthesis & Active Exam Room state
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [synthesisStepIdx, setSynthesisStepIdx] = useState(0);
  const [synthesisError, setSynthesisError] = useState<string | null>(null);
  const [activeSlot, setActiveSlot] = useState<MockExamSlot | null>(null);
  const [lastServedSlotId, setLastServedSlotId] = useState<string | undefined>(undefined);
  const [showMarkScheme, setShowMarkScheme] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timerPaused, setTimerPaused] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [selfScoreInput, setSelfScoreInput] = useState('');
  const [loggedConfirmation, setLoggedConfirmation] = useState<string | null>(null);

  // Admin Vault state (Bearer token stored strictly in JS memory, never localStorage)
  const [adminDrawerOpen, setAdminDrawerOpen] = useState(false);
  const [adminStatus, setAdminStatus] = useState<AdminStatusResponse | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [adminNotice, setAdminNotice] = useState<string | null>(null);
  const [draftMeta, setDraftMeta] = useState<
    Record<
      string,
      {
        title: string;
        difficulty: MockDifficulty;
        durationMinutes: number;
        totalMarks: number;
        focusSummary: string;
      }
    >
  >({});

  const synthTimerRef = useRef<number | null>(null);
  const examRoomRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setSelectedPaper(paperSpecs[0]?.paperCode ?? 'P1');
    setSelectedSlotOverride('auto');
    setActiveSlot(null);
    setSynthesisError(null);
  }, [subject, paperSpecs]);

  const fetchCatalog = useCallback(async () => {
    setCatalogLoading(true);
    setCatalogError(null);
    try {
      const resp = await fetch('/api/mock-pdfs/catalog');
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const data = (await resp.json()) as { slots: MockExamSlot[] };
      setSlots(data.slots || []);
      const drafts: typeof draftMeta = {};
      for (const s of data.slots || []) {
        drafts[s.id] = {
          title: s.title,
          difficulty: s.difficulty,
          durationMinutes: s.durationMinutes,
          totalMarks: s.totalMarks,
          focusSummary: s.focusSummary,
        };
      }
      setDraftMeta(drafts);
    } catch {
      setCatalogError('Unable to load Mock PDF catalog right now.');
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  const fetchAdminStatus = useCallback(async () => {
    try {
      const resp = await fetch('/api/mock-pdfs/admin/status');
      if (resp.ok) {
        const data = (await resp.json()) as AdminStatusResponse;
        setAdminStatus(data);
      }
    } catch {
      // ignore status check failure
    }
  }, []);

  useEffect(() => {
    void fetchCatalog();
    void fetchAdminStatus();
  }, [fetchCatalog, fetchAdminStatus]);

  useEffect(() => {
    return () => {
      if (synthTimerRef.current !== null) {
        window.clearTimeout(synthTimerRef.current);
      }
    };
  }, []);

  // Countdown & elapsed timer while exam is active
  useEffect(() => {
    if (!activeSlot || timerPaused) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (timedMode) {
        setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeSlot, timerPaused, timedMode]);

  const currentPaperSlots = useMemo(
    () =>
      slots.filter(
        (s) => s.subject === subject && s.paperCode === selectedPaper
      ),
    [slots, subject, selectedPaper]
  );

  const readyCountForPaper = useMemo(
    () => currentPaperSlots.filter((s) => s.qpUploaded).length,
    [currentPaperSlots]
  );

  const handleGenerateMock = () => {
    setSynthesisError(null);
    setLoggedConfirmation(null);

    const chosen = selectMockSlotForStudent({
      slots,
      subject,
      paperCode: selectedPaper,
      preferredDifficulty: difficultyPref,
      preferredSlotId:
        selectedSlotOverride === 'auto' ? undefined : selectedSlotOverride,
      lastServedSlotId,
    });

    if (!chosen) {
      setSynthesisError(
        `No uploaded Question Paper PDF is available yet for ${subject} ${selectedPaper}. Open Admin PDF Vault to upload Mock 1–4 PDFs.`
      );
      return;
    }

    setIsSynthesizing(true);
    setSynthesisStepIdx(0);

    if (synthTimerRef.current !== null) {
      window.clearTimeout(synthTimerRef.current);
    }

    synthTimerRef.current = window.setTimeout(() => {
      setSynthesisStepIdx(1);
      synthTimerRef.current = window.setTimeout(() => {
        setSynthesisStepIdx(2);
        synthTimerRef.current = window.setTimeout(() => {
          setIsSynthesizing(false);
          setActiveSlot(chosen);
          setLastServedSlotId(chosen.id);
          setShowMarkScheme(false);
          setSecondsLeft(chosen.durationMinutes * 60);
          setElapsedSeconds(0);
          setTimerPaused(false);
          setSelfScoreInput('');
          window.requestAnimationFrame(() => {
            examRoomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }, 380);
      }, 380);
    }, 380);
  };

  const handleClaimInitialPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const trimmed = pinInput.trim();
    if (trimmed.length < 4 || trimmed.length > 32) {
      setAuthError('PIN must be 4 to 32 characters.');
      return;
    }
    if (trimmed !== confirmPinInput.trim()) {
      setAuthError('PIN confirmation does not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const resp = await fetch('/api/mock-pdfs/admin/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: trimmed }),
      });
      const data = (await resp.json()) as { token?: string; error?: string };
      if (!resp.ok || !data.token) {
        setAuthError(data.error || 'Could not claim Admin PIN.');
        return;
      }
      setAdminToken(data.token);
      setPinInput('');
      setConfirmPinInput('');
      setAdminNotice('Initial Admin PIN configured and vault unlocked.');
      await fetchAdminStatus();
    } catch {
      setAuthError('Network error while setting Admin PIN.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleUnlockAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      const resp = await fetch('/api/mock-pdfs/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pinInput.trim() }),
      });
      const data = (await resp.json()) as { token?: string; error?: string };
      if (!resp.ok || !data.token) {
        setAuthError(data.error || 'Incorrect Admin PIN.');
        return;
      }
      setAdminToken(data.token);
      setPinInput('');
      setAdminNotice('Admin PDF Vault unlocked.');
    } catch {
      setAuthError('Network error while verifying Admin PIN.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleUploadPdf = async (
    slotId: string,
    docType: 'qp' | 'ms',
    file: File
  ) => {
    if (!adminToken) return;
    setUploadingKey(`${slotId}:${docType}`);
    setAdminNotice(null);
    try {
      const bytes = await file.arrayBuffer();
      const resp = await fetch(
        `/api/mock-pdfs/upload?slotId=${encodeURIComponent(slotId)}&docType=${docType}&filename=${encodeURIComponent(file.name)}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${adminToken}`,
            'Content-Type': 'application/pdf',
          },
          body: bytes,
        }
      );
      const data = (await resp.json()) as {
        ok?: boolean;
        slots?: MockExamSlot[];
        error?: string;
      };
      if (!resp.ok || !data.slots) {
        if (resp.status === 401) {
          setAdminToken(null);
          setAuthError('Admin session expired. Please enter your PIN again.');
        } else {
          setAdminNotice(data.error || 'Upload failed.');
        }
        return;
      }
      setSlots(data.slots);
      setAdminNotice(
        `Saved ${docType.toUpperCase()} PDF (${file.name}) for ${slotId.toUpperCase()}.`
      );
    } catch {
      setAdminNotice('Network error while uploading PDF.');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleDeletePdf = async (slotId: string, docType: 'qp' | 'ms') => {
    if (!adminToken) return;
    setUploadingKey(`${slotId}:${docType}`);
    try {
      const resp = await fetch(
        `/api/mock-pdfs/file?slotId=${encodeURIComponent(slotId)}&docType=${docType}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${adminToken}` },
        }
      );
      const data = (await resp.json()) as {
        ok?: boolean;
        slots?: MockExamSlot[];
        error?: string;
      };
      if (resp.ok && data.slots) {
        setSlots(data.slots);
        setAdminNotice(`Removed ${docType.toUpperCase()} PDF from ${slotId.toUpperCase()}.`);
      } else if (resp.status === 401) {
        setAdminToken(null);
      }
    } finally {
      setUploadingKey(null);
    }
  };

  const handleSaveSlotMetadata = async (slotId: string) => {
    if (!adminToken || !draftMeta[slotId]) return;
    const draft = draftMeta[slotId];
    setUploadingKey(`${slotId}:meta`);
    try {
      const resp = await fetch('/api/mock-pdfs/slot', {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: slotId,
          ...draft,
        }),
      });
      const data = (await resp.json()) as {
        ok?: boolean;
        slots?: MockExamSlot[];
        error?: string;
      };
      if (resp.ok && data.slots) {
        setSlots(data.slots);
        setAdminNotice(`Updated details for ${slotId.toUpperCase()}.`);
      }
    } finally {
      setUploadingKey(null);
    }
  };

  const handleLogMockAttempt = () => {
    if (!activeSlot || !onRecordMockCompletion) return;
    const parsedMarks = selfScoreInput.trim() ? Number(selfScoreInput) : NaN;
    const hasMarks =
      Number.isFinite(parsedMarks) &&
      parsedMarks >= 0 &&
      parsedMarks <= activeSlot.totalMarks;
    const scorePct = hasMarks
      ? Math.round((parsedMarks / Math.max(1, activeSlot.totalMarks)) * 100)
      : undefined;

    onRecordMockCompletion({
      subject: activeSlot.subject,
      title: activeSlot.title,
      mode: `${activeSlot.paperCode}-mock-${activeSlot.slotIndex}`,
      scorePct,
      earnedMarks: hasMarks ? parsedMarks : undefined,
      totalMarks: hasMarks ? activeSlot.totalMarks : undefined,
      durationSeconds: elapsedSeconds,
      source: 'ai-pdf-vault',
    });
    setLoggedConfirmation(
      hasMarks
        ? `Saved attempt (${parsedMarks}/${activeSlot.totalMarks} · ${scorePct}%) to your Study Dashboard.`
        : `Saved completed session (${Math.max(1, Math.round(elapsedSeconds / 60))} min) to your Study Dashboard.`
    );
  };

  const qpVersionSuffix = activeSlot?.updatedAt
    ? `&v=${encodeURIComponent(activeSlot.updatedAt)}`
    : '';
  const qpUrl = activeSlot
    ? `/api/mock-pdfs/file?slotId=${encodeURIComponent(activeSlot.id)}&docType=qp${qpVersionSuffix}`
    : '';
  const msUrl =
    activeSlot && activeSlot.msUploaded
      ? `/api/mock-pdfs/file?slotId=${encodeURIComponent(activeSlot.id)}&docType=ms${qpVersionSuffix}`
      : '';

  return (
    <div className="space-y-6">
      {/* Builder Header */}
      <div className="p-5 sm:p-6 sk-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--sk-pri)]">
            <Sparkles className="w-4 h-4" />
            <span>AI Mock Exam Builder · {subject} Paper Suite</span>
          </div>
          <h2 className="font-display text-xl font-bold text-[var(--sk-ink)]">
            Generate Timed {subject} Mock Papers
          </h2>
          <p className="text-xs sm:text-sm text-[var(--sk-dim)] max-w-2xl">
            Choose your Cambridge paper and difficulty profile to assemble an exam-ready Question Paper with countdown timer, Galaxy Notes PDF annotator, and matching Mark Scheme.
          </p>
        </div>

        <button
          type="button"
          data-testid="mock-builder-admin-toggle"
          onClick={() => setAdminDrawerOpen((o) => !o)}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold sk-btn-secondary cursor-pointer self-start lg:self-auto whitespace-nowrap"
        >
          {adminToken ? <Unlock className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3.5 h-3.5" />}
          {adminDrawerOpen ? 'Hide Admin Vault' : 'Admin PDF Vault'}
        </button>
      </div>

      {/* ADMIN PDF VAULT (PIN-LOCKED) */}
      {adminDrawerOpen && (
        <section
          aria-label="Admin Mock PDF Vault"
          className="p-5 sm:p-6 sk-card-accent space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--sk-line)] pb-3">
            <div>
              <h3 className="font-display text-base font-bold text-[var(--sk-ink)] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[var(--sk-pri)]" />
                Admin PDF Database ({subject} · 4 Mocks per Paper)
              </h3>
              <p className="text-xs text-[var(--sk-dim)] mt-0.5">
                Upload Question Paper (QP) and Mark Scheme (MS) PDFs into Cloudflare R2 storage so students launch them through the AI Mock Builder.
              </p>
            </div>
            {adminToken && (
              <button
                type="button"
                onClick={() => {
                  setAdminToken(null);
                  setAdminDrawerOpen(false);
                  setAdminNotice(null);
                }}
                className="px-3 py-1.5 text-xs font-semibold sk-btn-subtle cursor-pointer"
              >
                Lock Vault
              </button>
            )}
          </div>

          {!adminToken ? (
            <div className="max-w-md space-y-3">
              {adminStatus?.canClaimInitialPin ? (
                <form onSubmit={handleClaimInitialPin} className="space-y-3">
                  <div className="text-xs font-semibold text-[var(--sk-ink)]">
                    First-Run Setup: Set your Admin PIN (4–32 characters) to lock PDF uploads.
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <input
                      type="password"
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder="New Admin PIN"
                      aria-label="New Admin PIN"
                      className="px-3 py-2 text-xs sk-input"
                      required
                    />
                    <input
                      type="password"
                      value={confirmPinInput}
                      onChange={(e) => setConfirmPinInput(e.target.value)}
                      placeholder="Confirm PIN"
                      aria-label="Confirm Admin PIN"
                      className="px-3 py-2 text-xs sk-input"
                      required
                    />
                  </div>
                  {authError && (
                    <div className="text-xs font-medium text-rose-700">{authError}</div>
                  )}
                  <button
                    type="submit"
                    disabled={authBusy}
                    className="px-4 py-2 text-xs font-bold sk-btn-primary cursor-pointer"
                  >
                    {authBusy ? 'Saving PIN...' : 'Claim Admin PIN & Unlock'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleUnlockAdmin} className="space-y-3">
                  <div className="text-xs font-semibold text-[var(--sk-ink)]">
                    Enter your Admin PIN to upload or manage Mock Exam PDFs.
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder="Admin PIN"
                      aria-label="Enter Admin PIN"
                      className="flex-1 px-3 py-2 text-xs sk-input"
                      required
                    />
                    <button
                      type="submit"
                      disabled={authBusy}
                      className="px-4 py-2 text-xs font-bold sk-btn-primary cursor-pointer whitespace-nowrap"
                    >
                      {authBusy ? 'Verifying...' : 'Unlock Vault'}
                    </button>
                  </div>
                  {authError && (
                    <div className="text-xs font-medium text-rose-700">{authError}</div>
                  )}
                </form>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {adminNotice && (
                <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-xs font-semibold text-emerald-900">
                  {adminNotice}
                </div>
              )}

              {/* Paper Selector inside Admin */}
              <div className="flex flex-wrap gap-2">
                {paperSpecs.map((spec) => {
                  const uploadedForSpec = slots.filter(
                    (s) =>
                      s.subject === subject &&
                      s.paperCode === spec.paperCode &&
                      s.qpUploaded
                  ).length;
                  return (
                    <button
                      key={spec.paperCode}
                      type="button"
                      onClick={() => setSelectedPaper(spec.paperCode)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-xl border cursor-pointer transition-colors ${
                        selectedPaper === spec.paperCode
                          ? 'bg-[var(--sk-ink)] text-white border-[var(--sk-ink)]'
                          : 'bg-white text-[var(--sk-ink)] border-[var(--sk-line)] hover:bg-[var(--sk-chip)]'
                      }`}
                    >
                      {spec.shortLabel} ({uploadedForSpec}/4 QP)
                    </button>
                  );
                })}
              </div>

              {/* 4 Mock Slots Grid */}
              <div className="grid md:grid-cols-2 gap-4">
                {currentPaperSlots.map((slot) => {
                  const draft = draftMeta[slot.id] ?? {
                    title: slot.title,
                    difficulty: slot.difficulty,
                    durationMinutes: slot.durationMinutes,
                    totalMarks: slot.totalMarks,
                    focusSummary: slot.focusSummary,
                  };
                  return (
                    <div
                      key={slot.id}
                      data-testid={`admin-slot-${slot.id}`}
                      className="p-4 bg-white border-[1.5px] border-[var(--sk-line)] rounded-2xl space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[var(--sk-pri)]">
                          Mock Slot {slot.slotIndex} · {slot.id.toUpperCase()}
                        </span>
                        <span className="text-[11px] font-medium text-[var(--sk-dim)]">
                          {slot.qpUploaded ? 'QP Ready' : 'QP Empty'} ·{' '}
                          {slot.msUploaded ? 'MS Ready' : 'No MS'}
                        </span>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={draft.title}
                          onChange={(e) =>
                            setDraftMeta((prev) => ({
                              ...prev,
                              [slot.id]: { ...draft, title: e.target.value },
                            }))
                          }
                          aria-label={`Title for ${slot.id}`}
                          className="sm:col-span-2 px-2.5 py-1.5 text-xs sk-input font-semibold"
                        />
                        <select
                          value={draft.difficulty}
                          onChange={(e) =>
                            setDraftMeta((prev) => ({
                              ...prev,
                              [slot.id]: {
                                ...draft,
                                difficulty: e.target.value as MockDifficulty,
                              },
                            }))
                          }
                          aria-label={`Difficulty for ${slot.id}`}
                          className="px-2 py-1.5 text-xs sk-input font-semibold"
                        >
                          <option value="Standard">Standard</option>
                          <option value="Exam-Ready">Exam-Ready</option>
                          <option value="Challenging">Challenging</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-3 gap-2 items-center">
                        <label className="text-[11px] text-[var(--sk-dim)]">
                          Duration (min)
                          <input
                            type="number"
                            min={15}
                            max={240}
                            value={draft.durationMinutes}
                            onChange={(e) =>
                              setDraftMeta((prev) => ({
                                ...prev,
                                [slot.id]: {
                                  ...draft,
                                  durationMinutes: Number(e.target.value) || 60,
                                },
                              }))
                            }
                            className="mt-0.5 w-full px-2 py-1 text-xs sk-input font-mono"
                          />
                        </label>
                        <label className="text-[11px] text-[var(--sk-dim)]">
                          Total Marks
                          <input
                            type="number"
                            min={10}
                            max={200}
                            value={draft.totalMarks}
                            onChange={(e) =>
                              setDraftMeta((prev) => ({
                                ...prev,
                                [slot.id]: {
                                  ...draft,
                                  totalMarks: Number(e.target.value) || 80,
                                },
                              }))
                            }
                            className="mt-0.5 w-full px-2 py-1 text-xs sk-input font-mono"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => handleSaveSlotMetadata(slot.id)}
                          disabled={uploadingKey === `${slot.id}:meta`}
                          className="mt-4 px-2.5 py-1.5 text-xs font-bold sk-btn-subtle cursor-pointer"
                        >
                          {uploadingKey === `${slot.id}:meta` ? 'Saving...' : 'Save Info'}
                        </button>
                      </div>

                      {/* QP + MS File Uploaders */}
                      <div className="grid sm:grid-cols-2 gap-2 pt-1">
                        {(['qp', 'ms'] as const).map((docType) => {
                          const isUploaded =
                            docType === 'qp' ? slot.qpUploaded : slot.msUploaded;
                          const fileName =
                            docType === 'qp' ? slot.qpFilename : slot.msFilename;
                          const sizeBytes =
                            docType === 'qp' ? slot.qpSizeBytes : slot.msSizeBytes;
                          const busy = uploadingKey === `${slot.id}:${docType}`;
                          return (
                            <div
                              key={docType}
                              className="p-2.5 rounded-xl bg-[var(--sk-surface)] border border-[var(--sk-line)] space-y-1.5"
                            >
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-bold text-[var(--sk-ink)]">
                                  {docType === 'qp' ? 'Question Paper (QP)' : 'Mark Scheme (MS)'}
                                </span>
                                {isUploaded && (
                                  <span className="text-emerald-700 font-semibold flex items-center gap-0.5">
                                    <CheckCircle2 className="w-3 h-3" />
                                    {formatBytesCompact(sizeBytes)}
                                  </span>
                                )}
                              </div>
                              {fileName && (
                                <div className="text-[10px] font-mono text-[var(--sk-dim)] truncate">
                                  {fileName}
                                </div>
                              )}
                              <div className="flex items-center gap-1.5">
                                <label className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1 text-[11px] font-bold sk-btn-primary cursor-pointer">
                                  <Upload className="w-3 h-3" />
                                  {busy ? 'Uploading...' : isUploaded ? 'Replace PDF' : 'Upload PDF'}
                                  <input
                                    type="file"
                                    accept="application/pdf,.pdf"
                                    aria-label={`Upload ${docType.toUpperCase()} PDF for ${slot.id}`}
                                    className="sr-only"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        void handleUploadPdf(slot.id, docType, file);
                                      }
                                      e.currentTarget.value = '';
                                    }}
                                  />
                                </label>
                                {isUploaded && (
                                  <button
                                    type="button"
                                    onClick={() => void handleDeletePdf(slot.id, docType)}
                                    aria-label={`Delete ${docType} for ${slot.id}`}
                                    className="p-1.5 sk-btn-subtle text-rose-700 cursor-pointer"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* STUDENT GENERATOR PANEL (when not actively inside an exam room or kept cleanly above) */}
      <section className="p-5 sm:p-6 sk-card space-y-5">
        <div className="grid md:grid-cols-12 gap-5 items-end">
          {/* Paper Selection */}
          <div className="md:col-span-5 space-y-2">
            <div className="text-xs font-bold text-[var(--sk-ink)]">
              1. Choose Cambridge {subject} Paper
            </div>
            <div className="grid grid-cols-2 gap-2">
              {paperSpecs.map((spec) => {
                const countReady = slots.filter(
                  (s) =>
                    s.subject === subject &&
                    s.paperCode === spec.paperCode &&
                    s.qpUploaded
                ).length;
                const active = selectedPaper === spec.paperCode;
                return (
                  <button
                    key={spec.paperCode}
                    type="button"
                    onClick={() => {
                      setSelectedPaper(spec.paperCode);
                      setSelectedSlotOverride('auto');
                      setSynthesisError(null);
                    }}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--sk-chip)] border-[var(--sk-pri)] text-[var(--sk-ink)]'
                        : 'bg-white border-[var(--sk-line)] text-[var(--sk-body)] hover:bg-[var(--sk-surface)]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold">{spec.shortLabel}</span>
                      <span className="font-mono text-[10px] font-bold text-[var(--sk-pri)]">
                        {countReady}/4
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--sk-dim)] mt-0.5">
                      {spec.calculatorMode} · {spec.defaultTotalMarks} marks
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preferences */}
          <div className="md:col-span-4 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <label className="text-xs font-semibold text-[var(--sk-ink)]">
                Difficulty Profile
                <select
                  value={difficultyPref}
                  onChange={(e) =>
                    setDifficultyPref(e.target.value as MockDifficulty | 'Any')
                  }
                  className="mt-1 w-full px-2.5 py-2 text-xs sk-input"
                >
                  <option value="Any">Smart Mix (Recommended)</option>
                  <option value="Standard">Standard</option>
                  <option value="Exam-Ready">Exam-Ready</option>
                  <option value="Challenging">Challenging</option>
                </select>
              </label>

              <label className="text-xs font-semibold text-[var(--sk-ink)]">
                Paper Variant
                <select
                  value={selectedSlotOverride}
                  onChange={(e) => setSelectedSlotOverride(e.target.value)}
                  className="mt-1 w-full px-2.5 py-2 text-xs sk-input"
                >
                  <option value="auto">AI Auto-Assemble</option>
                  {currentPaperSlots.map((slot) => (
                    <option key={slot.id} value={slot.id} disabled={!slot.qpUploaded}>
                      Mock Set {slot.slotIndex} {!slot.qpUploaded ? '(Pending PDF)' : ''}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--sk-ink)] cursor-pointer">
              <input
                type="checkbox"
                checked={timedMode}
                onChange={(e) => setTimedMode(e.target.checked)}
                className="accent-[var(--sk-pri)]"
              />
              Enable official exam countdown timer
            </label>
          </div>

          {/* Primary CTA */}
          <div className="md:col-span-3 flex flex-col gap-2">
            <button
              type="button"
              data-testid="generate-ai-mock-btn"
              disabled={isSynthesizing || catalogLoading}
              onClick={handleGenerateMock}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold sk-btn-primary cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {isSynthesizing
                ? 'Assembling AI Paper...'
                : activeSlot
                  ? 'Generate Fresh AI Mock'
                  : 'Generate AI Mock Paper'}
            </button>
            <div className="text-[11px] text-center text-[var(--sk-dim)]">
              {readyCountForPaper} of 4 curated mock sets ready for {subject} {selectedPaper}
            </div>
          </div>
        </div>

        {/* AI Assembly Progress Animation */}
        {isSynthesizing && (
          <div
            role="status"
            aria-live="polite"
            className="p-4 rounded-xl bg-[var(--sk-chip)] border border-[var(--sk-pri-bright)] space-y-2"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--sk-ink)]">
              <Sparkles className="w-4 h-4 text-[var(--sk-pri)] animate-spin" />
              <span>AI Mock Paper Synthesis in Progress...</span>
            </div>
            <div className="space-y-1">
              {SYNTHESIS_STEPS.map((label, idx) => (
                <div
                  key={label}
                  className={`text-xs flex items-center gap-2 ${
                    idx <= synthesisStepIdx
                      ? 'text-[var(--sk-ink)] font-semibold'
                      : 'text-[var(--sk-mute)]'
                  }`}
                >
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${
                      idx <= synthesisStepIdx ? 'text-[var(--sk-pri)]' : 'text-[var(--sk-mute)]'
                    }`}
                  />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {(catalogError || synthesisError) && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs font-medium text-amber-950">
            {catalogError || synthesisError}
          </div>
        )}
      </section>

      {/* ACTIVE AI MOCK EXAM WORKSPACE */}
      {activeSlot && (
        <section
          ref={examRoomRef}
          aria-label="AI Mock Exam Room"
          className="p-4 sm:p-5 sk-card space-y-4 scroll-mt-20"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--sk-line)] pb-3.5">
            <div className="space-y-0.5">
              <div className="text-[11px] font-bold text-[var(--sk-pri)]">
                AI-Curated Mock Paper · {activeSlot.subject} {activeSlot.paperCode} ·{' '}
                {activeSlot.difficulty}
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--sk-ink)]">
                {activeSlot.title}
              </h3>
              <div className="text-xs text-[var(--sk-dim)]">
                {activeSlot.focusSummary} · {activeSlot.durationMinutes} min ·{' '}
                {activeSlot.totalMarks} marks
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {timedMode && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--sk-chip)] border border-[var(--sk-line)] font-mono text-sm font-bold tabular-nums text-[var(--sk-ink)]">
                  <Clock className="w-4 h-4 text-[var(--sk-pri)]" />
                  <span>{formatCountdown(secondsLeft)}</span>
                  <button
                    type="button"
                    onClick={() => setTimerPaused((p) => !p)}
                    aria-label={timerPaused ? 'Resume timer' : 'Pause timer'}
                    className="p-0.5 text-[var(--sk-pri)] cursor-pointer"
                  >
                    {timerPaused ? (
                      <Play className="w-3.5 h-3.5" />
                    ) : (
                      <Pause className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              )}

              {msUrl && (
                <button
                  type="button"
                  data-testid="mock-toggle-ms-btn"
                  onClick={() => setShowMarkScheme((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold sk-btn-secondary cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {showMarkScheme ? 'Hide Mark Scheme' : 'Show Mark Scheme'}
                </button>
              )}
            </div>
          </div>

          {/* Complete & Self-Mark Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[var(--sk-surface)] border border-[var(--sk-line)]">
            <div className="flex items-center gap-2 text-xs text-[var(--sk-ink)]">
              <FileCheck2 className="w-4 h-4 text-[var(--sk-pri)] shrink-0" />
              <span>
                Finished solving? Open Mark Scheme to self-mark and record your score to the Dashboard.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                max={activeSlot.totalMarks}
                value={selfScoreInput}
                onChange={(e) => setSelfScoreInput(e.target.value)}
                placeholder={`Marks / ${activeSlot.totalMarks}`}
                aria-label="Self-marked score"
                className="w-28 px-2.5 py-1.5 text-xs sk-input font-mono"
              />
              <button
                type="button"
                onClick={handleLogMockAttempt}
                className="px-3.5 py-1.5 text-xs font-bold sk-btn-primary cursor-pointer whitespace-nowrap"
              >
                Save to Dashboard
              </button>
            </div>
          </div>

          {loggedConfirmation && (
            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-xs font-semibold text-emerald-900">
              {loggedConfirmation}
            </div>
          )}

          {/* Dual / Single PDF Annotator Stage */}
          <div
            className={`grid gap-4 ${
              showMarkScheme && msUrl ? 'lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            <div className="border-[1.5px] border-[var(--sk-line)] rounded-2xl overflow-hidden bg-white">
              <div className="px-3.5 py-2 bg-[var(--sk-chip)] border-b border-[var(--sk-line)] flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--sk-ink)]">
                <span className="flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
                  Question Paper · {activeSlot.title}
                </span>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline text-[11px] font-medium text-[var(--sk-dim)]">
                    Write answers directly with Pen, Straight Line &amp; Highlighter (auto-saved)
                  </span>
                  <a
                    href={qpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-[var(--sk-pri)] hover:underline"
                  >
                    Open PDF ↗
                  </a>
                </div>
              </div>
              <PdfAnnotator
                sourceUrl={qpUrl}
                paperKey={`mock-vault:${activeSlot.id}:qp`}
                paperTitle={`${activeSlot.title} (Question Paper)`}
                heightClass="h-[74vh] min-h-[600px]"
              />
            </div>

            {showMarkScheme && msUrl && (
              <div className="border-[1.5px] border-[var(--sk-line)] rounded-2xl overflow-hidden bg-white">
                <div className="px-3.5 py-2 bg-emerald-50 border-b border-emerald-200 flex items-center justify-between text-xs font-bold text-emerald-950">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                    Official Mark Scheme · {activeSlot.title}
                  </span>
                  <a
                    href={msUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-emerald-800 hover:underline"
                  >
                    Open PDF ↗
                  </a>
                </div>
                <PdfAnnotator
                  sourceUrl={msUrl}
                  paperKey={`mock-vault:${activeSlot.id}:ms`}
                  paperTitle={`${activeSlot.title} (Mark Scheme)`}
                  heightClass="h-[640px]"
                />
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
