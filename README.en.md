<img src="browser/skillsync.svg" width="56" height="56" alt="" />

# SkillSync

[中文](README.md) · [All projects](https://chumaniac.github.io/Chumaniac/)

[![Build](https://github.com/Chumaniac/skillsync/actions/workflows/skillsync.yml/badge.svg?branch=main)](https://github.com/Chumaniac/skillsync/actions/workflows/skillsync.yml) [![License](https://img.shields.io/badge/license-MIT-555)](LICENSE)

Review an AI skill before you install it. Check the folder for declared permissions, compatibility and changes since the last review.

**CLI · Alpha · GitHub release v0.4.1 · Node.js 20+**

The default check works offline. It does not execute Skill scripts and does not read credentials.

**[Check a SKILL.md file](https://chumaniac.github.io/skillsync/)** · [Download the desktop tools](https://github.com/Chumaniac/skillsync/releases/tag/desktop-2026.12.29.1) · [CLI release v0.4.1](https://github.com/Chumaniac/skillsync/releases/tag/v0.4.1)

The browser editor checks the text you provide. Back up a batch to keep the originals and your edits together. For a full directory review, use the workbench or CLI. Share the counts alone when paths and filenames should stay private.

Recheck the entire batch without switching documents. Checklist export checks the latest draft of each file, including files with identical names. The checklist includes filenames and status, but omits document text.

Developers can start with the [TypeScript scanners](src/scanners/), [target profiles](src/profiles/) and [fixtures](fixtures/). Use Node.js 24 for development and run `npm run check` before submitting changes.

## Downloads

Desktop [2026.12.29.1](https://github.com/Chumaniac/skillsync/releases/tag/desktop-2026.12.29.1) · [SHA256SUMS](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.29.1/SHA256SUMS)

| Edition | Windows x64 | Mac (Apple silicon) | Linux x64 |
| --- | --- | --- | --- |
| Workbench for local folders | [ZIP](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.29.1/SkillSync-workbench-windows-x64.zip) | [App](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.29.1/SkillSync-macos-arm64.zip) | [tar.gz](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.29.1/SkillSync-workbench-linux-x64.tar.gz) |
| Offline SKILL.md checker | [ZIP](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.29.1/SkillSync-offline-windows-x64.zip) | [Same ZIP](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.29.1/SkillSync-macos-arm64.zip) | [tar.gz](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.29.1/SkillSync-offline-linux-x64.tar.gz) |

The Mac ZIP includes the workbench and a separate offline editor for reviewing multiple drafts before exporting the checklist. The Mac workbench requires Apple silicon and macOS 13.5 or later. It is locally signed and has not been notarized by Apple.

Extract the workbench and run `Start.cmd` on Windows or `./start.sh` on Linux. Keep the terminal open. To review Windows write access, open the script’s Properties → Security tab.

[![SkillSync showing a sample document and the results of its format check](docs/preview/online.png)](https://chumaniac.github.io/skillsync/)

The browser checker accepts pasted text or up to eight Markdown files. Press Shift + F8 to jump to the next file that needs attention. Switching files keeps your drafts. Save a snapshot to resume after refreshing this tab. It contains the originals, edits and selected file. Update it manually or clear it on shared computers. Batch downloads use the list number to distinguish files with the same name. Use the workbench or CLI to inspect local folders and declared permissions. The page follows the system light or dark appearance, with a switch in the header; Ctrl/⌘ + Enter runs the check.

[![A terminal cloning SkillSync, building it and verifying the sample Skill](https://raw.githubusercontent.com/Chumaniac/skillsync/main/docs/assets/verify-demo.svg)](https://github.com/Chumaniac/skillsync/blob/main/docs/assets/verify-demo.svg)

## Install

**From GitHub releases (no npm account required):**

The CLI package on [GitHub Releases](https://github.com/Chumaniac/skillsync/releases/tag/v0.4.1) includes a CLI tarball, checksums, an SBOM and a source manifest. Installation needs Node.js 20+.

On macOS or Linux, start in a folder with no existing `skillsync-tools` subdirectory. The commands check just the CLI archive against the release list and stop if the download or verification fails.

```bash
(
  set -eu
  mkdir skillsync-tools
  cd skillsync-tools
  release_base="https://github.com/Chumaniac/skillsync/releases/download/v0.4.1"
  package="chumanic-skillsync-0.4.1.tgz"
  curl -fsSL "$release_base/$package" -o "$package"
  curl -fsSL "$release_base/checksums.txt" -o release-checksums.txt
  awk -v file="$package" 'NF == 2 && $2 == file {print $1 "  " file}' release-checksums.txt > checksums.txt
  shasum -a 256 -c checksums.txt
  npm install --prefix . --ignore-scripts "./$package"
  ./node_modules/.bin/skillsync --version
)
```

Run `./skillsync-tools/node_modules/.bin/skillsync verify --path ./my-skill --target codex` from the same folder. Replace `./my-skill` with a directory containing `SKILL.md`.

**From source:**

```bash
git clone https://github.com/Chumaniac/skillsync.git
cd skillsync
npm ci
npm run build
node dist/cli/index.js verify --path fixtures/product/trust-loop/review --target codex
```

The last command verifies the included sample Skill. Replace the path with a directory containing your own `SKILL.md`.

**From npm:**

The public npm registry remains at 0.1.0, an earlier version without the `artifacts` command. Generated npm-based CI templates pin this version.

```bash
npx --yes @chumanic/skillsync@0.1.0 verify --path . --target codex
```

## Commands

Inspect local Skill folders and declared artifact deliveries. For example, check whether the files a skill produced match the list it promised.

- `verify` reviews one local Skill for provenance, target compatibility and changes.
- `scan` inventories local Skills. `scan --installed` lists same-named Skills across Codex, Claude Code and Cursor directories and shows whether their contents match.
- `compat` checks declared features against agent profiles. See [compatibility profiles](docs/compatibility.md).
- `diff` shows the meaningful changes between two Skill versions.
- `fix --plan` proposes changes and `fix --apply` makes them after you confirm, with a backup. Run `verify` again afterwards. See [repair and recovery](docs/repair-recovery.md).
- `report` compares the evidence from before and after. Add `--fail-on-unverified` to return exit 1 in CI when the conclusion is unverified.
- `artifacts` checks delivered CSV and JSON files against a declared contract: file hashes, counts, integer sums per key, references between files and expected coverage. `--format html` writes a report a reviewer can open in a browser. See [artifact checks](docs/artifact-delivery.md) and [declared checks](docs/declared-checks.md).
- `gui` opens the local workbench.

`pass`, `warn`, `fail` and `unknown` are findings to review, not an approval.

Examples with sample data: [citation metadata](fixtures/product/citation-metadata/README.md), [multi-organization reconciliation](fixtures/product/tenant-reconciliation/README.md), [keyed reconciliation](fixtures/product/keyed-reconciliation/README.md), [source inventory](fixtures/product/source-index/README.md), [delivery coverage](fixtures/product/delivery-coverage/README.md), [reference integrity](fixtures/product/reference-integrity/README.md) and [material intake](fixtures/product/review-intake/README.md).

Available when built from source and not yet in a release: JUnit output (`--format junit`), [multi-delivery acceptance plans](docs/batch-acceptance.md), `capabilities --json` and `ci init --source github-source`.

## Local workbench

```bash
skillsync gui --state-dir /absolute/private/report-directory
```

Open `http://127.0.0.1:14986` and select a Skill directory, or a contract and its artifact directory. For a single Skill, review the plan, confirm the changes, then run **Recheck**. **History** shows saved results after a restart and compares a recheck with an earlier verification. Reports stay in the state directory; when it reaches 64 MiB, choose a new one. See [history and limits](docs/workbench-history.md).

A desktop application is available for Apple Silicon Macs; see [desktop/README.md](desktop/README.md).

## Input limits

| Input | Limit |
| --- | --- |
| One scan | 10,000 files, 1,000 Skills, 64 targets, 20,000 directory entries, depth 64 |
| File size | 16 MiB per file, 64 MiB in total |
| Report, lock, baseline, fix plan, Runner and fixture files | 8 MiB each |
| Policy and external profile files | 1 MiB each |

A scan that exceeds a limit, or meets an unreadable or changing input, stops with exit 2.

## Reference

- [Security and privacy](docs/security-boundary.md)
- [CI](docs/ci.md)
- [Offline domain adaptation](docs/domain-adaptation.md)
- [Runner](docs/runner-contract.md)
- [Contributing](CONTRIBUTING.md) · [Report a security issue](SECURITY.md) · License: [MIT](LICENSE)
