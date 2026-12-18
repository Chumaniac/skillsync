<img src="browser/skillsync.svg" width="56" height="56" alt="" />

# SkillSync

[English](README.en.md)

[![Build](https://github.com/Chumaniac/skillsync/actions/workflows/skillsync.yml/badge.svg?branch=main)](https://github.com/Chumaniac/skillsync/actions/workflows/skillsync.yml) [![License](https://img.shields.io/badge/license-MIT-555)](LICENSE)

使用 AI 技能前，检查文件来源、声明的权限和兼容性。检查过程在本机完成，不运行技能脚本。当前为早期试用版。

**[在线检查 SKILL.md](https://chumaniac.github.io/skillsync/)**　拖入说明文件，按 F8 跳到出错行，或用 Ctrl / ⌘ + G 输入行号。修改后可下载副本。

一次打开多份文档时，可点「备份全部草稿」。下次打开备份即可继续修改。备份包含原文和修改，请保存在可信设备上。

本地工作台对比两次检查后，选「导出对比统计」即可分享问题数量。导出的 JSON 只包含格式版本、检查类型和计数。

在本机工作台打开「检查记录」，点「与上次对比」查看同一目录、同一检查方式的变化。即使上一次报告在另一页也能找到。手动选反时，点「按时间顺序重新对比」即可纠正。只读取已存报告，不会重新运行技能。

## 下载

| 版本 | 用途 | 下载 |
| --- | --- | --- |
| 工作台 | 检查整个技能文件夹，查看来源、声明的权限和文件变化 | [Windows x64](https://github.com/Chumaniac/skillsync/releases/latest/download/SkillSync-workbench-windows-x64.zip) · [Mac（Apple 芯片）](https://github.com/Chumaniac/skillsync/releases/latest/download/SkillSync-macos-arm64.zip) · [Linux x64](https://github.com/Chumaniac/skillsync/releases/latest/download/SkillSync-workbench-linux-x64.tar.gz) |
| 轻量版 | 检查 SKILL.md 中名称和用途的格式 | [Windows x64](https://github.com/Chumaniac/skillsync/releases/latest/download/SkillSync-offline-windows-x64.zip) · [Linux x64](https://github.com/Chumaniac/skillsync/releases/latest/download/SkillSync-offline-linux-x64.tar.gz) |

Mac 工作台需 Apple 芯片和 macOS 13.5 或更高版本，采用本地签名，未经 Apple 公证。

工作台解压后，Windows 双击 `Start.cmd`，Linux 运行 `./start.sh`。使用时保留终端窗口，按 Ctrl+C 退出。 轻量版解压后运行 `SkillSync.exe` 或 `./SkillSync`。

Windows 下请在脚本的「属性 → 安全」中核对谁有权修改文件。格式检查无法判断脚本是否安全。

[![SkillSync 在左侧显示示例文档，右侧说明检查结果](docs/preview/online.png)](https://chumaniac.github.io/skillsync/)

一次可选 1–8 份 UTF-8 编码的 `.md` 文件，每份最多 24 KiB，合计最多 96 KiB。切换文件会保留草稿、选区和阅读位置。点「下一份未下载」可回到尚未下载的文档。按 Shift + F8 跳到下一份待处理的文档，多文件下载按列表编号区分同名副本。请在关闭页面前下载修改。按 Ctrl/⌘ + O 打开文件，Ctrl/⌘ + Enter 复查，Ctrl/⌘ + S 下载。

## 命令行快速开始

从源码运行需要 Node.js 20 或更高版本。下面的命令在自带的示例目录上做一次只读检查：

```sh
git clone https://github.com/Chumaniac/skillsync.git
cd skillsync
npm ci
npm run build
node dist/cli/index.js verify --path fixtures/product/trust-loop/review --target codex
```

检查自己的 Skill 时，把 `--path` 换成含有 `SKILL.md` 的目录。

## 可以做什么

- **检查目录**：查看结构、来源、兼容性和具体问题，按报告里的路径找到文件。
- **复核交付**：对照声明检查文件、列和跨文件关系，区分失败、警告和证据不足。
- **保存与比较**：比较前后两次检查，导出 JSON、HTML、JUnit 或 SARIF。
- **修复**：先看修复计划，确认后才会改动文件；改动前自动备份，可以恢复到一份独立副本。详见[修复与恢复](docs/repair-recovery.md)。
- **找出同名 Skill**：运行 `skillsync scan --installed`，列出 Codex、Claude Code 和 Cursor 的项目与用户目录里的同名 Skill，并标出内容是否一致。加上 `--fail-on-drift`，内容不一致时命令返回非零状态。

## 网页版和本机版

| | 能检查什么 |
| --- | --- |
| [网页版](https://chumaniac.github.io/skillsync/) | 粘贴进来的 `SKILL.md` 文档，语法错误会标出行和列 |
| 本机命令行与工作台 | 整个目录、权限和交付物 |

网页可预览简单命名修改，例如将 `Inventory_Check` 改为 `inventory-check`。点「采用建议并复查」后可以撤销。请同时核对所在文件夹的名称。[Agent Skills 规范](https://agentskills.io/specification)中的命名与长度建议不会阻止你下载原有文档。

网页版跟随系统的浅色或深色外观，也可以用右上角的按钮切换；Ctrl/⌘ + Enter 开始检查。

运行 `node dist/cli/index.js gui` 打开本机工作台，加 `--state-dir <目录>` 指定报告保存的位置。工作台默认未启用技能执行。

## 文档

- [使用指南](docs/user-guide.md)
- [修复与恢复](docs/repair-recovery.md)
- [隐私与备份](docs/privacy.md)
- [构建桌面应用](docs/build.md)
- [排错](docs/troubleshooting.md)
- [命令参考（英文）](README.en.md#commands)

## 参与

[贡献指南](CONTRIBUTING.md) · [报告安全问题](SECURITY.md) · 许可证：[MIT](LICENSE)
