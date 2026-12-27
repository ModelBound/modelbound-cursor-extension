# Changelog

## 1.14.1

### Fixed
- Saving or deleting a skill file no longer asks people without an account to sign in.
- When the platform refuses a request, the reason is shown once and the file is left alone. The reply can never be taken for a skill file.

### Added
- Tests in a real editor of saving files while signed out, without a plan, with one, and after edits in both places.

## 1.14.0

### Changed
- The description and guide start with what works without an account. The extension never asked for sign-in on first start, and the guide no longer says it does.

### Fixed
- Files with Windows line endings are read correctly.

### Added
- The sample files shared by every ModelBound tool, tested on macOS, Windows and Linux before each release.

## 1.12.0 — 2026-10-13

### Added
- Flight Check: skill, rule and prompt files are scanned offline on open and save. Blocking issues (prompt injection, secrets, exfiltration, destructive commands) show as errors in the Problems panel; warnings for loop traps, wildcard tools and missing output format. No network or AI cost.
- `ModelBound: Flight Check (safety scan)` command.


## 1.11.0 — 2026-10-11

### Changed
- Removed the numeric trust score. The CodeLens and Test & Optimize panel show pass / warnings / blocking from findings.
- Gate settings configure latency and saved-test gates only (no trust threshold). Harness presets drop `min_trust`.

## 1.10.4 — 2026-09-27

### Fixed
- Local `npm test` on macOS with VS Code 1.139+ test downloads (use `Code` when `Electron` binary is absent)

## 1.10.3 — 2026-09-27

### Added
- Manifest parity tests: every `package.json` command must be registered in source
- Unit tests for outcome verdict vocabulary (CLI/MCP alignment)
- `docs/PARITY.md` — extension vs CLI vs plugin coverage
- `npm run test:validate` and CI extension-host smoke on all PRs

## 1.9.0 — 2026-06-13

### Added
- **Palette commands** for Skill Development Pipeline features:
  - `ModelBound: Run Skill Test` — executes `skill.test` MCP tool and shows pass/fail summary
  - `ModelBound: Show Skill Versions` — opens a webview panel listing checkpoints with scores, labels, and restore/diff actions
  - `ModelBound: Diff Skill Versions` — quick-pick two versions and show a diff document
  - `ModelBound: Show Project Health` — displays overall score, budgets, and suggestions
- **Persistent status bar** (`ModelBoundStatusBar`) — polls `pipeline.status` every 30s, shows score + budget warnings, click opens health
- **CodeLens on SKILL.md files** (`SkillCodeLensProvider`) — shows version count, latest score, and quick-action buttons for Pipeline and Test directly above the frontmatter
- **Version webview** — interactive table with Restore and Diff buttons; restore opens the content in a new editor
- **60-second undo toast** after restore — shows an information message with "Undo Restore" button that triggers the editor undo stack

## 1.8.6

- Refined auto-sync watcher globs and realtime echo suppression for cloud-to-IDE pulls.
