<img src="browser/skillsync.svg" width="56" height="56" alt="" />

# SkillSync

[English](README.en.md)

[![Build](https://github.com/Chumaniac/skillsync/actions/workflows/skillsync.yml/badge.svg?branch=main)](https://github.com/Chumaniac/skillsync/actions/workflows/skillsync.yml) [![License](https://img.shields.io/badge/license-MIT-555)](LICENSE)

从网上下载了 AI 技能，想先弄清它会做什么？SkillSync 可以在本机查看技能来源、所需权限和文件变化。检查时不会执行技能脚本。目前为早期试用版（Alpha）。

**[检查一份技能说明](https://chumaniac.github.io/skillsync/)** · [下载本机版 v0.4.1](https://github.com/Chumaniac/skillsync/releases/tag/v0.4.1)

- **只想改好说明文件**　把 `SKILL.md` 拖进网页。检查名称和用途说明，按 F8 跳到出错行，修改后点「检查文档」，通过后下载副本。原文件保留不变。
- **想知道技能能访问什么**　使用本机版检查整个技能文件夹，查看权限、来源和兼容性。网页只查格式，格式正确不代表技能安全。

[![SkillSync 在左侧显示示例文档，右侧说明检查结果](docs/preview/online.png)](https://chumaniac.github.io/skillsync/)

一次可选 1–8 份 UTF-8 编码的 `.md` 文件，每份最多 24 KiB，合计最多 96 KiB。切换文件前请下载修改后的副本。按 Ctrl/⌘ + O 打开文件，Ctrl/⌘ + Enter 复查，Ctrl/⌘ + S 下载。

## 快速开始

需要 Node.js 20 或更高版本，不需要 API Key 或环境变量。下面的命令在自带的示例目录上做一次只读检查：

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

网页版跟随系统的浅色或深色外观，也可以用右上角的按钮切换；Ctrl/⌘ + Enter 开始检查。

运行 `node dist/cli/index.js gui` 打开本机工作台，加 `--state-dir <目录>` 指定报告保存的位置。工作台默认未启用 Skill 的真实执行。桌面应用目前只有 Apple 芯片 Mac 版。

## 文档

- [使用指南](docs/user-guide.md)
- [修复与恢复](docs/repair-recovery.md)
- [隐私与备份](docs/privacy.md)
- [构建桌面应用](docs/build.md)
- [排错](docs/troubleshooting.md)
- [命令参考（英文）](README.en.md#commands)

## 参与

[贡献指南](CONTRIBUTING.md) · [报告安全问题](SECURITY.md) · 许可证：[MIT](LICENSE)
