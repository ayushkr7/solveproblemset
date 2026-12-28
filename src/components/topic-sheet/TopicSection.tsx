"use client";

import { memo, useEffect, useRef, useState } from "react";
import { ArrowRightIcon, BookmarkIcon, CheckIcon, ChevronDownIcon, ExternalIcon, PencilIcon } from "@/components/Icons";
import { formatDate } from "@/lib/format";
import { countReview, countSolved, type ProgressEntry, type SheetProgress } from "@/lib/sheet-progress";
import { NOTES_URL, ratingLabel, type SheetRow, type TopicNode } from "@/lib/topic-sheet";
import styles from "./TopicSheet.module.css";

export interface SheetContext {
  progress: SheetProgress;
  /** Keys of the topics and rows that pass the filters. */
  visible: ReadonlySet<string>;
  isOpen: (key: string) => boolean;
  onToggle: (key: string, open: boolean) => void;
  /** Returns whether it was saved. Stable, so unchanged rows don't re-render. */
  onChange: (problemId: string, patch: ProgressEntry) => boolean;
}

/** A collapsible topic. Its contents are only rendered while it's open. */
export function TopicSection({ topic, depth, ctx }: { topic: TopicNode; depth: 0 | 1 | 2; ctx: SheetContext }) {
  const open = ctx.isOpen(topic.key);
  const solved = countSolved(ctx.progress, topic.ids);
  const review = countReview(ctx.progress, topic.ids);
  const total = topic.ids.length;
  const Heading = (["h2", "h3", "h4"] as const)[depth];
  const bodyId = `${topic.key}--body`;

  return (
    <section
      id={topic.key}
      className={styles.topic}
      data-depth={depth}
      data-complete={solved === total || undefined}
      aria-label={topic.title}
    >
      <Heading className={styles.topicHead}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={open ? bodyId : undefined}
          onClick={() => ctx.onToggle(topic.key, !open)}
        >
          <ChevronDownIcon className={styles.chevron} />
          <span className={styles.topicTitle}>{topic.title}</span>
          {review > 0 && (
            <span className={`mono tabular ${styles.topicReview}`}>
              <BookmarkIcon />
              {review}
              <span className="visually-hidden"> to review</span>
            </span>
          )}
          <span className={`mono tabular ${styles.topicCount}`}>
            {solved}/{total}
            <span className="visually-hidden"> solved</span>
          </span>
          <span className={styles.bar} aria-hidden="true">
            <span style={{ width: `${(100 * solved) / total}%` }} />
          </span>
        </button>
      </Heading>
      {open && (
        <div id={bodyId} className={styles.topicBody}>
          {topic.notes && (
            <a className={styles.notesLink} href={NOTES_URL + topic.notes} target="_blank" rel="noopener noreferrer">
              Read the notes <ArrowRightIcon />
              <span className="visually-hidden"> on {topic.title} (opens in a new tab)</span>
            </a>
          )}
          {topic.topics
            .filter((t) => ctx.visible.has(t.key))
            .map((t) => (
              <TopicSection key={t.key} topic={t} depth={depth === 0 ? 1 : 2} ctx={ctx} />
            ))}
          {topic.rows.length > 0 && (
            <ul className={styles.rows}>
              {topic.rows
                .filter((r) => ctx.visible.has(r.key))
                .map((r) => (
                  <ProblemRow key={r.key} row={r} entry={ctx.progress[r.id]} onChange={ctx.onChange} />
                ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

/**
 * Native controls rather than components/ui: "Expand all" mounts 700+ rows at
 * once, and Base UI's per-control setup made that take seconds.
 */
const ProblemRow = memo(function ProblemRow({
  row,
  entry,
  onChange,
}: {
  row: SheetRow;
  entry: Readonly<ProgressEntry> | undefined;
  onChange: SheetContext["onChange"];
}) {
  const [editing, setEditing] = useState(false);
  const noteBtnRef = useRef<HTMLButtonElement>(null);
  const noteId = `${row.key}--note`;
  const solved = !!entry?.s;

  return (
    <li id={row.key} className={styles.row} data-solved={solved || undefined}>
      <label className={styles.check}>
        <input
          type="checkbox"
          checked={solved}
          onChange={(e) => onChange(row.id, { s: e.target.checked ? Date.now() : undefined })}
          aria-label={`Mark ${row.title} as solved`}
        />
        <CheckIcon />
      </label>
      <div className={styles.rowMain}>
        <a href={row.url} target="_blank" rel="noopener noreferrer" className={styles.problem} data-problem="">
          {row.title}
          <ExternalIcon className={styles.ext} />
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
        <p className={styles.meta}>
          <span className={styles.ref}>{row.ref}</span>
          {row.rating && (
            <span className={styles.rating} title={ratingLabel(row)}>
              <span className="visually-hidden">{ratingLabel(row)}: </span>
              {row.rating}
            </span>
          )}
          {row.hint && <span>{row.hint}</span>}
          {entry?.s && <span className={styles.solvedOn}>Solved {formatDate(new Date(entry.s).toISOString())}</span>}
        </p>
        {editing ? (
          <NoteEditor
            id={noteId}
            title={row.title}
            saved={entry?.n ?? ""}
            onSave={(n) => onChange(row.id, { n })}
            onClose={() => {
              setEditing(false);
              noteBtnRef.current?.focus();
            }}
          />
        ) : (
          entry?.n && <p className={styles.note}>{entry.n}</p>
        )}
      </div>
      <div className={styles.rowActions}>
        <button
          type="button"
          className={`${styles.iconBtn} ${styles.reviewBtn}`}
          aria-pressed={!!entry?.r}
          onClick={() => onChange(row.id, { r: entry?.r ? undefined : 1 })}
          aria-label={`Mark ${row.title} for review`}
          title="Mark for review"
        >
          <BookmarkIcon />
        </button>
        <button
          ref={noteBtnRef}
          type="button"
          className={styles.iconBtn}
          aria-expanded={editing}
          aria-controls={editing ? noteId : undefined}
          aria-label={`Your note on ${row.title}`}
          title="Your note"
          data-active={!!entry?.n || undefined}
          onClick={() => setEditing((v) => !v)}
        >
          <PencilIcon />
        </button>
      </div>
    </li>
  );
});

/** Saves shortly after typing stops, and at once on blur or close. */
function NoteEditor({
  id,
  title,
  saved,
  onSave,
  onClose,
}: {
  id: string;
  title: string;
  saved: string;
  onSave: (note: string) => boolean;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState(saved);
  const pending = useRef<{ note: string; timer: number } | null>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const saveRef = useRef(onSave);
  useEffect(() => {
    saveRef.current = onSave;
  });

  const [flush] = useState(() => () => {
    const p = pending.current;
    if (!p) return;
    window.clearTimeout(p.timer);
    pending.current = null;
    saveRef.current(p.note);
  });

  useEffect(() => {
    const el = areaRef.current;
    el?.focus();
    el?.setSelectionRange(el.value.length, el.value.length);
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [flush]);

  return (
    <textarea
      ref={areaRef}
      id={id}
      className={`input ${styles.noteInput}`}
      rows={3}
      placeholder="Key idea, mistakes, complexity…"
      aria-label={`Your note on ${title}`}
      value={draft}
      onChange={(e) => {
        const note = e.target.value;
        setDraft(note);
        if (pending.current) window.clearTimeout(pending.current.timer);
        pending.current = { note, timer: window.setTimeout(flush, 400) };
      }}
      onBlur={flush}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    />
  );
}
