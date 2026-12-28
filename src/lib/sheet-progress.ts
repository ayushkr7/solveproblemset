/**
 * Progress on the topic sheets: what's solved, marked for review or noted, by
 * problem id. One record shared by every sheet, in localStorage, with a small
 * external store so components re-render on local writes and on writes from
 * other tabs.
 *
 * The entry and file formats are those of the DSA & CP Notes site's tracker, so
 * its progress exports can be imported here.
 */
import type { SheetRow } from "./topic-sheet";
import { STORAGE_KEYS, readRaw, writeRaw } from "./storage";

export interface ProgressEntry {
  /** Epoch ms when it was marked solved. */
  s?: number;
  /** 1 when marked for review. */
  r?: 1;
  /** The person's note. */
  n?: string;
}

export type SheetProgress = Readonly<Record<string, Readonly<ProgressEntry>>>;

const EMPTY: SheetProgress = {};

/** Keep only well-formed entries: saved data and imported files are untrusted. `null` if it isn't a progress record. */
export function parseProgress(v: unknown): SheetProgress | null {
  if (!v || typeof v !== "object" || Array.isArray(v)) return null;
  const out: Record<string, ProgressEntry> = {};
  for (const [id, raw] of Object.entries(v)) {
    if (!raw || typeof raw !== "object") continue;
    const { s, r, n } = raw as Record<string, unknown>;
    const entry: ProgressEntry = {};
    if (typeof s === "number" && Number.isFinite(s) && s > 0) entry.s = s;
    if (r) entry.r = 1;
    if (typeof n === "string" && n.trim()) entry.n = n;
    if (Object.keys(entry).length > 0) out[id] = entry;
  }
  return out;
}

/** Apply a change to one problem. `undefined` clears a field, and an entry with nothing left is dropped. */
export function withEntry(progress: SheetProgress, id: string, patch: ProgressEntry): SheetProgress {
  const entry = { ...progress[id], ...patch };
  if (!entry.s) delete entry.s;
  if (!entry.r) delete entry.r;
  if (!entry.n?.trim()) delete entry.n;
  const next = { ...progress };
  if (Object.keys(entry).length > 0) next[id] = entry;
  else delete next[id];
  return next;
}

/** Add `incoming` to `current` without losing anything: marks are combined, and two different notes are both kept. */
export function mergeProgress(current: SheetProgress, incoming: SheetProgress): SheetProgress {
  const next: Record<string, ProgressEntry> = { ...current };
  for (const [id, b] of Object.entries(incoming)) {
    const a = current[id];
    if (!a) {
      next[id] = b;
      continue;
    }
    const merged: ProgressEntry = { ...b, ...a };
    if (a.n && b.n && !a.n.includes(b.n)) merged.n = b.n.includes(a.n) ? b.n : `${a.n}\n${b.n}`;
    next[id] = merged;
  }
  return next;
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** Days in a row with a solve, ending today, or yesterday if nothing is solved yet today. */
export function currentStreak(progress: SheetProgress, now: number): number {
  const days = new Set(Object.values(progress).flatMap((e) => (e.s ? [dayKey(new Date(e.s))] : [])));
  const day = new Date(now);
  // Noon, so stepping back a day is safe across daylight-saving changes.
  day.setHours(12, 0, 0, 0);
  if (!days.has(dayKey(day))) day.setDate(day.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(day))) {
    streak++;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

export const countSolved = (progress: SheetProgress, ids: readonly string[]) =>
  ids.reduce((n, id) => n + (progress[id]?.s ? 1 : 0), 0);

export const countReview = (progress: SheetProgress, ids: readonly string[]) =>
  ids.reduce((n, id) => n + (progress[id]?.r ? 1 : 0), 0);

export type StatusFilter = "all" | "unsolved" | "solved" | "review";

export interface RowFilter {
  query: string;
  status: StatusFilter;
  /** Judges to show; empty shows all. */
  platforms: readonly string[];
}

/** Whether a row passes the filter. Every word of the query must match the row or the person's note on it. */
export function matchesFilter(row: SheetRow, filter: RowFilter, progress: SheetProgress): boolean {
  const entry = progress[row.id];
  if (filter.status === "unsolved" && entry?.s) return false;
  if (filter.status === "solved" && !entry?.s) return false;
  if (filter.status === "review" && !entry?.r) return false;
  if (filter.platforms.length > 0 && !filter.platforms.includes(row.platform)) return false;
  const words = filter.query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const note = entry?.n?.toLowerCase() ?? "";
  return words.every((w) => row.text.includes(w) || note.includes(w));
}

// ---------------------------------------------------------------------------
// Export file

export function serializeProgress(progress: SheetProgress, now: number): string {
  return JSON.stringify({ version: 1, exported: new Date(now).toISOString(), progress }, null, 2);
}

/** Read an export (`{ version, exported, progress }`, or a bare progress record). `null` if it holds no progress. */
export function parseProgressFile(text: string): SheetProgress | null {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  const inner = data && typeof data === "object" && "progress" in data ? data.progress : data;
  const progress = parseProgress(inner);
  return progress && Object.keys(progress).length > 0 ? progress : null;
}

// ---------------------------------------------------------------------------
// External store

type Listener = () => void;
const listeners = new Set<Listener>();
let snapshot: SheetProgress | null = null;

function read(): SheetProgress {
  const raw = readRaw(STORAGE_KEYS.sheetProgress);
  if (!raw) return EMPTY;
  try {
    return parseProgress(JSON.parse(raw)) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

function onStorageEvent(e: StorageEvent) {
  if (e.key !== null && e.key !== STORAGE_KEYS.sheetProgress) return;
  snapshot = null;
  listeners.forEach((l) => l());
}

export function subscribeProgress(listener: Listener): () => void {
  if (listeners.size === 0) {
    // Nothing was listening for other tabs' writes until now.
    snapshot = null;
    window.addEventListener("storage", onStorageEvent);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorageEvent);
  };
}

/** Stable until something changes. Unchanged entries keep their identity across local writes. */
export function getProgress(): SheetProgress {
  return (snapshot ??= read());
}

export const getServerProgress = (): SheetProgress => EMPTY;

/** Throws StorageWriteError, leaving the current progress in place. */
export function saveProgress(next: SheetProgress): void {
  writeRaw(STORAGE_KEYS.sheetProgress, JSON.stringify(next));
  snapshot = next;
  listeners.forEach((l) => l());
}

export function updateEntry(id: string, patch: ProgressEntry): void {
  saveProgress(withEntry(getProgress(), id, patch));
}
