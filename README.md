<img src="browser/skillsync.svg" width="56" height="56" alt="" />

# SkillSync

[English](README.en.md) · [全部项目](https://chumaniac.github.io/Chumaniac/)

[![Build](https://github.com/Chumaniac/skillsync/actions/workflows/skillsync.yml/badge.svg?branch=main)](https://github.com/Chumaniac/skillsync/actions/workflows/skillsync.yml) [![License](https://img.shields.io/badge/license-MIT-555)](LICENSE)

拿到一份 AI 技能，先查它需要哪些权限、能在哪些工具里使用，再决定是否安装。SkillSync 在本机检查文件，默认不运行技能脚本。

**[在线检查 SKILL.md](https://chumaniac.github.io/skillsync/)** · [下载桌面版](https://github.com/Chumaniac/skillsync/releases/tag/desktop-2026.12.31.1) · [命令行快速开始](#命令行快速开始)

## 从一份文件开始

- **只想修正文档**　把 `SKILL.md` 拖进网页，按 F8 跳到出错行。修改后按 Ctrl/⌘ + Enter 复查，在检查结果处按 Esc 回到原来的编辑位置。检查通过后可下载副本。网页只检查你提供的文字。
- **想检查整个技能**　用本机工作台打开目录，查看来源、声明的权限和兼容性。格式检查通过也需要人工审阅脚本。
- **想知道更新改了什么**　在「检查记录」中点「与上次对比」。分享结果时可选「选中统计文字」，只复制数量，避免带出本地路径。

一次可打开 1–8 份 UTF-8 编码的 Markdown 文件，每份最多 24 KiB，合计最多 96 KiB。按 Shift + F8 切到下一份待处理文档，Ctrl/⌘ + G 跳到指定行。切换文件会保留选区和阅读位置。粘贴内容超限时，原文和上次检查结果都会保留。

切换过多份草稿后，点「复查全部文档」就能更新每份文件的状态，当前选区和修改都会保留。导出检查清单前也会自动复查整批文档。清单含文件名和检查状态，不含正文。

刷新页面前，可点「暂存进度」。它只保留本标签页的一份快照，包含所有原文、修改和当前文件位置。点「恢复暂存」接着编辑，后续修改需要再点「更新暂存」。在共用电脑上记得清除暂存。

单份文档有修改时，点「备份草稿」即可保存未通过检查的内容。同时编辑多份同名文件时，按列表编号区分，离开前点「备份全部草稿」，下次用「打开文件或备份」恢复。备份包含原文和未完成的修改，请妥善保存。

## 下载

桌面版 [2026.12.31.1](https://github.com/Chumaniac/skillsync/releases/tag/desktop-2026.12.31.1) · [SHA256SUMS](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.31.1/SHA256SUMS)

| 版本 | 用途 | 下载 |
| --- | --- | --- |
| 工作台 | 检查整个技能文件夹，查看来源、声明的权限和文件变化 | [Windows x64](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.31.1/SkillSync-workbench-windows-x64.zip) · [Mac（Apple 芯片）](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.31.1/SkillSync-macos-arm64.zip) · [Linux x64](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.31.1/SkillSync-workbench-linux-x64.tar.gz) |
| 轻量版 | 复查多份 SKILL.md 草稿的名称和用途，导出检查清单 | [Windows x64](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.31.1/SkillSync-offline-windows-x64.zip) · [Mac（同一压缩包）](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.31.1/SkillSync-macos-arm64.zip) · [Linux x64](https://github.com/Chumaniac/skillsync/releases/download/desktop-2026.12.31.1/SkillSync-offline-linux-x64.tar.gz) |

Mac 压缩包包含「SkillSync」工作台和「SkillSync 轻量版」两个应用。工作台需 Apple 芯片和 macOS 13.5 或更高版本，采用本地签名，未经 Apple 公证。

工作台解压后，Windows 双击 `Start.cmd`，Linux 运行 `./start.sh`。使用时保留终端窗口，按 Ctrl+C 退出。Windows 和 Linux 轻量版解压后运行 `SkillSync.exe` 或 `./SkillSync`。

Windows 下请在脚本的「属性 → 安全」中核对谁有权修改文件。格式检查无法判断脚本是否安全。

[![SkillSync 在左侧显示示例文档，右侧说明检查结果](docs/preview/online.png)](https://chumaniac.github.io/skillsync/)

网页和本机检查使用相同的名称与用途规则。格式建议不会自动改写文件。文件夹名称、权限和引用路径需要在本机检查。对比两份记录时可点「只看新增」，导出的统计仍包括全部类别。

## 命令行快速开始

需要 Node.js 20 或更高版本。[GitHub 发行版 v0.4.1](https://github.com/Chumaniac/skillsync/releases/tag/v0.4.1) 包含 `artifacts` 命令，npm 上的 0.1.0 还没有这个命令。

在 macOS 或 Linux 上，选一个没有 `skillsync-tools` 子目录的位置运行以下命令。它只校验并安装命令行包，下载或校验失败就会停止。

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

在当前目录运行 `./skillsync-tools/node_modules/.bin/skillsync verify --path ./my-skill --target codex`，将 `./my-skill` 换成含有 `SKILL.md` 的目录。

### 从源码试用

下面的命令在自带的示例目录上做一次只读检查。

```sh
git clone https://github.com/Chumaniac/skillsync.git
cd skillsync
npm ci
npm run build
node dist/cli/index.js verify --path fixtures/product/trust-loop/review --target codex
```

## 可以做什么

- **检查目录**：查看结构、来源、兼容性和具体问题，按报告里的路径找到文件。
- **复核交付**：对照声明检查文件、列和跨文件关系，区分失败、警告和证据不足。
- **保存与比较**：比较前后两次检查，导出 JSON、HTML、JUnit 或 SARIF。
- **修复**：先看修复计划，确认后才会改动文件；改动前自动备份，可以恢复到一份独立副本。详见[修复与恢复](docs/repair-recovery.md)。
- **找出同名 Skill**：运行 `skillsync scan --installed`，列出 Codex、Claude Code 和 Cursor 的项目与用户目录里的同名 Skill，并标出内容是否一致。加上 `--fail-on-drift`，内容不一致时命令返回非零状态。

## 给开发者

[命令行](src/cli/)和[本机工作台](src/workbench/)使用 Node.js 与 TypeScript。[目录检查规则](src/scanners/)与[浏览器编辑器](browser/)分开维护。要增加一种工具的兼容性检查，请从[目标配置](src/profiles/)和[测试样例](fixtures/)入手。

构建后运行 `node dist/cli/index.js gui` 打开工作台，加 `--state-dir <目录>` 可指定报告目录。工作台默认未启用技能执行。开发时建议使用 Node.js 24，提交前运行 `npm run check`。

## 文档

- [使用指南](docs/user-guide.md)
- [修复与恢复](docs/repair-recovery.md)
- [隐私与备份](docs/privacy.md)
- [构建桌面应用](docs/build.md)
- [排错](docs/troubleshooting.md)
- [命令参考（英文）](README.en.md#commands)

## 参与

[贡献指南](CONTRIBUTING.md) · [社区准则](CODE_OF_CONDUCT.md) · [安全说明](SECURITY.md) · [私下报告安全问题](https://github.com/Chumaniac/skillsync/security/advisories/new) · [MIT 许可](LICENSE)
