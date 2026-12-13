# AGENTS.md
Rules version: 2026-12-13
Profile: A (public, Chrome Web Store extension)
Type: extension (Manifest V3, no backend)

## 0. Global rules (read first)
Memory tools: `memory_search "dev.rules"`, then `memory_get dev.rules.index`. Follow them; this file only adds repo specifics.
If you have no memory tools: (1) work on a branch, open a PR, run lint and tests before merging, never push to `main`; (2) never commit secrets, add no dependency without justification, update every affected doc in the same PR; (3) ask before store submission or anything irreversible.
If a rule here or in memory is wrong or missing, fix it (`dev.rules.maintenance`).

## 1. Snapshot
Chrome extension that shows image dimensions, aspect ratios and details in an overlay (Inspector and Show All modes, with filters). Plain JS, no bundler. Fetches image URLs (file size and type only); no analytics or backend. Runtime: `.nvmrc` (Node 26 LTS). Permissions: `activeTab`, `scripting`, `storage`, host `<all_urls>` (overlays on any page); add none without justification in the PR, README and store listing.

## 2. Commands
| Task | Command |
|---|---|
| Install | `npm ci` |
| Lint | `npm run lint` (ESLint; `no-eval`, `no-implied-eval`, `no-new-func`, `no-script-url` enforced) |
| Test | `npm test` (node:test, CommonJS) |
| Build store zip | `npm run build` (writes `image-details-inspector-v<version>.zip`) |

## 3. Layout and repo rules
- Runtime files: `manifest.json`, `background.js` (service worker), `imageDetails.js` (content script, overlays), `imageUtils.js`, `inspectorMode.js`, `popup.html`/`popup.js`, `icons/`. `build.js` lists exactly what ships in the zip: add every new runtime file there.
- Never ship: `icons/promo-*`, `verification/`, `*.test.js`, `TASK_TEMPLATE.md`.
- Use `textContent`, never `innerHTML` with page data (overlays render untrusted page content).

## 4. Testing specifics
`imageDetails.test.js` covers pure helpers (aspect ratio parsing and similar); keep new logic in pure functions in `imageUtils.js` so it is testable. `verification/` is a manual Playwright script (`verify_scripts.py`, not run in CI). Manual QA for content-script or manifest changes: load the built zip unpacked, test Inspector and Show All on a static page and an SPA, confirm no console errors.

## 5. Release and deploy
Runbook: `RELEASE.md`. `tag-release.yml` tags `v<manifest version>` when a merge changes the version; `release-zip.yml` builds the zip on the tag, validates it and attaches it to the GitHub Release. Store upload is manual and needs Brandon's go-ahead. Bump `manifest.json` and `package.json` together in the release PR.

## 6. Docs map (if you change X, check Y; then search the whole repo)
| Change | Check |
|---|---|
| Features, modes or filters | `README.md` (Features, How to Use, Filtering), store listing copy, promo assets in `icons/promo-*` |
| Permissions | `README.md` Permissions Required, store permission justification |
| New runtime file | `build.js` zip list, `RELEASE.md` |
| Version | `manifest.json`, `package.json` |

## 7. Ask first (repo-specific)
Chrome Web Store submission, adding permissions or host access, adding network calls or analytics.

## 8. Known gotchas
- The only existing tag is `1.0.1` (no `v` prefix) while the manifest is 1.4.1; `tag-release` only tags future bumps.
- `TASK_TEMPLATE.md` is the old task brief; the `agent-task` issue form supersedes it.
- No required status check is set on `main` yet (ruleset pending Brandon).
