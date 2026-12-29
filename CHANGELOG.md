# Changelog

## Unreleased

- Recheck all drafts in place and refresh stale results automatically before exporting a browser checklist.

- Back up a document batch locally and restore unfinished edits. Select a plain-text comparison summary without identifiers.

- Jump to a line with Ctrl/Cmd+G in the document editor. Export counts from a completed history comparison without paths, IDs or file contents.

- Keep each document’s selection and reading position when switching files and jump directly to the next unsaved edit.
- Check timestamps before labeling history changes. If two checks are reversed, offer to compare them in chronological order.

- Fix the frontmatter split: only LF and CRLF end a delimiter line. A closing `---` was also recognised after U+2028, U+2029 or a bare CR, so a field written after such a character was read as body text. Documents on ordinary line endings parse exactly as before.
- Add a dark appearance to the online document check page. It follows the system and can be switched with the button in the header; only that choice is stored in the browser.
- Shorten the online document check page: a one-line introduction, and no first-use guide, size hint or scope note. The 24 KiB limit is reported when a document exceeds it.

## 0.4.1 - 2026-11-16

- Update the schema validator and build/test dependencies to patched releases. Keep the CLI Node20 floor while using Node24 for development and CI. Scope the temporary minimatch override to typescript-estree.

- Validate the actual npm file list in both source CI and publication. Include the two named READMEs while continuing to refuse private, hidden, ambiguous and duplicate files.
- The 0.4.0 tag remains an unpublished failed build; it is not overwritten.

## 0.4.0 source changes - 2026-11-16

- Check retained repair originals, create a new bounded recovery copy, reopen the same operation after interruption and verify/download the copy without changing the selected directory.
- Bind new backups to the local selected directory, preserve v1 legacy manifests with original-plan verification, and invalidate confirmation on content, permissions or identity changes.
- Retain four private recovery slots, cancellation material and immutable completion evidence; keep queries read-only and copy reports path-redacted.

### Included source follow-ups (2026-11-02)

- Report Git URL/commit declarations as unknown remote identity rather than
  authenticated provenance. Explicit unknown-provenance policies also block
  declared sources and missing commits; ordinary warning policies are unchanged.
- Reject a passed artifact report whose receipt binding failed, before reading
  the current artifact directory. Keep failed checks with valid receipts and
  ordinary inspections without receipts compatible.
- Bind passed batch declarations to canonical contract metadata. Legacy
  packages require their explicit contract for revalidation; failed-only retry
  preserves original packages and already-passed reports.
- Record synthetic small, byte-limit and near-file-limit scan baselines while
  retaining the required before/after mutation checks and no cross-request cache.

### Included workbench follow-ups (2026-10-21)

- Add a loopback graphical workbench for real Skill and contract directories,
  with native macOS selection, read-only cancellation and offline report review.
- Review safe fixes, explicitly apply with backup, and recheck separately. Bind
  plans to the selected input snapshot; limit child output and saved evidence.

- Open offline verification reports at the first priority needing review and
  jump directly to other severity groups, including without JavaScript.
- Keep complete counts and the existing detail budget; omit empty groups and
  use readable status labels. Redaction and verification outcomes are unchanged.

## 0.3.0 - 2026-10-20

- Review all validated cross-file declarations and inspection limits in offline HTML, text and JSON reports, including CSV summaries, reference metadata and keyed integer allocations.
- Keep declarations visible when inputs are missing, retain legacy baselines without declaration metadata, and omit expected scalar values, raw identities and cell contents.
- Bound the checklist to 128 declarations and eight visible mappings per declaration; preserve complete mappings in the validated JSON report.


## 0.2.1 - 2026-10-19

- Locate citation metadata failures in both the delivered table and referenced table, including data-record positions and declared column mappings. Raw IDs and cell values remain omitted.
- Add a direct offline review link and replace unrelated zero-value statistic cards with inspected-file and reported-finding counts.
- Retain legacy baseline reports, accept all eight declared metadata mappings, and bound expanded HTML reference details to32 findings. Checks remain local and read-only.

## 0.2.0 - 2026-10-19

- Distribute exact citation digest/revision checks in the installable GitHub CLI
  archive, retaining bounded read-only checks and privacy-safe HTML review.
- Align package metadata, CLI version and current installation examples. The
  public npm registry remains 0.1.0; previous GitHub releases are preserved.

## Unreleased source - 2026-10-18

- Extend `reference_exists` with optional exact metadata bindings, such as a
  citation's digest and revision, while preserving existing normalized contracts.
- Share reference-index capacity across IDs and metadata: 100,000 indexed cells
  and 64 MiB of hashed values. Release partial indexes on exhaustion and retain
  only metadata hashes and row positions, without raw reference values.
- Add offline report review actions and an original synthetic citation example.
  Public release artifacts and runtime capabilities are unchanged.

## 0.1.7 - 2026-10-16

- Publish the verified GitHub CLI package with offline `verify --format html`,
  artifact HTML review, correction comparison and composite-key reconciliation.
- Preserve bounded inventory and artifact reads, stable-file checks, local-path
  redaction and the default no-execution boundary.
- Release run `38862793975` passed; all three downloaded payload checksums and
  GitHub provenance matched. An isolated install reported 0.1.7 and produced
  the new HTML review. This release uses GitHub distribution; npm remains 0.1.0.
- Earlier source-candidate entries below record the state at their original dates.

## Source quality — 2026-10-15

- Bound inventory, control inputs, profile discovery and sandbox staging; reject
  changing files, oversized inputs and duplicate JSON keys without partial success.
- Fail with setup exit 2 for unknown targets or invalid explicit profile directories.
- Bind behavior input digests to staged Skill bytes and clean up failed staging.
- Add optional `report --fail-on-unverified` for supplied-evidence CI decisions;
  ordinary report rendering and published package versions remain unchanged.

## Source maintenance — 2026-10-13

- Return exit2 for missing, non-directory, or symbolic-link artifact input roots.
  The offline HTML report now asks for corrected setup instead of suggesting
  that the selected delivery was inspected.
- Keep malformed delivery contents and failed artifact checks at exit1, preserve
  originals, and omit local paths and input contents from every report format.
- No package publication or runtime execution is performed.

## Source continuation — 2026-10-12

- Add `artifacts --compare` to review actual corrected files against a preserved
  JSON inspection from the same contract, with visible HTML/text/JSON transitions.
- Separate finding-category resolution and reconciliation count improvements
  from business acceptance; reject invalid or incomplete comparison evidence.
- Bound historical reads to1MiB and existing report ceilings, reuse stable-file
  reads and strict JSON parsing, and omit previous messages/record positions.
- Preserve source0.1.7 and existing public releases; no publishing is performed.

## 0.1.7 source candidate - 2026-10-10

- Add `artifacts --format html`: a self-contained offline delivery review with
  declared-check status, file/Receipt binding, record-identity defects, incomplete
  checks, observed metadata and concrete review actions.
- Preserve JSON/text and exit semantics. HTML uses the same local-path redaction,
  escapes every metadata field, includes no script or external request, and keeps
  source truth, author authentication and business approval separate.
- Locate affected CSV data records in preserved expected/delivered files, including
  split groups, without reporting IDs or amounts. Keep 8 row references per group,
  32 examples per check and 64 total; unknown positions are never invented.
  Default JSON/text observation and report shapes stay intact.
- Show at most 100 file details and 64 reconciliation cards, prioritizing failed
  and incomplete checks. Keep full-scope counts and explicit shortening notices;
  raw IDs, values and file contents never enter the report.
- This is a source update. GitHub0.1.4/npm0.1.0 remain the published packages.

## 0.1.6 source candidate - 2026-10-10

- Compare ordered two-to-four-column string identities as well as existing
  single keys. Organization-local IDs no longer need to be flattened into a
  delimiter string for integer reconciliation.
- Frame component counts and UTF-8 byte lengths; preserve exact spelling and
  positional aliases. Count every component and value against the existing
  100,000-cell limit. Invalid dimensions fail before artifact reads.
- Composite-key findings contain only the bounded declared column-name array;
  raw identifiers, fingerprints and amounts remain internal. Existing single-key
  contracts and reports retain their behavior.
- Add a reproducible synthetic multi-organization fixture. This source candidate
  is not a new GitHub/npm release; GitHub0.1.4/npm0.1.0 remain unchanged.

## 0.1.5 source candidate - 2026-10-09

- Add bounded per-key integer reconciliation across physical CSV files. Split
  deliveries pass; balanced but wrongly allocated values, missing/extra keys,
  overflow and exhausted indexes fail without exposing IDs or values. Reject
  same-file declarations before reading delivery files.
- Add source-only synthetic allocation fixtures and a full expansion roadmap.
  Existing physical, reference, coverage and summary rules remain in place.
- Derive CLI and report versions from the installed package metadata. Public
  GitHub v0.1.4 and npm0.1.0 remain unchanged; this candidate is not published.

## 0.1.4 - 2026-10-09

GitHub release run `37897733439` succeeded. Downloaded package/SBOM/manifest
checksums and asset digests matched; isolated installation and the packaged
synthetic delivery-coverage check passed with `execution: not-run`.

- Publish new tagged packages through GitHub Releases with SHA256 checksums,
  validated CycloneDX SBOM and required GitHub provenance, without an npm account.
- Keep npm-based CI defaults on the actually public 0.1.0 package; source and
  GitHub packages retain artifact/reference/target coverage capabilities.
- Preserve the earlier immutable tags and npm 0.1.0. Source, release artifacts
  and real external integration remain separate evidence.

## 0.1.3 - 2026-10-09

- Optional `require_all_targets` adds opt-in coverage of declared CSV
  targets, detecting expected records with no delivery/evidence rows. Reports
  contain only target locations; existing capacity and finding limits remain.
  This release candidate is not yet published to npm.
- Source artifact contracts support bounded CSV `reference_exists` checks with
  exact string IDs and declared unique target keys. An offline citation example
  rejects dangling references without exposing values; the aggregate index is
  capped at 100,000 referenced cells, including repeats.
- Source string artifact fields support bounded exact `one_of` options for
  classification labels, with a physical CSV/JSON material-intake example.
  Unknown labels fail without value disclosure; classifications do not prove approval.
- Source `https_url` artifact fields validate bounded HTTPS addresses
  against exact declared DNS hosts, with an offline knowledge-source inventory.
  The checker never fetches sources, retains URL values in reports or proves truth.
- Candidate `artifacts` command validates actual local files with strict capacity,
  CSV/JSON contracts, digest binding and cross-file summaries. Reports omit values
  and local paths. Shared scans use bounded reads, metadata allowlists, streamed
  enumeration, no-follow file opens and snapshot-change checks.
- `report` now requires matching plan digests when both an ActionPlan and an
  ApplyReceipt are supplied. Mismatched evidence fails before rendering any
  Markdown, JSON, or SARIF output, with an error that does not expose local
  paths or input digests. Standalone reports and optional evidence remain supported.

## 0.1.2 - 2026-08-31

- Aligned publish contract: unified `package.json`/`docs`/`templates` to `0.1.2`, added OIDC provenance + SBOM (`npm sbom` cyclonedx + `actions/attest-build-provenance`) to `release.yml` and `skillsync.yml`, clarified `README` install channels (`npx 0.1.0` stable vs `0.1.2` from source), and cleaned stale `npm-*` worktrees.
- Added extensible profile registry: `src/profiles/registry.ts` discovers `profiles/contrib/*.yaml` → `~/.config/skillsync/profiles/` → `--profile-dir`, `profile validate`/`list` CLI, `compat`/`verify` now accept `--profile-dir`, and contrib examples `windsurf@1`/`opencode@1` with `docs/compatibility.md` registry documentation.

## 0.1.1 - 2026-08-08

- Corrected the valid Docker workspace bind-mount form and recorded controlled smoke evidence.
- Hardened immutable reference-image inputs and instruction-network isolation while retaining
  fail-closed local validation.
- Recorded current local release evidence: 436 passed tests across 69 files, one opt-in Docker
  integration skip locally, and type-check, lint, build, and package dry-run completion.

## 0.1.0 - 2026-08-04

- Added read-only `scan`, `compat`, `verify`, semantic `diff`, `lock`, adopt-plan, and fixture-only `test` CLI commands.
- Added deterministic Skill digests, frontmatter and structure findings.
- Added versioned Codex, Claude Code, and Cursor capability profiles.
- Added provenance evidence, lock generation/checking, semantic diff, policy evaluation, and SARIF output.
- Added CI/pre-commit template generation with explicit apply/force guards.
- Added explicit adopt lock-snapshot apply with confirmation, conflict protection, and backups.
- Added strict `behavior.yaml` fixture preflight with required/forbidden path checks and explicit `execution: not-run` reporting.
- Added strict `behavior.yaml v2` Replay execution with bounded Runner JSONL validation, disposable staging, virtual output invariants, redacted evidence, and fail-closed Docker-unavailable reporting.
- Added the opt-in Docker sandbox backend with local runtime/image checks, digest-pinned no-pull execution, non-root read-only containers, network denial, bounded output, timeout kill, and idempotent teardown.
- Added strict Runner image contract validation, forced `/usr/local/bin/skillsync-runner` entrypoint, and terminal/process exit-code consistency checks.
- Added an inert contract-compatible reference Runner image, opt-in Docker lifecycle smoke fixture/workflow, and `runner validate` for offline Config or local immutable-image checks.
- Added independent staged workspace tree hashing and Runner `fs.write` cross-checks, plus bounded detached provenance policy checks that never contact registries.
- Added offline Provider adapter conformance manifests and `runner adapter validate` with explicit short-lived credential declarations that never carry credential values.
- Added offline egress proxy decision checks and remote lifecycle state/cleanup contracts; neither enables network access or remote execution.
- Hardened adapter validation to require an external immutable image binding, rejected IPs in hostname allowlists/redirects, and bound remote cleanup proofs to run/resource/evidence digests.
- Added external adapter identity policies, expected remote resource/event anchors, terminal cancellation idempotency, and AST-based offline side-effect bypass fixtures.
- Added externally anchored remote retry attempts that require prior cleanup, exact duplicate handling, and expanded AST fixtures for import, DNS, server, worker, and process bypass forms.
- Added a pure runtime capability activation gate requiring independent review, controlled-environment verification, immutable artifacts, and ordered capability activation.
- Added an offline provider credential reference contract that rejects secret values and bounds requests by external reference, scope, TTL, and revocation.
- Added `verify --policy <path>` for explicit YAML/JSON policy loading and exit code `2` for invalid policy configuration.
- Added the product trust loop with stable Issue IDs and lifecycle state, `explain`, safe `fix --plan` and bounded `fix --apply`, `report`, and `baseline` commands; only a fresh re-verify can establish `verified`, and manual resolutions never invent or overwrite user content.
- Added no-execution, symlink-boundary, fixture, and dogfood regression tests.
