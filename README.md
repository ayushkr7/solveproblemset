# Solve Problemset

A client-side DSA / competitive-programming practice tracker. Build personalised problem sets from live, quality-filtered pools from Codeforces (by rating) and LeetCode (by difficulty), your own Excel sheet, Striver's A2Z and 180 sheets, or NeetCode's Blind 75. Time every solve and resume where you left off. Sets persist in `localStorage`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm test           # timing-logic unit tests
npm run typecheck
```

## Structure

```
src/
  app/                    routes: / (landing), /create, /sets, /sets/[id], /dsa-sheet, /cp-sheet
    api/sources/          GET /api/sources/leetcode, /api/sources/codeforces (server-side fetch + cache)
  components/             shared UI (header, theme toggle, confirm dialog, badges)
    ui/                   shadcn/ui-style components on Base UI (@base-ui/react): button, dialog,
                          alert-dialog, checkbox, dropdown-menu, radio-group, number-field, select, toggle, toast,
                          progress, field, input. Styled by globals.css tokens, not Tailwind; use
                          these instead of native controls or new primitives
    create/               problem-set form, adding custom sheets
    sets/                 previous-sets listing
    set-detail/           timer panel, problems table, detail page
    topic-sheet/          the DSA and CP sheet pages: filters, topic tree, problem rows
  data/
    sheets.ts             problem-source registry (add new sheets here)
    a2zproblemset.ts      Striver A2Z problems (source of truth)
    striver180problemset.ts  Striver 180 problems (source of truth)
    neetcodeBlind75.ts    NeetCode Blind 75 problems (source of truth)
    problems.ts           maps those files onto CatalogProblem
    topic-sheets/         DSA and CP sheets, problems grouped by topic (source of truth)
  hooks/                  useProblemSets / useProblemSet / useCustomSheets (external stores), useWorkbookPicker, useNow
  lib/
    timer.ts              pure session/timing logic (fully unit-tested)
    problem-sets.ts       localStorage repository + subscribable store
    topic-sheet.ts        topic-sheet data shape, problem ids, topic tree
    sheet-progress.ts     solved / review / note marks on the topic sheets (store, merge, filters)
    generate.ts           validation, sampling (by difficulty or rating), set construction
    sources/              live sources: leetcode.ts, codeforces.ts (fetch + quality filter), cache.ts, serve.ts
    storage.ts, theme.ts, format.ts, types.ts
    excel/                .xlsx import/export (see below)
    drive/                Google Drive import/export (see below)
tests/                    timer, excel, drive, sources (bundled sheets), live-sources
```

## Timing model

- Elapsed = banked active time + the live running segment. Paused or stopped time never accrues.
- Marking a problem solved records `elapsed − lastSolveMark` (the first solve measures from Start), then moves the mark.
- Unticking the most recent solve rolls the mark back, so its time carries into the next solve. Unticking an older solve clears only that problem.
- Problems ticked before Start are saved as _untimed_. Any solved problem's time can be edited by hand.
- The timer stores timestamps (`runningSince`), not tick counts, so reloads, navigation and throttled background tabs don't cause drift.

## Storage

Each set is stored under its own key, `solve-problemset:set:<uuid>`, so sets are independent. The theme is stored under `solve-problemset:theme`. Data saved before the rename (`blueprint-dsa:*`) is moved to these keys the first time the app touches storage. Saved data is validated when it's read, and the record carries a `schemaVersion` for future migrations. Changes made in other tabs sync through the `storage` event.

## DSA and CP sheets

`/dsa-sheet` and `/cp-sheet` list problems by topic, based on the problem pages of the [DSA & CP Notes](https://dsa-cp-notes.krayush-ak.workers.dev) site. They are separate from problem sets and have no timer.

- The lists are `src/data/topic-sheets/dsa.ts` and `cp.ts`. A topic holds either subtopics or problems. A problem's optional `rating` is its Codeforces rating, LeetCode contest rating or difficulty, or estimated AtCoder difficulty (`~1459`).
- A problem's id comes from its URL, query string included. The same problem under several topics, or in both sheets, shares one solved mark, review mark and note, and is counted once.
- Progress is stored under `solve-problemset:topic-progress`. **Progress data** exports and imports it as JSON, in the same format as the notes site's tracker, so progress from there can be imported. Importing merges with what's saved.

## Excel import / export

On My Sets you can select sets and export them (**Export selected**, **Export all**, or a card's **Export**) into a single `.xlsx` workbook, and import any number of sets from one workbook (**Import sets**). The info button next to Import sets shows the format in the app.

Format version 2 has two worksheets, linked by `SetID`:

- `ProblemSets`: one row per set, with `SetID`, `SetName`, `SourceSheet` and `CreatedAt`, plus optional `ElapsedSeconds`, `TimerState`, `FormatVersion` and `CustomSheet`.
- `Problems`: one row per problem, with `SetID`, `ProblemName`, `ProblemURL`, `Difficulty`, `Status`, `TimeMinutes` and `Order`, plus optional `LeetCodeURL`, `Topic` and `Rating` (Codeforces).

Single-set files in format 1 (`ProblemSet` / `Problems` / `Session` worksheets) can still be imported.

- `lib/excel/schema.ts` is the single definition of the format. Export, import validation and the in-app guide all read from it. To change the format, bump `FORMAT_VERSION` there.
- `import.ts` validates the whole workbook up front: one bad row rejects the file. `plan.ts` decides what happens to each set (import, rename or skip) when names clash with saved sets or with each other. `export.ts` builds the workbook. All three are pure and unit-tested.
- `xlsx.ts` is the only code that uses ExcelJS, which is loaded on demand. `transfer.ts` handles the browser side (file checks, download).
- Importing shows a preview first. Saving goes through `saveNewSets`, which writes every set or none: if any write fails, the sets already written are removed. Each imported set gets a new id, so existing sets are never overwritten. Imported timers are never running.

## Google Drive

When Google credentials are configured, Import sets and each Export button open a menu: this device, or Google Drive.

- **Export to Drive** uploads the same `.xlsx` into a `Solve Problemset` folder in My Drive. The folder is created on first use. A file with the same name is never replaced; Drive keeps both. The toast links to the new file.
- **Import from Drive** opens Google Picker. You can pick an `.xlsx` or a Google Sheet; a Sheet is converted to `.xlsx` by Drive. The file then goes through the same validation, preview and atomic save as a local file.
- Everything runs in the browser. Google Identity Services opens a sign-in popup and gives an access token that is kept in memory only, so reloading the page signs you out of Drive. The only scope is `drive.file`, which reaches just the files the app creates or that you pick.
- `lib/drive/files.ts` holds the Drive REST calls (unit-tested with a stub `fetch`). `google.ts` loads Google's scripts on demand and handles sign-in and Picker. `transfer.ts` connects both to the Excel code. `components/sets/TransferMenu.tsx` is the device-or-Drive button.

Without credentials the menus are hidden and the buttons work with local files only, as before.

### Setup

1. In the [Google Cloud console](https://console.cloud.google.com/), create a project and enable the **Google Drive API** and the **Google Picker API**.
2. Configure the OAuth consent screen (Google Auth Platform): choose External and add the `https://www.googleapis.com/auth/drive.file` scope. It is a non-sensitive scope, so the app doesn't need Google's verification. While the app is in Testing, only the test users you add can sign in.
3. Create an **OAuth client ID** of type _Web application_. Under Authorized JavaScript origins, add `http://localhost:3000` and your production origin. You don't need redirect URIs.
4. Create an **API key**. Restrict it to the Google Picker API, and to your origins as HTTP referrers.
5. Set these at build time, in `.env.local` locally or in the build environment for `npm run deploy`. `NEXT_PUBLIC_*` values are inlined into the client bundle when it is built:

```bash
NEXT_PUBLIC_GOOGLE_CLIENT_ID=123456789012-abc….apps.googleusercontent.com
NEXT_PUBLIC_GOOGLE_API_KEY=AIza…
# Optional: the Cloud project number, which Picker needs. By default it is read from the client ID's prefix.
# NEXT_PUBLIC_GOOGLE_APP_ID=123456789012
```

Google sign-in only works from origins registered on the client. A LAN address such as `http://192.168.x.x:3000` can't be registered, so test Drive on `localhost`.

### Publishing (consent screen branding)

Before switching the app from Testing to In production, fill in the consent screen's Branding page with the values in `src/lib/site.ts`:

| Field                                  | Value                               |
| -------------------------------------- | ----------------------------------- |
| App name                               | Solve Problemset                    |
| User support email / developer contact | support@solveproblemset.com         |
| Application home page                  | https://solveproblemset.com         |
| Application privacy policy link        | https://solveproblemset.com/privacy |
| Application terms of service link      | https://solveproblemset.com/terms   |
| Authorized domains                     | solveproblemset.com                 |

The privacy policy (`src/app/privacy/page.tsx`) describes, in plain terms, what the app does with Drive: access limited to files it saves or the person picks, no server-side copies, no sharing, and Google's required Limited Use statement. If the Drive code changes what it accesses, stores or sends, update the policy and `LEGAL_UPDATED` in `src/lib/site.ts` in the same change. Every page links to both policies from the footer.

## Custom sheets

On the create page, **Add a custom sheet** turns an Excel workbook into a source you can create sets from, like the built-in sheets. The file can come from this device or Google Drive. The info button beside "Choose a source" shows the format in the app.

The format follows Striver's A2Z sheet: one row per problem on the first worksheet (it can have any name), with `SNo`, `Problem`, `Difficulty`, `Rating`, `LeetCodeURL` and `CodeforcesURL`. `SNo` and `Problem` are required, and each row needs at least one of the two links. A row with a `CodeforcesURL` is a Codeforces problem and needs a `Rating` (with no `Difficulty`, the rating sets the tier, using the Codeforces source's bands); any other row is a LeetCode problem and needs a `Difficulty`. Headers are matched loosely (`S. No.` and `LeetCode URL` work), and column order doesn't matter, because these files are made by hand. Extra columns are ignored.

- `lib/excel/schema.ts` (`CUSTOM_SHEET`) defines the format; `lib/excel/custom-sheet.ts` validates it. As with imports, one bad row rejects the file, and every issue is listed with its row.
- `lib/custom-sheets.ts` stores each sheet under `solve-problemset:sheet:<id>`, in this browser only. Names are unique, ignoring case.
- A set made from one has `sheetId: "custom"` and keeps the sheet's name in `customSheetName`, so it still reads right after the sheet is removed. That name also links sets to their sheet for "Only new problems", including after the file is added again, and travels through Excel in the optional `CustomSheet` column.
- LeetCode problems are picked by difficulty and Codeforces problems by rating range. A sheet with both shows both pickers in section 03 ("Set the problem mix"), either of which can be 0, and one set gets both (`pickMix` in `lib/generate.ts`). A sheet with only one platform shows just its picker.
- With both links, the title opens Codeforces and LeetCode is offered beside it (`url` and `leetCodeUrl`), so sets need no extra field. Problem ids come from that link, so they stay stable if the sheet is reordered.

## Problem data

None of the sheets has a public API, so each is bundled as its own file in `data/`. Those three files are the source of truth: Striver A2Z (431 problems), Striver 180 (179) and NeetCode Blind 75 (75). Each problem links to the sheet's own practice page (takeUforward or NeetCode) and, where there is one, to LeetCode. `data/problems.ts` maps the rows onto `CatalogProblem`. Problem ids are slugs from the problem links (the takeUforward slug for Striver, the LeetCode slug for Blind 75), so they stay stable if a sheet is reordered.

Each sheet loads lazily through `fetchSheetProblems`, so a remote source could replace a file without UI changes. To update a sheet, edit its file; to add one, follow the comment at the top of `data/sheets.ts`.

## Live sources

LeetCode and Codeforces are fetched by this app's server, never by the browser, and filtered down to problems worth practising. Each route caches its list in memory: once the list is stale it keeps serving the last good copy while a single refresh runs, and a failed refresh never takes the list away. The lists are sent as plain JSON, about 1.1 MB for Codeforces and 0.5 MB for LeetCode. Cloudflare compresses them at the edge to about 140 KB and 70 KB; a local `next start` sends them uncompressed. Don't gzip them in the route: the Workers runtime would compress them a second time.

|                 | Codeforces                                                                                                                                                  | LeetCode                                                                       |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Upstream        | Official API: `problemset.problems` and `contest.list` (2 calls, spaced for its 1-call-per-2-s limit)                                                       | The GraphQL problem list its own site uses (unofficial; about 37 pages of 100) |
| Refresh         | Every 6 h                                                                                                                                                   | Every 24 h                                                                     |
| Quality filter  | Rated problems from regular rated rounds held since 2016 (no April Fools, Kotlin Heroes, unrated mirrors…), without the least-solved quarter at each rating | Free Algorithms problems with 500+ likes and at least 80% positive votes       |
| Pool (Oct 2026) | about 5,500 problems across 800–3500                                                                                                                        | about 1,670 (397 E / 904 M / 372 H)                                            |
| Picked by       | Rating range and count, spread evenly across the ratings in the range                                                                                       | Easy / Medium / Hard counts                                                    |

The thresholds are constants at the top of `lib/sources/codeforces.ts` and `lib/sources/leetcode.ts`. Codeforces ratings map to tiers as below 1200 = Easy, below 1800 = Medium, and the rest Hard, and each problem keeps its exact rating.

LeetCode has no supported public API, and its robots.txt disallows `/graphql` for crawlers. The endpoint can change without notice, and LeetCode's terms apply, so check them before running this on a public deployment. The once-a-day cache keeps traffic to about 37 requests a day per server process.
