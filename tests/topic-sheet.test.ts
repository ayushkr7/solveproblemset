import { test } from "node:test";
import assert from "node:assert/strict";
import { CP_SHEET } from "../src/data/topic-sheets/cp";
import { DSA_SHEET } from "../src/data/topic-sheets/dsa";
import {
  countSolved,
  currentStreak,
  matchesFilter,
  mergeProgress,
  parseProgress,
  parseProgressFile,
  serializeProgress,
  withEntry,
  type RowFilter,
} from "../src/lib/sheet-progress";
import { buildTree, keyPath, problemId, ratingLabel, type TopicNode } from "../src/lib/topic-sheet";

const dsa = buildTree(DSA_SHEET);
const cp = buildTree(CP_SHEET);

for (const [name, tree, topics, rows, ids] of [
  ["DSA", dsa, 21, 754, 674],
  ["CP", cp, 11, 710, 607],
] as const) {
  test(`${name} sheet: complete, with unique keys and usable links`, () => {
    assert.equal(tree.topics.length, topics);
    assert.equal(tree.rows.length, rows);
    assert.equal(tree.ids.length, ids);
    const keys = [...tree.keys, ...tree.rows.map((r) => r.key)];
    assert.equal(new Set(keys).size, keys.length);
    for (const r of tree.rows) {
      assert.ok(r.title && r.ref && r.platform);
      assert.match(r.url, /^https?:\/\//);
      assert.doesNotMatch(`${r.title}${r.hint ?? ""}`, /\\/, "no raw LaTeX");
    }
    const visit = (t: TopicNode) => {
      assert.ok(t.rows.length > 0 !== t.topics.length > 0, `${t.key} holds problems or subtopics, not both`);
      t.topics.forEach(visit);
    };
    tree.topics.forEach(visit);
    assert.equal(
      tree.platforms.reduce((n, p) => n + p.ids.length, 0),
      ids,
    );
  });
}

test("one id always means one problem", () => {
  const refs = new Map<string, string>();
  for (const r of [...dsa.rows, ...cp.rows]) {
    assert.equal(refs.get(r.id) ?? r.ref, r.ref, r.id);
    refs.set(r.id, r.ref);
  }
});

test("problem ids ignore scheme, www and trailing slash but keep the query", () => {
  assert.equal(problemId("https://www.spoj.com/problems/LCA/"), "spoj.com/problems/lca");
  assert.notEqual(problemId("http://poj.org/problem?id=1265"), problemId("http://poj.org/problem?id=2411"));
});

test("ratingLabel says what the rating measures", () => {
  assert.equal(ratingLabel({ platform: "Codeforces", rating: "1700" }), "Codeforces rating");
  assert.equal(ratingLabel({ platform: "LeetCode", rating: "1591" }), "LeetCode contest rating");
  assert.equal(ratingLabel({ platform: "LeetCode", rating: "Medium" }), "LeetCode difficulty");
  assert.match(ratingLabel({ platform: "AtCoder", rating: "~1459" }), /^Estimated/);
});

test("keyPath lists the enclosing topics", () => {
  assert.deepEqual(keyPath("a--b-c--d"), ["a", "a--b-c", "a--b-c--d"]);
});

test("withEntry sets and clears marks, and drops empty entries", () => {
  const one = withEntry({}, "x", { s: 5 });
  assert.deepEqual(one, { x: { s: 5 } });
  assert.deepEqual(withEntry(one, "x", { r: 1 }), { x: { s: 5, r: 1 } });
  assert.deepEqual(withEntry(one, "x", { s: undefined }), {});
  assert.deepEqual(withEntry({}, "x", { n: "  " }), {});
  assert.equal(countSolved(one, ["x", "y"]), 1);
});

test("merge keeps existing marks and both notes, and is repeatable", () => {
  const a = { x: { s: 5, n: "mine" }, y: { r: 1 as const } };
  const b = { x: { s: 9, r: 1 as const, n: "theirs" }, z: { s: 1 } };
  const merged = mergeProgress(a, b);
  assert.deepEqual(merged, { x: { s: 5, r: 1, n: "mine\ntheirs" }, y: { r: 1 }, z: { s: 1 } });
  assert.deepEqual(mergeProgress(merged, b), merged);
});

test("progress files round-trip; malformed ones are rejected", () => {
  const p = { x: { s: 5, r: 1 as const, n: "note" } };
  assert.deepEqual(parseProgressFile(serializeProgress(p, 0)), p);
  assert.deepEqual(parseProgressFile(JSON.stringify(p)), p);
  for (const bad of ["nope", "[]", "null", "{}", '{"progress":[]}', '{"x":{"s":"1"}}'])
    assert.equal(parseProgressFile(bad), null, bad);
  assert.deepEqual(parseProgress({ a: { s: "x", n: "ok" }, b: null, c: { s: NaN } }), { a: { n: "ok" } });
});

test("streak counts back from today, or from yesterday", () => {
  const at = (day: number) => new Date(2026, 4, day, 9).getTime();
  const p = { a: { s: at(10) }, b: { s: at(9) }, c: { s: at(8) }, d: { s: at(5) } };
  assert.equal(currentStreak(p, at(10)), 3);
  assert.equal(currentStreak(p, at(11)), 3);
  assert.equal(currentStreak(p, at(12)), 0);
  assert.equal(currentStreak({}, at(12)), 0);
});

test("filter by status, platform and words, including the person's notes", () => {
  // Not from the real sheets, whose problems change.
  const row = buildTree([
    {
      title: "Sorting Fundamentals",
      problems: [
        {
          title: "Sort an Array",
          url: "https://leetcode.com/problems/sort-an-array/",
          platform: "LeetCode",
          ref: "LC 912",
        },
      ],
    },
  ]).rows[0]!;
  const all: RowFilter = { query: "", status: "all", platforms: [] };
  assert.ok(matchesFilter(row, all, {}));
  assert.ok(matchesFilter(row, { ...all, query: "LC 912" }, {}));
  assert.ok(matchesFilter(row, { ...all, query: "sorting fundamentals" }, {}), "topic names match");
  assert.ok(!matchesFilter(row, { ...all, query: "pivot" }, {}));
  assert.ok(matchesFilter(row, { ...all, query: "pivot" }, { [row.id]: { n: "Random Pivot" } }));
  assert.ok(!matchesFilter(row, { ...all, status: "solved" }, {}));
  assert.ok(!matchesFilter(row, { ...all, status: "unsolved" }, { [row.id]: { s: 1 } }));
  assert.ok(matchesFilter(row, { ...all, status: "review" }, { [row.id]: { r: 1 } }));
  assert.ok(!matchesFilter(row, { ...all, platforms: ["CSES"] }, {}));
});
