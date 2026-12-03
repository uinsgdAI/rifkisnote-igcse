import {
  buildMockPdfR2Keys,
  mergeManifestWithDefaults,
  validateSlotId,
  type MockExamSlot,
} from './mockExamCatalog';

export interface MockPdfBinaryRecord {
  body: ReadableStream<Uint8Array> | ArrayBuffer | Uint8Array;
  size?: number;
}

export interface MockPdfStorageAdapter {
  readJson<T>(key: string): Promise<T | null>;
  writeJson(key: string, value: unknown): Promise<void>;
  readPdf(key: string): Promise<MockPdfBinaryRecord | null>;
  writePdf(key: string, bytes: Uint8Array): Promise<void>;
  deleteObject(key: string): Promise<void>;
}

interface StoredAdminAuth {
  saltHex: string;
  hashHex: string;
  claimedAt: string;
}

interface StoredSessionKey {
  keyHex: string;
}

const MAX_UPLOAD_PDF_BYTES = 25 * 1024 * 1024;
const SESSION_KEY_STORAGE = 'mock-pdfs/.server-session-key.json';
const ADMIN_AUTH_STORAGE = 'mock-pdfs/admin-auth.json';
const MANIFEST_STORAGE = 'mock-pdfs/manifest.json';
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

let memorySessionSecretBytes: Uint8Array | null = null;

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex: string): Uint8Array | null {
  if (hex.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
}

function timingSafeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function sha256Bytes(text: string): Promise<Uint8Array> {
  const encoded = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', toArrayBuffer(encoded));
  return new Uint8Array(digest);
}

async function derivePinHashHex(pin: string, saltBytes: Uint8Array): Promise<string> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    toArrayBuffer(new TextEncoder().encode(pin)),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: toArrayBuffer(saltBytes),
      iterations: 100_000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  return bytesToHex(new Uint8Array(derived));
}

async function getSessionSigningKeyBytes(
  storage: MockPdfStorageAdapter,
  envSecret?: string
): Promise<Uint8Array> {
  const trimmedEnv = envSecret?.trim();
  if (trimmedEnv) {
    return sha256Bytes(trimmedEnv);
  }
  if (memorySessionSecretBytes) {
    return memorySessionSecretBytes;
  }
  const stored = await storage.readJson<StoredSessionKey>(SESSION_KEY_STORAGE).catch(() => null);
  if (stored?.keyHex) {
    const parsed = hexToBytes(stored.keyHex);
    if (parsed && parsed.length === 32) {
      memorySessionSecretBytes = parsed;
      return parsed;
    }
  }
  const fresh = crypto.getRandomValues(new Uint8Array(32));
  memorySessionSecretBytes = fresh;
  await storage
    .writeJson(SESSION_KEY_STORAGE, { keyHex: bytesToHex(fresh) } satisfies StoredSessionKey)
    .catch(() => undefined);
  return fresh;
}

async function signAdminToken(
  storage: MockPdfStorageAdapter,
  envSecret?: string
): Promise<{ token: string; expiresAt: number }> {
  const keyBytes = await getSessionSigningKeyBytes(storage, envSecret);
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const nonce = bytesToHex(crypto.getRandomValues(new Uint8Array(12)));
  const payload = `${expiresAt}.${nonce}`;
  const hmacKey = await crypto.subtle.importKey(
    'raw',
    toArrayBuffer(keyBytes),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign(
    'HMAC',
    hmacKey,
    toArrayBuffer(new TextEncoder().encode(payload))
  );
  const sigHex = bytesToHex(new Uint8Array(sigBuf));
  return {
    token: `${payload}.${sigHex}`,
    expiresAt,
  };
}

async function verifyAdminToken(
  authHeader: string | null,
  storage: MockPdfStorageAdapter,
  envSecret?: string
): Promise<boolean> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const rawToken = authHeader.slice('Bearer '.length).trim();
  const parts = rawToken.split('.');
  if (parts.length !== 3) return false;
  const [expRaw, nonce, sigHex] = parts;
  const expiresAt = Number(expRaw);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now() || !nonce || !sigHex) {
    return false;
  }
  const sigBytes = hexToBytes(sigHex);
  if (!sigBytes) return false;

  const keyBytes = await getSessionSigningKeyBytes(storage, envSecret);
  const hmacKey = await crypto.subtle.importKey(
    'raw',
    toArrayBuffer(keyBytes),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const expectedBuf = await crypto.subtle.sign(
    'HMAC',
    hmacKey,
    toArrayBuffer(new TextEncoder().encode(`${expRaw}.${nonce}`))
  );
  return timingSafeEqualBytes(sigBytes, new Uint8Array(expectedBuf));
}

async function verifyPinAgainstEnvOrStore(
  pin: string,
  storage: MockPdfStorageAdapter,
  envAdminPin?: string
): Promise<boolean> {
  const envPin = envAdminPin?.trim();
  if (envPin) {
    const [a, b] = await Promise.all([sha256Bytes(pin), sha256Bytes(envPin)]);
    return timingSafeEqualBytes(a, b);
  }
  const stored = await storage.readJson<StoredAdminAuth>(ADMIN_AUTH_STORAGE);
  if (!stored?.saltHex || !stored?.hashHex) return false;
  const saltBytes = hexToBytes(stored.saltHex);
  const expectedBytes = hexToBytes(stored.hashHex);
  if (!saltBytes || !expectedBytes) return false;
  const derivedHex = await derivePinHashHex(pin, saltBytes);
  const derivedBytes = hexToBytes(derivedHex);
  return derivedBytes ? timingSafeEqualBytes(derivedBytes, expectedBytes) : false;
}

function jsonResp(data: unknown, status = 200, cacheControl = 'no-store'): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
    },
  });
}

async function readManifestSlots(storage: MockPdfStorageAdapter): Promise<MockExamSlot[]> {
  const raw = await storage
    .readJson<{ slots?: Partial<MockExamSlot>[] }>(MANIFEST_STORAGE)
    .catch(() => null);
  return mergeManifestWithDefaults(raw?.slots);
}

async function writeManifestSlots(
  storage: MockPdfStorageAdapter,
  slots: MockExamSlot[]
): Promise<void> {
  await storage.writeJson(MANIFEST_STORAGE, {
    version: 1,
    updatedAt: new Date().toISOString(),
    slots,
  });
}

export function hasPdfMagicHeader(bytes: Uint8Array): boolean {
  if (bytes.byteLength < 5) return false;
  const head = new TextDecoder('latin1').decode(
    bytes.subarray(0, Math.min(bytes.byteLength, 1024))
  );
  return head.includes('%PDF-');
}

export async function handleMockPdfApiRequest(params: {
  request: Request;
  storage: MockPdfStorageAdapter;
  envAdminPin?: string;
  envSessionSecret?: string;
}): Promise<Response | null> {
  const { request, storage, envAdminPin, envSessionSecret } = params;
  const url = new URL(request.url);
  if (!url.pathname.startsWith('/api/mock-pdfs/')) {
    return null;
  }

  // 1. Public Catalog
  if (url.pathname === '/api/mock-pdfs/catalog' && request.method === 'GET') {
    const slots = await readManifestSlots(storage);
    return jsonResp({ slots }, 200, 'no-store');
  }

  // 2. Public PDF Stream (by slotId & docType)
  if (url.pathname === '/api/mock-pdfs/file' && (request.method === 'GET' || request.method === 'HEAD')) {
    const slotId = url.searchParams.get('slotId') || '';
    const docType = url.searchParams.get('docType') || '';
    const parsedSlot = validateSlotId(slotId);
    if (!parsedSlot || (docType !== 'qp' && docType !== 'ms')) {
      return jsonResp({ error: 'Invalid slotId or docType parameter' }, 400);
    }
    const keys = buildMockPdfR2Keys(slotId);
    const key = docType === 'qp' ? keys.qpKey : keys.msKey;
    const obj = await storage.readPdf(key);
    if (!obj) {
      return jsonResp({ error: 'Mock exam PDF not uploaded for this slot yet' }, 404);
    }
    const safeFilename = `${slotId}-${docType}.pdf`;
    return new Response(obj.body as BodyInit, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${safeFilename}"`,
        'Cache-Control': 'no-store',
      },
    });
  }

  // 3. Admin PIN status
  if (url.pathname === '/api/mock-pdfs/admin/status' && request.method === 'GET') {
    const hasEnvPin = Boolean(envAdminPin?.trim());
    const storedAuth = hasEnvPin
      ? null
      : await storage.readJson<StoredAdminAuth>(ADMIN_AUTH_STORAGE).catch(() => null);
    const hasClaimed = Boolean(storedAuth?.hashHex);
    const configured = hasEnvPin || hasClaimed;
    return jsonResp({
      configured,
      canClaimInitialPin: !configured,
      source: hasEnvPin ? 'env' : hasClaimed ? 'claimed' : 'none',
    });
  }

  // 4. First-run Initial Admin PIN Claim (locks permanently once configured)
  if (url.pathname === '/api/mock-pdfs/admin/claim' && request.method === 'POST') {
    if (envAdminPin?.trim()) {
      return jsonResp({ error: 'Admin PIN is managed by server environment configuration.' }, 409);
    }
    const existing = await storage.readJson<StoredAdminAuth>(ADMIN_AUTH_STORAGE).catch(() => null);
    if (existing?.hashHex) {
      return jsonResp({ error: 'Admin PIN has already been claimed.' }, 409);
    }
    let body: { pin?: unknown };
    try {
      body = (await request.json()) as { pin?: unknown };
    } catch {
      return jsonResp({ error: 'Invalid JSON request body' }, 400);
    }
    const pin = typeof body.pin === 'string' ? body.pin.trim() : '';
    if (pin.length < 4 || pin.length > 32) {
      return jsonResp({ error: 'Admin PIN must be between 4 and 32 characters.' }, 400);
    }

    const saltBytes = crypto.getRandomValues(new Uint8Array(16));
    const hashHex = await derivePinHashHex(pin, saltBytes);
    await storage.writeJson(ADMIN_AUTH_STORAGE, {
      saltHex: bytesToHex(saltBytes),
      hashHex,
      claimedAt: new Date().toISOString(),
    } satisfies StoredAdminAuth);

    const session = await signAdminToken(storage, envSessionSecret);
    return jsonResp({ ok: true, ...session }, 201);
  }

  // 5. Admin PIN Verification -> Bearer token
  if (url.pathname === '/api/mock-pdfs/admin/auth' && request.method === 'POST') {
    let body: { pin?: unknown };
    try {
      body = (await request.json()) as { pin?: unknown };
    } catch {
      return jsonResp({ error: 'Invalid JSON request body' }, 400);
    }
    const pin = typeof body.pin === 'string' ? body.pin.trim() : '';
    if (!pin) {
      return jsonResp({ error: 'PIN is required.' }, 400);
    }

    const valid = await verifyPinAgainstEnvOrStore(pin, storage, envAdminPin);
    if (!valid) {
      return jsonResp({ error: 'Incorrect Admin PIN.' }, 401);
    }

    const session = await signAdminToken(storage, envSessionSecret);
    return jsonResp({ ok: true, ...session }, 200);
  }

  // Authenticated Admin Routes Below
  const isAuthorized = await verifyAdminToken(
    request.headers.get('Authorization'),
    storage,
    envSessionSecret
  );
  if (!isAuthorized) {
    return jsonResp({ error: 'Admin authorization required.' }, 401);
  }

  // 6. Upload PDF Binary for Slot (QP or MS)
  if (url.pathname === '/api/mock-pdfs/upload' && request.method === 'POST') {
    const slotId = url.searchParams.get('slotId') || '';
    const docType = url.searchParams.get('docType') || '';
    const rawFilename = url.searchParams.get('filename') || `${slotId}-${docType}.pdf`;
    const parsedSlot = validateSlotId(slotId);

    if (!parsedSlot || (docType !== 'qp' && docType !== 'ms')) {
      return jsonResp({ error: 'Invalid slotId or docType parameter.' }, 400);
    }

    const buf = await request.arrayBuffer();
    const bytes = new Uint8Array(buf);
    if (bytes.byteLength === 0 || bytes.byteLength > MAX_UPLOAD_PDF_BYTES) {
      return jsonResp({ error: 'PDF must be between 1 byte and 25 MB.' }, 400);
    }
    if (!hasPdfMagicHeader(bytes)) {
      return jsonResp({ error: 'Uploaded file is not a valid PDF (%PDF- header missing).' }, 400);
    }

    const keys = buildMockPdfR2Keys(slotId);
    const targetKey = docType === 'qp' ? keys.qpKey : keys.msKey;
    await storage.writePdf(targetKey, bytes);

    const safeName = rawFilename.replace(/[^a-zA-Z0-9._ -]/g, '_').slice(0, 120) || `${slotId}-${docType}.pdf`;
    const nowIso = new Date().toISOString();
    const slots = await readManifestSlots(storage);
    const updatedSlots = slots.map((slot) => {
      if (slot.id !== slotId) return slot;
      return {
        ...slot,
        ...(docType === 'qp'
          ? { qpUploaded: true, qpFilename: safeName, qpSizeBytes: bytes.byteLength }
          : { msUploaded: true, msFilename: safeName, msSizeBytes: bytes.byteLength }),
        updatedAt: nowIso,
      };
    });
    await writeManifestSlots(storage, updatedSlots);

    const updatedSlot = updatedSlots.find((s) => s.id === slotId);
    return jsonResp({ ok: true, slot: updatedSlot, slots: updatedSlots }, 200);
  }

  // 7. Update Slot Metadata
  if (url.pathname === '/api/mock-pdfs/slot' && request.method === 'PUT') {
    let body: Partial<MockExamSlot> & { id?: string };
    try {
      body = (await request.json()) as Partial<MockExamSlot> & { id?: string };
    } catch {
      return jsonResp({ error: 'Invalid JSON request body' }, 400);
    }
    const slotId = typeof body.id === 'string' ? body.id : '';
    if (!validateSlotId(slotId)) {
      return jsonResp({ error: 'Invalid mock slot id.' }, 400);
    }

    const nowIso = new Date().toISOString();
    const slots = await readManifestSlots(storage);
    const updatedSlots = slots.map((slot) => {
      if (slot.id !== slotId) return slot;
      const nextTitle =
        typeof body.title === 'string' && body.title.trim()
          ? body.title.trim().slice(0, 100)
          : slot.title;
      const nextDiff =
        body.difficulty === 'Standard' ||
        body.difficulty === 'Challenging' ||
        body.difficulty === 'Exam-Ready'
          ? body.difficulty
          : slot.difficulty;
      const nextFocus =
        typeof body.focusSummary === 'string' && body.focusSummary.trim()
          ? body.focusSummary.trim().slice(0, 220)
          : slot.focusSummary;
      const nextDur =
        typeof body.durationMinutes === 'number' &&
        Number.isFinite(body.durationMinutes) &&
        body.durationMinutes >= 15 &&
        body.durationMinutes <= 240
          ? Math.round(body.durationMinutes)
          : slot.durationMinutes;
      const nextMarks =
        typeof body.totalMarks === 'number' &&
        Number.isFinite(body.totalMarks) &&
        body.totalMarks >= 10 &&
        body.totalMarks <= 200
          ? Math.round(body.totalMarks)
          : slot.totalMarks;
      return {
        ...slot,
        title: nextTitle,
        difficulty: nextDiff,
        focusSummary: nextFocus,
        durationMinutes: nextDur,
        totalMarks: nextMarks,
        updatedAt: nowIso,
      };
    });
    await writeManifestSlots(storage, updatedSlots);

    const updatedSlot = updatedSlots.find((s) => s.id === slotId);
    return jsonResp({ ok: true, slot: updatedSlot, slots: updatedSlots }, 200);
  }

  // 8. Delete Uploaded PDF (QP or MS)
  if (url.pathname === '/api/mock-pdfs/file' && request.method === 'DELETE') {
    const slotId = url.searchParams.get('slotId') || '';
    const docType = url.searchParams.get('docType') || '';
    if (!validateSlotId(slotId) || (docType !== 'qp' && docType !== 'ms')) {
      return jsonResp({ error: 'Invalid slotId or docType parameter.' }, 400);
    }

    const keys = buildMockPdfR2Keys(slotId);
    const targetKey = docType === 'qp' ? keys.qpKey : keys.msKey;
    await storage.deleteObject(targetKey);

    const nowIso = new Date().toISOString();
    const slots = await readManifestSlots(storage);
    const updatedSlots = slots.map((slot) => {
      if (slot.id !== slotId) return slot;
      return {
        ...slot,
        ...(docType === 'qp'
          ? { qpUploaded: false, qpFilename: undefined, qpSizeBytes: undefined }
          : { msUploaded: false, msFilename: undefined, msSizeBytes: undefined }),
        updatedAt: nowIso,
      };
    });
    await writeManifestSlots(storage, updatedSlots);

    const updatedSlot = updatedSlots.find((s) => s.id === slotId);
    return jsonResp({ ok: true, slot: updatedSlot, slots: updatedSlots }, 200);
  }

  return jsonResp({ error: 'Mock PDF endpoint not found' }, 404);
}
