# SkillSync macOS application

Build this repository with the installed Node 24 runtime, then build its native window from a clean source checkout:

```sh
npm run build
python3 desktop/build_app.py --output /a/new/output/directory
```

Open `SkillSync.app` directly. It starts its own loopback workbench on port 19002, uses system WebKit and retains the existing Host, Origin, nonce, operation-lock and explicit repair-confirmation checks. The command above without `--runtime` builds a source-bound development window. Ordinary users should download the portable program from this repository’s Releases: it embeds Node and does not require a source checkout, terminal, or separate browser tab for daily use. It does not execute Skills.

The application's private history is in `~/Library/Application Support/SkillSync/workspace`. Selecting a Skill directory does not change that history location. Existing externally configured workbench histories remain where they were; the application does not copy or overwrite them.

The three task sections share a quiet sidebar. File and directory selection, scriptless report frames and exports retain their existing workflows. Closing during an active operation asks before leaving; the app stops only the Node process it started, and the server retains its existing cancellation/backup/recovery behavior.

Native smoke checks use port 19012, a dedicated canonical cache directory and nonpersistent WebKit storage. They never use the normal history directory. The project tests use synthetic files and explicit cleanup. Build output is not a user-data backup. Local builds use ad-hoc signing and are not notarized redistribution releases.

完整可移动程序的构建步骤、运行时闭包和许可要求见[构建说明](../docs/build.md)。

The 0.4.1 workbench can check retained repair originals, restore to a new private copy and verify it without changing the selected directory. Source build identity must match the package version and exact Git tree before runtime assembly. The release pipeline includes the portable Apple Silicon app and reports ad-hoc signing explicitly.

## 早期独立桌面版

SkillSync 的桌面应用和命令行工具在本仓库一起维护。[当前下载](../README.md)包含各平台的版本和使用说明。

需要复现 2026 年 11 月 11 日的版本时，可查看[独立仓库最后一次提交的源码](https://github.com/Chumaniac/skillsync/tree/74afd81619b95ee807370e08362c788b48474b76)，或从对应发行页下载当时的 Mac 安装包、使用指南和校验文件。

- [初版](https://github.com/Chumaniac/skillsync/releases/tag/user-2026.11.11)
- [中文界面版](https://github.com/Chumaniac/skillsync/releases/tag/user-2026.11.11-zh)
