"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { ChevronDownIcon, DownloadIcon, ShuffleIcon, TrashIcon, UploadIcon } from "@/components/Icons";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Toaster, ToastProvider, useToast } from "@/components/ui/toast";
import { Toggle } from "@/components/ui/toggle";
import { useSheetProgress } from "@/hooks/useSheetProgress";
import { plural } from "@/lib/format";
import {
  countReview,
  countSolved,
  currentStreak,
  getProgress,
  matchesFilter,
  mergeProgress,
  parseProgressFile,
  saveProgress,
  serializeProgress,
  updateEntry,
  type ProgressEntry,
  type StatusFilter,
} from "@/lib/sheet-progress";
import { STORAGE_KEYS, StorageWriteError, readRaw, writeRaw } from "@/lib/storage";
import { buildTree, keyPath, type SheetTopic, type TopicNode, type TopicSheetId } from "@/lib/topic-sheet";
import { TopicSection, type SheetContext } from "./TopicSection";
import styles from "./TopicSheet.module.css";

interface TopicSheetProps {
  id: TopicSheetId;
  eyebrow: string;
  title: string;
  lede: string;
  sheet: readonly SheetTopic[];
}

const STATUSES: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "unsolved", label: "Unsolved" },
  { value: "solved", label: "Solved" },
  { value: "review", label: "Review" },
];

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function TopicSheet(props: TopicSheetProps) {
  return (
    <ToastProvider>
      <SheetView {...props} />
      <Toaster />
    </ToastProvider>
  );
}

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

function SheetView({ id, eyebrow, title, lede, sheet }: TopicSheetProps) {
  const toast = useToast();
  const progress = useSheetProgress();
  const tree = useMemo(() => buildTree(sheet), [sheet]);

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [platforms, setPlatforms] = useState<readonly string[]>([]);
  // Filters look at progress as it was when they were last changed, so a row
  // doesn't vanish from "Unsolved" the moment it's ticked.
  const [basis, setBasis] = useState(progress);
  const [open, setOpen] = useOpenTopics(id, tree.keys);
  /** Topics closed by hand during a search, which otherwise opens every match. */
  const [closedInSearch, setClosedInSearch] = useState<ReadonlySet<string>>(new Set());
  const [target, setTarget] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const progressMenuRef = useRef<HTMLButtonElement>(null);

  const deferredQuery = useDeferredValue(query);
  const searching = deferredQuery.trim() !== "";
  const filtered = searching || status !== "all" || platforms.length > 0;

  const { visible, visibleKeys } = useMemo(() => {
    const filter = { query: deferredQuery, status, platforms };
    const visible = tree.rows.filter((r) => matchesFilter(r, filter, basis));
    // A row's key is its topic's key plus its number, so its path includes every enclosing topic.
    return { visible, visibleKeys: new Set(visible.flatMap((r) => keyPath(r.key))) };
  }, [tree, deferredQuery, status, platforms, basis]);

  const solved = countSolved(progress, tree.ids);
  const review = countReview(progress, tree.ids);
  const now = Date.now();
  const week = tree.ids.filter((p) => now - (progress[p]?.s ?? 0) < WEEK_MS).length;
  const streak = currentStreak(progress, now);
  const pct = Math.floor((100 * solved) / tree.ids.length);

  /** Run a write; on failure say why. */
  function save(write: () => void): boolean {
    try {
      write();
      return true;
    } catch (err) {
      if (!(err instanceof StorageWriteError)) throw err;
      toast.error(
        err.reason === "quota"
          ? "Browser storage is full, so this wasn’t saved."
          : "Browser storage is unavailable, so progress can’t be saved.",
      );
      return false;
    }
  }

  // Stable identity for memoised rows; always calls the latest `save`.
  const saveRef = useRef(save);
  useEffect(() => {
    saveRef.current = save;
  });
  const [onChange] = useState(
    () => (problem: string, patch: ProgressEntry) => saveRef.current(() => updateEntry(problem, patch)),
  );

  function toggleTopic(key: string, next: boolean) {
    const update = (prev: ReadonlySet<string>, add: boolean) => {
      const out = new Set(prev);
      if (add) out.add(key);
      else out.delete(key);
      return out;
    };
    if (searching) setClosedInSearch((prev) => update(prev, !next));
    else setOpen((prev) => update(prev, next));
  }

  /** Open everything around `key`, then scroll to it. */
  function reveal(key: string) {
    if (searching) setClosedInSearch(new Set());
    setOpen((prev) => new Set([...prev, ...keyPath(key)]));
    setTarget(key);
  }

  // Runs once the target's topics have been rendered open.
  useEffect(() => {
    if (!target) return;
    setTarget(null);
    const el = document.getElementById(target);
    if (!el) return;
    const link = el.querySelector<HTMLElement>("a[data-problem]");
    if (el.matches("li") && link) {
      el.scrollIntoView({ block: "center", behavior: scrollBehavior() });
      link.focus({ preventScroll: true });
      el.classList.remove(styles.flash!);
      void el.offsetWidth; // restart the animation if it's the same row again
      el.classList.add(styles.flash!);
    } else {
      el.scrollIntoView({ block: "start", behavior: scrollBehavior() });
      el.querySelector("button")?.focus({ preventScroll: true });
    }
  }, [target]);

  // Links such as /dsa-sheet#graphs open that topic.
  useEffect(() => {
    const openHash = () => {
      const key = decodeURIComponent(window.location.hash.slice(1));
      if (tree.keys.includes(key)) reveal(key);
    };
    openHash();
    window.addEventListener("hashchange", openHash);
    return () => window.removeEventListener("hashchange", openHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tree]);

  function clearFilters() {
    setQuery("");
    setStatus("all");
    setPlatforms([]);
  }

  function pickRandom() {
    const pool = visible.filter((r) => !progress[r.id]?.s);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) reveal(pick.key);
    else toast.error(filtered ? "No unsolved problems match the filters." : "Every problem here is solved.");
  }

  function exportProgress() {
    const now = Date.now();
    const url = URL.createObjectURL(new Blob([serializeProgress(getProgress(), now)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `sheet-progress-${new Date(now).toISOString().slice(0, 10)}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    toast.success(`Exported progress as ${a.download}`);
  }

  async function importProgress(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const incoming = parseProgressFile(await file.text().catch(() => ""));
    if (!incoming) {
      toast.error("That file isn’t a progress export.");
      return;
    }
    const next = mergeProgress(getProgress(), incoming);
    if (save(() => saveProgress(next))) {
      setBasis(next);
      toast.success(`Imported progress for ${plural(Object.keys(incoming).length, "problem")}`);
    }
  }

  const ctx: SheetContext = {
    progress,
    visible: visibleKeys,
    isOpen: (key) => (searching ? !closedInSearch.has(key) : open.has(key)),
    onToggle: toggleTopic,
    onChange,
  };
  const topics = tree.topics.filter((t) => visibleKeys.has(t.key));
  const hasProgress = Object.keys(progress).length > 0;

  return (
    <>
      <header className="page-head">
        <div className="page-head__meta">
          <span className="label">§ Sheet</span>
          <span className="label">{eyebrow}</span>
        </div>
        <h1 className="page-head__title">
          {title} <span className="serif-accent">sheet.</span>
        </h1>
        <p className="page-head__lede">{lede}</p>
      </header>

      <section className={styles.stats} aria-label="Progress">
        <div className={styles.statMain}>
          <p className={styles.statRow}>
            <span className={`mono tabular ${styles.statValue}`}>
              {solved}
              <span className={styles.statOf}> / {tree.ids.length}</span>
            </span>
            <span className={`mono tabular ${styles.pct}`}>{pct}%</span>
          </p>
          <Progress value={solved} max={tree.ids.length} aria-label="Problems solved" />
          <p className="label">Problems solved</p>
        </div>
        <Stat value={review} label="To review" />
        <Stat value={week} label="Solved in 7 days" />
        <Stat value={streak} unit={streak === 1 ? "day" : "days"} label="Current streak" />
      </section>

      <div className={styles.layout}>
        <TopicIndex topics={tree.topics} ctx={ctx} onPick={reveal} />

        <div className={styles.main}>
          <div className={styles.filters} role="search" aria-label="Filter problems">
            <Input
              className={`input ${styles.search}`}
              type="search"
              autoComplete="off"
              placeholder="Search, e.g. “knapsack” or “CF 1373”"
              aria-label="Search problems, topics and your notes"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setClosedInSearch(new Set());
                setBasis(progress);
              }}
            />
            <div className={styles.segment} role="group" aria-label="Show">
              {STATUSES.map((s) => (
                <Toggle
                  key={s.value}
                  pressed={status === s.value}
                  onPressedChange={() => {
                    setStatus(s.value);
                    setBasis(progress);
                  }}
                >
                  {s.label}
                </Toggle>
              ))}
            </div>
            <div className={styles.platforms} role="group" aria-label="Filter by judge">
              {tree.platforms.map(({ name, ids }) => (
                <Toggle
                  key={name}
                  variant="bare"
                  className={styles.chip}
                  pressed={platforms.includes(name)}
                  onPressedChange={(on) => {
                    setPlatforms((prev) => (on ? [...prev, name] : prev.filter((p) => p !== name)));
                    setBasis(progress);
                  }}
                >
                  {name}
                  <span className={`tabular ${styles.chipCount}`}>
                    {countSolved(progress, ids)}/{ids.length}
                  </span>
                </Toggle>
              ))}
            </div>
          </div>

          <div className={styles.actions}>
            <span className={`mono tabular ${styles.shown}`} role="status">
              {filtered
                ? `${new Set(visible.map((r) => r.id)).size} of ${plural(tree.ids.length, "problem")}`
                : plural(tree.ids.length, "problem")}
            </span>
            {filtered && (
              <Button size="sm" variant="ghost" onClick={clearFilters}>
                Clear filters
              </Button>
            )}
            <span className={styles.spacer} />
            <Button size="sm" onClick={pickRandom}>
              <ShuffleIcon /> Random unsolved
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => (searching ? setClosedInSearch(new Set()) : setOpen(new Set(tree.keys)))}
            >
              Expand all
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => (searching ? setClosedInSearch(new Set(tree.keys)) : setOpen(new Set()))}
            >
              Collapse all
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger ref={progressMenuRef} className="btn btn--sm btn--ghost">
                Progress data <ChevronDownIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={exportProgress} disabled={!hasProgress}>
                  <DownloadIcon /> Export to file
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => fileRef.current?.click()}>
                  <UploadIcon /> Import from file
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setConfirmReset(true)} disabled={!hasProgress}>
                  <TrashIcon /> Reset all progress
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => void importProgress(e)}
            />
          </div>

          {topics.length > 0 ? (
            <div className={styles.topics}>
              {topics.map((t) => (
                <TopicSection key={t.key} topic={t} depth={0} ctx={ctx} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <p>No problems match these filters.</p>
              <Button size="sm" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={confirmReset}
        eyebrow="Confirm reset"
        title="Reset all sheet progress?"
        confirmLabel="Reset progress"
        returnFocus={progressMenuRef}
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          setConfirmReset(false);
          if (!save(() => saveProgress({}))) return;
          setBasis({});
          toast.success("Sheet progress reset");
        }}
      >
        <p>
          This clears every solved mark, review mark and note on both the DSA and CP sheets in this browser. Export your
          progress first if you want a backup. Your problem sets are not affected.
        </p>
      </ConfirmDialog>
    </>
  );
}

function Stat({ value, unit, label }: { value: number; unit?: string; label: string }) {
  return (
    <div className={styles.stat}>
      <p className={`mono tabular ${styles.statValue}`}>
        {value}
        {unit && <span className={styles.statOf}> {unit}</span>}
      </p>
      <p className="label">{label}</p>
    </div>
  );
}

/** Desktop side index: jump to a topic and see how far along each one is. */
function TopicIndex({
  topics,
  ctx,
  onPick,
}: {
  topics: TopicNode[];
  ctx: SheetContext;
  onPick: (key: string) => void;
}) {
  return (
    <nav className={styles.index} aria-label="Topics">
      <p className="label">Topics</p>
      <ol>
        {topics.map((t) => {
          const solved = countSolved(ctx.progress, t.ids);
          return (
            <li key={t.key}>
              <a
                href={`#${t.key}`}
                data-dimmed={!ctx.visible.has(t.key) || undefined}
                data-complete={solved === t.ids.length || undefined}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  window.history.replaceState(window.history.state, "", `#${t.key}`);
                  onPick(t.key);
                }}
              >
                <span>{t.title}</span>
                <span className={`mono tabular ${styles.indexCount}`}>
                  {solved}/{t.ids.length}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Which topics are open, remembered per sheet. All closed until hydrated. */
function useOpenTopics(id: TopicSheetId, keys: readonly string[]) {
  const [open, setOpenState] = useState<ReadonlySet<string>>(new Set());
  const storageKey = STORAGE_KEYS.openTopics(id);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(readRaw(storageKey) ?? "[]");
      if (Array.isArray(saved)) setOpenState((prev) => new Set([...prev, ...keys.filter((k) => saved.includes(k))]));
    } catch {
      /* unreadable: start closed */
    }
  }, [storageKey, keys]);

  const loaded = useRef(false);
  useEffect(() => {
    // The first run is before the saved value is applied.
    if (!loaded.current) {
      loaded.current = true;
      return;
    }
    try {
      writeRaw(storageKey, JSON.stringify([...open]));
    } catch {
      /* a convenience only; nothing to report */
    }
  }, [storageKey, open]);

  return [open, setOpenState] as const;
}
