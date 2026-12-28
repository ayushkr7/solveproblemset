/**
 * Topic sheets (/dsa-sheet, /cp-sheet): a fixed list of problems in a tree of
 * topics. This file holds the shape of the data and the pure logic over it;
 * what the person has solved, flagged or noted is in lib/sheet-progress.ts.
 */

export interface SheetProblem {
  title: string;
  url: string;
  /** The judge's display name, e.g. "Codeforces". */
  platform: string;
  /** Short reference, e.g. "LC 509" or "CF 1985B". */
  ref: string;
  /** How hard it is, as the judge's users know it: see ratingLabel. */
  rating?: string;
  /** The key idea, in a few words. */
  hint?: string;
}

/** What a problem's `rating` measures: "1700", "~1459" (an estimate) or "Medium". */
export function ratingLabel({ platform, rating = "" }: Pick<SheetProblem, "platform" | "rating">): string {
  if (platform === "AtCoder") return "Estimated difficulty (AtCoder Problems)";
  if (platform === "LeetCode") return /\d/.test(rating) ? "LeetCode contest rating" : "LeetCode difficulty";
  return `${platform} rating`;
}

/** A topic holds either subtopics or problems. */
export interface SheetTopic {
  title: string;
  /** Path of the topic's page on NOTES_URL. */
  notes?: string;
  topics?: readonly SheetTopic[];
  problems?: readonly SheetProblem[];
}

export type TopicSheetId = "dsa" | "cp";

/** Where topics' `notes` paths live. */
export const NOTES_URL = "https://dsa-cp-notes.krayush-ak.workers.dev";

/**
 * A problem's identity, from its URL: no scheme, "www." or trailing slash, in
 * lower case. The same problem under two topics, or in both sheets, has one id
 * and so one tick. The query string is kept because UVa, POJ and Timus put the
 * problem number there.
 */
export function problemId(url: string): string {
  const u = new URL(url);
  return (u.hostname.replace(/^www\./, "") + u.pathname.replace(/\/+$/, "") + u.search).toLowerCase();
}

/** One row of the sheet. A problem listed under several topics has a row in each. */
export interface SheetRow extends SheetProblem {
  id: string;
  /** Unique within the sheet, and usable as a DOM id. */
  key: string;
  /** Lower-case text that search matches: title, reference, platform, hint and topics. */
  text: string;
}

export interface TopicNode {
  /** Unique within the sheet, and usable as a DOM id: "sorting/merge-sort" → "sorting--merge-sort". */
  key: string;
  title: string;
  notes?: string;
  topics: TopicNode[];
  rows: SheetRow[];
  /** Distinct problem ids here and in every subtopic. */
  ids: string[];
}

export interface TopicTree {
  topics: TopicNode[];
  rows: SheetRow[];
  ids: string[];
  /** Judges by number of distinct problems, largest first. */
  platforms: { name: string; ids: string[] }[];
  /** Every topic's key, at every level. */
  keys: string[];
}

function slug(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function buildTree(sheet: readonly SheetTopic[]): TopicTree {
  const rows: SheetRow[] = [];
  const keys: string[] = [];

  const visit = (topic: SheetTopic, parentKey: string, parentTitles: string): TopicNode => {
    const key = parentKey ? `${parentKey}--${slug(topic.title)}` : slug(topic.title);
    const titles = `${parentTitles} ${topic.title}`;
    keys.push(key);
    const topics = (topic.topics ?? []).map((t) => visit(t, key, titles));
    const own = (topic.problems ?? []).map((p, i) => ({
      ...p,
      id: problemId(p.url),
      key: `${key}--${i + 1}`,
      text: `${p.title} ${p.ref} ${p.platform} ${p.hint ?? ""} ${titles}`.toLowerCase(),
    }));
    rows.push(...own);
    const ids = [...new Set([...own.map((r) => r.id), ...topics.flatMap((t) => t.ids)])];
    return { key, title: topic.title, notes: topic.notes, topics, rows: own, ids };
  };

  const topics = sheet.map((t) => visit(t, "", ""));
  const byPlatform = new Map<string, Set<string>>();
  for (const r of rows) {
    const ids = byPlatform.get(r.platform) ?? new Set();
    byPlatform.set(r.platform, ids.add(r.id));
  }
  return {
    topics,
    rows,
    ids: [...new Set(rows.map((r) => r.id))],
    platforms: [...byPlatform]
      .map(([name, ids]) => ({ name, ids: [...ids] }))
      .sort((a, b) => b.ids.length - a.ids.length),
    keys,
  };
}

/** A topic's key and those of the topics around it, outermost first. */
export function keyPath(key: string): string[] {
  const parts = key.split("--");
  return parts.map((_, i) => parts.slice(0, i + 1).join("--"));
}
