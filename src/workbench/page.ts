/** Static local UI. All evidence is inserted as text or in a scriptless report frame. */
export function workbenchPage(nonce: string): string {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="client" content="${nonce}"><title>SkillSync 核验台</title><link rel="stylesheet" href="/style.css"><!--
Lucide static 1.93.0 | https://lucide.dev
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

—-

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

-->
</head><body><a class="skip-link" href="#workspace">跳到当前操作</a><div class="workspace-shell"><aside class="app-sidebar" id="task-navigation"><a class="app-brand" href="#workspace"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#243e58"/><g fill="none" stroke="#f5f9ff" stroke-width="3" stroke-linejoin="round"><path d="m6 16 10-6 9 5-10 6zM6 23l9 5 6-3"/><path stroke="#aacde7" d="m20 22 5 5 9-12"/></g></svg><strong>SkillSync</strong></a><nav class="task-nav" aria-label="核验任务"><button id="nav-single" type="button" aria-controls="task-single" aria-pressed="true"><svg aria-hidden="true" focusable="false" class="lucide lucide-folder-search" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1" /><path d="m21 21-1.9-1.9" /><circle cx="17" cy="17" r="3" /></svg>检查目录</button><button id="nav-batch" type="button" aria-controls="task-batch" aria-pressed="false"><svg aria-hidden="true" focusable="false" class="lucide lucide-layers" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /></svg>批量验收</button><button id="nav-history" type="button" aria-controls="task-history" aria-pressed="false"><svg aria-hidden="true" focusable="false" class="lucide lucide-history" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></svg>历史记录</button></nav><div class="sidebar-bottom"><svg aria-hidden="true" focusable="false" class="lucide lucide-shield-check" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></svg>本机检查，不运行 Skill</div></aside><div class="workspace-main"><header class="workspace-bar"><span class="workspace-path"><button type="button" id="toggle-navigation" aria-expanded="true" aria-controls="task-navigation">收起导航</button><strong id="active-view">检查目录</strong></span><div id="task-jump" hidden><button id="jump-input" type="button">返回输入</button><button type="button" id="jump-report">查看结果 ↓</button></div></header><main id="workspace" tabindex="-1"><header class="page-heading"><svg class="tray" viewBox="0 0 216 172" aria-hidden="true"><defs>
<linearGradient id="back" x2="0" y2="1"><stop stop-color="#86a8d0"/><stop offset="1" stop-color="#3d659e"/></linearGradient>
<linearGradient id="face" x1=".25" y1="0" x2=".61" y2="1"><stop stop-color="#bad2eb"/><stop offset=".52" stop-color="#94b7df"/><stop offset="1" stop-color="#739bc9"/></linearGradient>
<linearGradient id="sheet" x2=".1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e3ebf6"/></linearGradient>
<pattern id="texture" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0h1" stroke="#203b64" stroke-opacity=".17"/></pattern></defs>
<g transform="rotate(-6 110 86)"><path id="folder" d="M16 35Q16 24 28 24H75Q81 24 85 29L97 42H184Q197 42 197 54V143Q197 153 185 153H28Q16 153 16 142Z" fill="url(#back)" stroke="#6084ad"/>
<g transform="rotate(-7 120 91)"><rect x="47" y="18" width="121" height="112" rx="7" fill="#e9eef6" stroke="#7792b2"/></g>
<g transform="rotate(10 106 86)"><rect x="59" y="14" width="121" height="126" rx="6" fill="url(#sheet)" stroke="#acbbcd"/><path d="M75 34h40M75 46h87M75 55h74M75 64h60" stroke="#c1cee0" stroke-width="3" stroke-linecap="round"/><path d="M75 34h34" stroke="#617697" stroke-width="4" stroke-linecap="round"/></g>
<path id="front" d="M16 80Q15 69 26 69H187Q200 69 200 81L197 143Q196 154 185 154H28Q17 154 16 142Z" fill="url(#face)" stroke="#6e94c1"/><use href="#front" fill="url(#texture)" opacity=".2"/><path d="M18 78Q18 71 27 71H189Q198 71 198 81" stroke="#d5e5f6" stroke-width="2" fill="none"/><g stroke="#587ea6" stroke-width="3" stroke-linejoin="round" fill="none"><path d="m95 105 13-6 13 6-13 6zM95 112l13 6 13-6M95 119l13 6 13-6"/></g></g></svg><h1 id="task-caption">检查技能文件夹</h1><details class="workbench-guide"><summary>第一次使用，怎么选？</summary><ol><li><strong>第一次核对技能包</strong><p>准备包含 SKILL.md 的目录。进入检查目录，可先填入内置示例，点“核验目录”后读清阻断、警告与尚未确认项。</p><button id="guide-single" type="button">从一份目录开始</button></li><li><strong>接收多份交付</strong><p>准备交付目录与验收清单。先预检计划，再按声明逐批核验；得到复核包，不会替你提交或修改交付文件。</p><button id="guide-batch" type="button">查看批次核验准备</button></li><li><strong>回看并处理结果</strong><p>历史是只读依据。若要修正 Skill，先生成计划、审阅并明确确认；应用后重新核验，不沿用旧的通过结论。</p><button id="guide-history" type="button">查阅已存核验依据</button></li></ol></details></header>
<section id="task-batch" hidden aria-labelledby="batch-title"><h2 id="batch-title" tabindex="-1">验收多个交付</h2><p>按计划只读核验多个交付；修正失败批次后保留已通过的证据。打开复核包只检查完整性，不重新核验原始数据或认证作者。</p><label for="batch-plan">验收计划文件</label><div class="row"><input id="batch-plan" autocomplete="off" placeholder="/project/acceptance-plan.json"><button id="choose-batch-plan" type="button">选择计划…</button></div><button id="batch-preview" type="button">预检验收计划</button><p id="batch-info" role="status"></p><label for="batch-output">新复核包文件</label><input id="batch-output" autocomplete="off"><label for="batch-previous">上次复核包（可选）</label><input id="batch-previous" autocomplete="off"><label><input id="batch-retry" type="checkbox">只重验失败或不完整批次，已通过输入必须保持不变</label><div class="row actions"><button class="primary" id="batch-run" type="button" disabled>执行并生成复核包</button></div><div id="batch-recovery" class="mode-help" hidden><h3>先核对此次输出</h3><p id="batch-recovery-state" role="status"></p><button id="batch-recover" type="button">检查此次输出包</button></div><hr><h3>查阅已保存的复核包</h3><p>此操作只读取已有证据，不重新核验原始文件。</p><label for="batch-package">复核包路径</label><div class="row"><input id="batch-package" autocomplete="off"><button id="choose-batch-package" type="button">选择复核包…</button></div><label for="batch-digest">预期 SHA-256（可选，来自独立可信来源，不会自动填入包自身摘要）</label><input id="batch-digest" autocomplete="off" maxlength="64"><label for="batch-contract">原契约路径（旧复核包必填，新包可选）</label><div class="row"><input id="batch-contract" autocomplete="off"><button id="choose-batch-contract" type="button">选择原契约…</button></div><button id="batch-open" type="button">打开并复核完整性</button><p id="batch-receipt" role="status"></p></section>
<section id="task-history" hidden aria-labelledby="history-title"><h2 id="history-title" tabindex="-1">检查记录</h2><p class="archive-note">点「与上次对比」，查看同一目录、同一检查方式下的问题变化。只读取已保存的报告。</p><div class="history-workspace"><div class="history-browser"><div class="history-filters"><label for="history-query">目录名包含</label><input id="history-query" maxlength="128" autocomplete="off" placeholder="只查目录名"><label for="history-kind">任务类型</label><select id="history-kind"><option value="">全部任务</option><option value="verify">核验</option><option value="plan">修复计划</option><option value="apply-intent">应用请求</option><option value="apply">应用回执</option></select><label for="history-exit">已记录的退出码</label><select id="history-exit"><option value="">全部结果</option><option value="0">0 · 正常完成</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select><label class="pair-filter"><input type="checkbox" id="history-paired">只看有上次检查的记录</label><div class="row actions"><button id="history-filter" type="button">筛选记录</button><button id="history-clear" type="button">清除筛选</button></div></div><p id="history-info" role="status"></p><div id="history-list"></div><div class="row actions"><button id="history-prev" type="button" disabled>上一页</button><select id="history-page" aria-label="跳到第几页" disabled></select><button id="history-next" type="button" disabled>下一页</button><button id="history-refresh" type="button">刷新</button></div><p>选择历史记录作为基线，再核验当前文件。历史记录只读，打开不会重新执行核验或授予修复权限。</p></div><div class="history-comparison" role="region" aria-labelledby="history-compare-title"><h3 id="history-compare-title">对比两次检查</h3><p>在记录旁选择较早、较晚的核验，或输入两份记录编号。不会重新运行核验，也不改变当前修复计划。</p><label for="history-compare-before">较早记录编号</label><input id="history-compare-before" maxlength="36" autocomplete="off" spellcheck="false"><label for="history-compare-after">较晚记录编号</label><input id="history-compare-after" maxlength="36" autocomplete="off" spellcheck="false"><div class="row actions"><button id="history-compare" type="button">比较已存记录</button><button id="history-reorder" type="button" hidden>按时间顺序重新对比</button><button id="history-compare-cancel" type="button" hidden>取消历史对照</button></div><p id="history-compare-info" role="status"></p><div id="history-compare-result" hidden></div><p>仅对照保存的证据；较晚记录未出现某项，不代表当前目录已经修复。报告未完整记录工具与策略条件，不能据此授予执行或修复权限。</p></div></div></section>
<section id="task-single" aria-labelledby="selection"><div class="task-panel-heading"><h2 id="selection" tabindex="-1">要检查什么？</h2><span class="read-only-pill"><svg aria-hidden="true" focusable="false" class="lucide lucide-lock-keyhole" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><circle cx="12" cy="16" r="1" /><rect x="3" y="10" width="18" height="12" rx="2" /><path d="M7 10V7a5 5 0 0 1 10 0v3" /></svg>只读检查</span></div><fieldset class="selection-options"><legend>选择要完成的任务</legend><label><input id="mode-skill" name="verification-kind" type="radio" value="skill" checked><span><strong>检查一个技能</strong><small>查看文件、兼容性和权限声明</small></span></label><label><input id="mode-artifacts" name="verification-kind" type="radio" value="artifacts"><span><strong>验收交付文件</strong><small>按交付清单核对文件，保存结果</small></span></label></fieldset>
<label for="root" id="root-label">要检查的目录</label><div class="row location"><svg aria-hidden="true" focusable="false" class="lucide lucide-folder" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /></svg><input id="root" name="root" aria-describedby="mode-help root-error" placeholder="粘贴包含 SKILL.md 的目录路径" autocomplete="off"><button id="choose" type="button"><svg aria-hidden="true" focusable="false" class="lucide lucide-folder-open" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" /></svg>选择目录…</button></div><div id="recent-paths" hidden><span>最近检查 · 点击填回目录</span><div id="path-list"></div><button id="forget-paths" type="button" title="仅移除此窗口的快捷入口，保留核验历史">清空列表</button></div><p id="root-error" class="field-error" role="alert"></p><input id="kind" type="hidden" value="skill"><p id="mode-help" class="mode-help"></p><div id="contract-fields" hidden><label for="contract">验收清单路径（YAML / JSON）</label><div class="row"><input id="contract" name="contract" aria-describedby="contract-error" autocomplete="off"><button id="choose-contract" type="button">选择清单…</button></div><p id="contract-error" class="field-error" role="alert"></p><label><input id="delivery" type="checkbox">按 SkillTape 交付清单核验（delivery.json）</label></div><div class="row actions"><button id="load-example" type="button"><svg aria-hidden="true" focusable="false" class="lucide lucide-file-box" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M14.692 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.804" /><path d="M2.264 13.752 7 16.5l4.737-2.748" /><path d="M2.995 13.014A2 2 0 0 0 2 14.744v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 12 18.26v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" /><path d="M7 16.5V22" /></svg>填入示例目录</button><button class="primary" id="verify" type="button"><svg aria-hidden="true" focusable="false" class="lucide lucide-scan-line" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M7 12h10" /></svg>核验目录</button></div></section>
<div class="check-side"><section class="operation-reconnect" aria-labelledby="operation-title"><h2 id="operation-title"><svg aria-hidden="true" focusable="false" class="lucide lucide-activity" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" /></svg>后台任务</h2><p id="operation-state" role="status" aria-live="polite">正在核对后台状态…</p><button id="operation-check" type="button"><svg aria-hidden="true" focusable="false" class="lucide lucide-refresh-cw" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></svg>刷新状态</button></section><div class="operation-status"><p id="status" role="status" aria-live="polite">尚未核验</p><button id="correct-path" type="button" hidden>修改目录</button><button id="cancel" type="button" disabled>取消当前核验</button></div>
</div>
<div class="check-tools"><h2><svg aria-hidden="true" focusable="false" class="lucide lucide-wrench" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" ><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" /></svg>更多工具</h2><details class="workbench-guide"><summary>同时检查两个目录</summary><p>填写两个完整目录路径，分别查看 Codex 核验摘要。</p><div class="row"><label>目录一 <input data-inspect-input="inspect-first" maxlength="4096" required></label><p id="inspect-first" role="status"></p></div><div class="row"><label>目录二 <input data-inspect-input="inspect-second" maxlength="4096" required></label><p id="inspect-second" role="status"></p></div><button id="inspect-submit" type="button">核验两个目录</button></details><section aria-labelledby="installed-title"><details id="installed-skills"><summary id="installed-title">检查同名 Skill 安装冲突</summary><p>盘点所选项目以及当前账户的安装位置。附属文件一致时可预览并替换目标的 SKILL.md，原文件会备份。</p><label>项目目录 <input id="installed-project" placeholder="输入完整项目路径" autocomplete="off"></label><button id="installed-scan" type="button">扫描安装位置</button><p id="installed-status" role="status"></p><div id="installed-groups"></div><div id="installed-resolve" hidden><label>保留来源<select id="installed-source"></select></label><label>更新目标<select id="installed-target"></select></label><button id="installed-preview" type="button">预览文件差异</button></div><ul id="installed-attachments" hidden></ul><button id="installed-backup" type="button" hidden>检查并恢复本次备份</button><div id="installed-plan" hidden><details open><summary>目标原文</summary><pre id="installed-before"></pre></details><details open><summary>拟写入内容</summary><pre id="installed-after"></pre></details><label><input type="checkbox" id="installed-confirm">确认替换目标 SKILL.md 并保留备份</label><button id="installed-apply" type="button" disabled>应用并复扫</button></div></details></section><section id="repair-recovery" aria-labelledby="repair-recovery-title"><details id="repair-details"><summary id="repair-recovery-title">检查备份与恢复副本</summary><p>检查已保留的修复原件，在新副本中恢复并重新核验。当前目录不被覆盖；副本可能重新出现修复前的问题。</p><button type="button" id="repair-list">读取当前目录的修复备份</button><label for="repair-choice">保留的备份</label><select id="repair-choice"><option value="">先读取备份</option></select><label for="repair-legacy-plan">旧版备份的原计划（仅未绑定目录的备份需要）</label><select id="repair-legacy-plan"><option value="">请选择原计划</option></select><div class="row"><button type="button" id="repair-check" disabled>检查备份完整性</button><button type="button" id="repair-restore" disabled>确认恢复到新副本</button></div><p id="repair-scope" role="status" aria-live="polite"></p><p id="repair-copy-path" class="summary-context"></p><label for="repair-existing">已保存的恢复操作</label><select id="repair-existing"><option value="">读取备份后选择已有恢复材料</option></select><button type="button" id="repair-return">查询上次恢复操作</button><button type="button" id="repair-verify" disabled>只读核验这个副本</button><button type="button" id="repair-download" disabled>下载副本核验 JSON</button><iframe id="repair-report" title="恢复副本的只读核验报告" sandbox hidden></iframe></details></section></div>
<section id="result" hidden aria-labelledby="result-title"><h2 id="result-title" tabindex="-1">检查结果</h2><div id="task-summary" class="result-summary" aria-labelledby="summary-title"><p id="summary-context" class="summary-context"></p><h3 id="summary-title"></h3><p id="summary-scope"></p><p id="summary-next" role="status"></p><ul id="summary-counts"></ul><div class="row actions"><button id="plan" type="button" hidden>生成处理计划</button><button id="result-recheck" type="button">重新核验当前文件</button><button id="result-details" type="button">查看报告明细</button></div></div><p id="comparison" role="status"></p><button id="export-summary" type="button" disabled>导出摘要</button><button id="export-json" type="button" disabled>导出核验 JSON</button><details id="structured-details"><summary>查看结构化证据</summary><pre id="structured-report">打开一份已保存的核验记录后查看。</pre></details><iframe id="report" title="核验报告" sandbox=""></iframe></section>
<section id="fix" hidden aria-labelledby="fix-title"><h2 id="fix-title" tabindex="-1">审阅修复计划</h2><pre id="changes"></pre><label><input id="confirm" type="checkbox">我已审阅，应用以上安全修复并保留备份</label><div class="row actions"><button id="apply" type="button" disabled>应用并备份</button><button id="reverify" type="button">重新核验</button></div><p id="receipt"></p></section><footer><p>只检查本机文件，不运行 Skill。</p><details><summary>报告保存位置</summary><p>报告、计划和回执保存在本机私有目录；历史功能启用前的文件仍保留。</p></details></footer></main></div></div><script src="/app.js"></script><script type="module" src="/parallel-inspector.js"></script></body></html>`;
}

export const workbenchStyle = `
:root{font:14px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;color-scheme:light;--bg:#f6f7f8;--ink:#22252a;--muted:#646970;--line:#e2e4e7;--paper:#fff;--panel:#f2f4f6;--accent:#385977;--accent-deep:#27435a;--accent-soft:#ebf1f6;--warn:#9a3927;--shadow:0 2px 4px #10182805,0 8px 22px #10182804}
@media(prefers-color-scheme:dark){:root{color-scheme:dark;--bg:#151617;--ink:#eaeef2;--muted:#a5aab2;--line:#373a40;--paper:#1e2023;--panel:#292c30;--accent:#acc8e1;--accent-deep:#d4e9fe;--accent-soft:#283646;--warn:#ffac97;--shadow:none}}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);overflow-wrap:anywhere}
[hidden],p:empty{display:none!important}
input,select,button{font:inherit;color:inherit;background:var(--paper);border:1px solid var(--line);border-radius:7px;min-height:38px;padding:7px 12px;max-width:100%}
input:not([type=checkbox],[type=radio]),select{width:100%}
input:is([type=checkbox],[type=radio]){accent-color:var(--accent);min-height:0;margin:0 6px 0 0}
button,a,summary,.selection-options label{cursor:pointer}
button,.app-brand,.sidebar-bottom,.read-only-pill,.task-panel-heading,h2{display:inline-flex;align-items:center;justify-content:center;gap:8px}
button{font-weight:500;transition:background .14s;color:var(--ink)}
button:hover:not(:disabled),.selection-options label:hover{background:var(--panel)}
button:disabled{opacity:.52;cursor:default}
button.primary{background:var(--ink);border-color:transparent;color:var(--paper);padding-inline:24px}
button.primary:hover:not(:disabled){background:var(--accent-deep)}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
a{color:var(--accent-deep)}
.skip-link{position:absolute;top:-100px}.skip-link:focus{top:4px;background:var(--paper);padding:10px;z-index:2}
.app-sidebar,.task-nav,.workspace-path,.page-heading,.row,.operation-status{display:flex;align-items:center;gap:10px}
.app-sidebar{padding:12px max(24px,calc((100% - 1136px)/2));background:var(--paper);border-bottom:1px solid var(--line);gap:40px}
.app-brand{font-size:18px;letter-spacing:-.04em;color:var(--ink);text-decoration:none}
.task-nav button,.workspace-path button,.operation-status button,#load-example{background:transparent;border-color:transparent;font-size:13px;color:var(--muted)}
.task-nav button[aria-pressed=true]{background:var(--panel);color:var(--ink)}
.sidebar-bottom,.read-only-pill{margin-left:auto;font-size:12px;color:var(--muted)}
.workspace-main{position:relative;max-width:1184px;padding:48px 24px;margin:auto}
.workspace-bar{position:absolute;right:24px;top:50px;font-size:13px;color:var(--muted)}
.workspace-path strong{font-weight:500}
main{display:grid;grid-template-columns:minmax(0,1.82fr) minmax(284px,1fr);gap:20px;align-items:start}
main>*{grid-column:1/-1}
.page-heading{flex-wrap:wrap;gap:24px;padding-right:180px;margin-bottom:8px}
h1,h2,h3,p,fieldset,ol{margin:0}
h1{font-size:27px;letter-spacing:-.04em}
h2{font-size:16px;margin-bottom:16px;justify-content:flex-start}
p,small,footer,summary{color:var(--muted);font-size:13px}
summary{padding:10px 0}summary:hover{color:var(--ink)}
.page-heading details[open]{flex-basis:100%}
.page-heading li+li{margin-top:16px}
main>section,.check-tools,.check-side{padding:24px;background:var(--paper);border-radius:14px;border:1px solid var(--line);box-shadow:var(--shadow)}
#task-single{grid-column:1;grid-row:2/4;align-self:stretch;padding:32px}
.task-panel-heading{display:flex;justify-content:space-between;margin-bottom:24px}
.task-panel-heading h2{margin:0;font-size:18px}
.selection-options{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;background:var(--panel);border:0;border-radius:11px;margin-bottom:28px}
.selection-options legend{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
.selection-options label{display:flex;align-items:center;gap:6px;padding:14px;border-radius:8px}
.selection-options small{display:block;margin-top:3px;font-size:12px}
.selection-options label:has(:checked){background:var(--paper);box-shadow:0 1px 4px var(--line)}
#root-label{font-weight:550}
.row{margin:12px 0;flex-wrap:wrap}
.row input:not([type=checkbox]){flex:1 1 170px}
.location{border:1px solid var(--line);border-radius:9px;padding:8px 8px 8px 16px;gap:4px;color:var(--muted)}
.location:focus-within{border-color:var(--accent)}
.location input{border:none;outline:none;color:var(--ink)}
.location button{background:var(--panel);color:var(--ink)}
#task-single .actions{margin:28px 0 0;justify-content:space-between}
.check-side,.check-tools{grid-column:2}
main:has(#task-single[hidden]) :is(.check-side,.check-tools){grid-column:1/-1}
.operation-reconnect{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}
.operation-reconnect h2{margin:0}.operation-reconnect p{grid-row:2;grid-column:1/-1}
.operation-reconnect button,.operation-status button{font-size:12px;min-height:32px;padding:4px 8px}
.operation-status{justify-content:space-between;margin-top:12px}
.check-tools h2{margin-bottom:4px}
.check-tools summary{color:var(--ink);padding:10px 0}
.check-tools summary::marker{color:var(--muted)}
.check-tools details[open]{padding-block:4px 12px}
.check-tools:has(>details[open],>section>details[open]){grid-column:1/-1;grid-row:auto}
.check-tools :is(p,button,select),#task-batch :is(p,button),#result button,#fix p{margin:6px 0}
pre{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--panel);border-radius:8px;padding:16px;max-height:45vh;overflow:auto}
iframe{width:100%;height:62vh;border:1px solid var(--line);margin-top:14px;background:white}
.field-error,#task-summary[data-attention=true] h3{color:var(--warn)}
#summary-counts,.history-comparison-counts{display:flex;flex-wrap:wrap;gap:12px;list-style:none;padding:0}
#summary-counts li,.history-comparison-counts div{display:grid;flex:1 1 100px;background:var(--panel);padding:16px;border-radius:10px}
#summary-counts strong,#summary-title{font-size:22px}
#task-history .pair-filter{display:inline-flex;gap:8px;align-items:center;min-height:44px;cursor:pointer}
#history-paired{width:18px;min-height:18px;accent-color:currentColor}
.history-filters{display:flex;flex-wrap:wrap;gap:12px;border:0}
footer{padding-inline:4px}
#task-history .history-filters{border:0;border-radius:10px;gap:12px;padding:14px}
#task-history .history-comparison{background:var(--panel);border:0;border-radius:12px}
#task-history #history-list>p{display:flex;align-items:center;gap:4px 8px;flex-wrap:wrap;margin:0;background:transparent;padding:14px 12px;border:0;border-radius:8px}
#task-history #history-list>p:is(:focus-within,:hover){background:var(--panel)}
#task-history #history-list>p>span{color:inherit;font-weight:550;flex:1 1 100%;font-size:15px;display:flex;gap:8px;justify-content:space-between;align-items:baseline;flex-wrap:wrap;overflow-wrap:anywhere}
#task-history #history-page{width:auto;min-height:42px;flex:0 1 auto;font-variant-numeric:tabular-nums}
#history-list time{font-size:12px;font-weight:400;font-variant-numeric:tabular-nums;color:var(--muted)}
#task-history #history-list button{padding:8px 10px;border:0;background:transparent;color:var(--accent-deep);font-size:13px;border-radius:7px;min-height:38px}
#task-history #history-list button:is(:hover,:focus-visible,.previous-check){background:var(--accent-soft)}
#task-history #history-list .previous-check{margin-left:auto;font-weight:600}
#history-compare-title:focus{outline-offset:4px}
@media(max-width:720px){#task-history #history-list button{min-height:44px}#task-history #history-list>p{padding-inline:0}}

@media(max-width:940px){
 .sidebar-bottom{display:none}.app-sidebar{gap:20px}.workspace-main{padding-top:24px}.workspace-bar{top:26px}
 main{display:flex;flex-direction:column;align-items:stretch;gap:16px}
 .check-tools{order:2}footer{order:3}.check-side{padding-block:16px}
}
@media(max-width:680px){
 .workspace-main{padding:24px 16px}.app-sidebar{display:grid;padding:16px;gap:12px}.app-brand{justify-self:start}
 .task-nav{gap:4px;justify-content:space-between}.task-nav button{flex:1;padding:6px 3px;gap:4px;font-size:12px;min-height:44px}
 .workspace-bar{position:static;transform:none}
 html[data-navigation=collapsed] .workspace-bar{position:static;transform:none;margin-bottom:12px}
 .page-heading{padding:0;gap:12px;justify-content:space-between}h1{font-size:22px}
 #task-single,main>section,.check-tools,.check-side{padding:16px}
 .selection-options{grid-template-columns:1fr;margin-bottom:16px}
 .selection-options label{padding:10px}.location{padding:8px}.location button{width:100%}
 .row button{flex:auto;min-height:44px}input,select{font-size:16px}
}
@media(max-width:380px){.task-nav svg,.workspace-path strong{display:none}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}

:where(button, [role=button], .button, .action) {
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 160ms, border-color 160ms, color 160ms, opacity 200ms, scale 200ms;
}
:is(button, [role=button], .button, .action):not(:disabled, [aria-disabled=true]):active { scale: .98; }
:is(button, [role=button], .button, .action):is(:disabled, [aria-disabled=true]) { opacity: .4; cursor: not-allowed; }
:is(button, [role=button], .button, a, input, textarea, select, summary):focus-visible {
  outline: 3px solid color-mix(in srgb, currentColor 40%, transparent);
  outline-offset: 3px;
}
:is(button, .button, .action) > svg { pointer-events: none; flex-shrink: 0; }
button.primary,#choose,#choose-contract {
  display: inline-flex; justify-content: center; align-items: center; gap: 8px;
  padding: 8px 16px; min-height: 44px; font-size: 14px; font-weight: 600;
  border-radius: 12px; box-shadow: 0 1px 2px rgb(0 0 0 / .05);
}
:is(button.primary) { background: #111; border-color: #111; color: white; }
:is(button.primary):not(:disabled):hover { background: #27272a; color: white; }
:is(button.primary):not(:disabled):active { background: black; }
@media (prefers-color-scheme:dark) {
  html:not([data-theme=light]) :is(button.primary) { color: #18181b; background: #fafafa; border-color: #fafafa; }
  html:not([data-theme=light]) :is(button.primary):not(:disabled):hover { background: #e4e4e7; }
}
:is(#choose,#choose-contract) { border: 1px solid color-mix(in srgb,currentColor 18%,transparent); background: transparent; color: inherit; }
:is(#choose,#choose-contract):not(:disabled):hover { background: rgb(128 128 128 / .1); }
:where(#load-example,.task-nav button) { padding: 4px 10px; border-radius: 8px; }
:is(#load-example,.task-nav button):not(:disabled):hover { background-color: rgb(128 128 128 / .12); }
@media (prefers-reduced-motion:no-preference) {
  @keyframes enter-content { from { opacity: .45; translate: 0 4px; } }
  :is(#result,#fix,details[open] > p):not([hidden]) { animation: enter-content 180ms ease-out; }
}
@media (prefers-reduced-motion:reduce) {
  :is(button, [role=button], .button, .action) { transition: none; }
  :is(button, [role=button], .button, .action):not(:disabled, [aria-disabled=true]):active { scale: 1; }
}

body { background:var(--paper) }
.workspace-main { max-width:1130px;width:100%;padding:32px clamp(24px,4vw,72px) 56px }
.workspace-bar { position:static; margin-bottom:30px }
.workspace-path button {border:1px solid var(--line);min-height:34px;border-radius:9px}
.workspace-main main {grid-template-columns:minmax(0,1fr);gap:20px}
.page-heading { gap:20px; padding:0; margin:0; }
.page-heading .tray{width:144px;flex:none}
.page-heading h1 {font-size:clamp(25px,3.1vw,42px);line-height:1.3;letter-spacing:-.04em}
.page-heading details:not([open]){margin-left:auto}
main>section,#task-single,.check-side,.check-tools { grid-column:1;grid-row:auto;background:transparent;box-shadow:none;border:0;padding:0;border-radius:0 }
#task-single .selection-options {gap:10px;background:transparent;padding:0}
#task-single .selection-options label {border:1px solid var(--line);border-radius:12px;padding:16px}
#task-single .selection-options label:has(:checked) {background:var(--accent-soft);border-color:var(--accent);box-shadow:none}
.location {border-radius:12px}
#task-single .actions { margin-top:18px }
.check-side,.check-tools {border-top:1px solid var(--line);padding-top:18px}
.check-side .operation-reconnect { display:flex;align-items:center;flex-wrap:wrap;gap:12px }
#operation-state {flex:1 1 280px;margin:0}
.operation-status {margin-top:8px}
.check-tools details>summary {padding:12px 0}
#result:not([hidden]) {grid-row:2;background:var(--bg);padding:24px;border-radius:14px;scroll-margin-top:24px}
#fix:not([hidden]) {grid-row:3}
#result-title,#history-title,#batch-title {font-size:21px}
.history-comparison-counts dd,#summary-counts li{font-variant-numeric:tabular-nums}
.history-comparison-counts dd {margin:0;font-size:23px;font-weight:650;color:var(--accent)}
.history-filters{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0}
.history-added {font-size:13px;background:var(--paper);color:var(--ink);border:1px solid var(--line);padding:7px 12px;border-radius:9px;min-height:40px}
.history-added[aria-pressed=true]{color:var(--accent-deep);background:var(--accent-soft);border-color:var(--accent)}
.history-find {flex:1 1 180px;min-width:0;margin:0}
.history-items {list-style:none;padding:0;max-height:20rem;overflow:auto;overscroll-behavior:contain}
.history-items li:not([hidden]) {display:flex;justify-content:space-between;align-items:center;gap:8px;padding:11px 8px;border-bottom:1px solid var(--line);flex-wrap:wrap}
.history-items code {overflow-wrap:anywhere;white-space:normal}
.history-items span {color:var(--muted);font-variant-numeric:tabular-nums}
#history-list button,#task-batch button,.check-tools button{border-radius:10px;min-height:40px}
@media(min-width:900px) {
 .workspace-shell{display:grid;grid-template-columns:clamp(226px,21vw,308px) minmax(0,1fr);min-height:100vh}
 .app-sidebar{flex-direction:column;align-items:stretch;position:sticky;top:0;height:100vh;gap:34px;padding:36px 20px 24px;background:var(--panel);border:0}
 .app-brand{justify-content:start;padding-inline:12px;font-size:22px}
 .task-nav{display:grid;gap:6px}
 .task-nav button{justify-content:start;min-height:46px;font-size:15px;gap:12px}
 .task-nav button[aria-pressed=true]{background:var(--paper);box-shadow:0 1px 3px #142e4710}
 .sidebar-bottom{margin:auto 0 0;justify-content:start;padding-inline:12px}
 .workspace-main{margin:0 auto}
 .workspace-shell:has(.app-sidebar[hidden]){display:block}
}
@media(max-width:899px),(pointer:coarse) {
 .app-sidebar button,.workspace-main button,#task-batch button,#task-history #history-list button {min-height:44px}
}
@media(max-width:899px) {
 .workspace-main{padding:20px}
 .app-sidebar{padding:12px 18px;gap:10px;flex-wrap:wrap}
 .workspace-bar {margin-bottom:10px}
 .page-heading{gap:12px}
 .page-heading .tray{width:84px}
 .page-heading h1{font-size:24px}
 .task-nav button{padding:6px}
 .task-nav{max-width:100%;gap:3px}
 .page-heading details{font-size:13px}
 #task-single .selection-options label{padding:11px}
 #result:not([hidden]){padding:14px}
}
@media(max-width:520px){.page-heading{justify-content:flex-start}.page-heading .tray{width:68px}.page-heading h1{font-size:22px}.page-heading details{flex-basis:100%}.app-sidebar .task-nav{width:100%;justify-content:space-between}.task-nav button{font-size:13px}}


/* Press feedback stays local to the control. No permanent animation layers. */
@media (hover:hover) {
 body :is(.primary,#load-example,#plan,#apply):not(:disabled,[aria-disabled=true]):hover {
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .12), 0 2px 4px rgb(0 0 0 / .12);
 }
}
body :is(.primary,#load-example,#plan,#apply):not(:disabled,[aria-disabled=true]):active {
 box-shadow: inset 0 1px 3px rgb(0 0 0 / .2);
}
body :is(button,[role=button],a):focus-visible {outline-offset:3px}
body :is(button,[role=button])[aria-busy=true] {cursor:progress}
@media (prefers-reduced-motion:no-preference) {
 body :is(button, [role=button], .primary,#load-example,#plan,#apply) {
  transition: background-color 160ms, color 160ms, border-color 160ms, box-shadow 180ms, opacity 160ms, scale 200ms cubic-bezier(.2,.85,.32,1.2);
 }
 body :is(button, [role=button], .primary,#load-example,#plan,#apply):not(:disabled,[aria-disabled=true]):active {
  scale:.98; transition-duration:75ms;
 }
 @keyframes reveal-surface {from{opacity:.5;translate:0 5px}}
 body :is(#result,#fix,#batch-recovery,details[open]):not([hidden]) {animation:reveal-surface 200ms cubic-bezier(.18,.78,.25,1)}
}
@media (prefers-reduced-motion:reduce) {
 body :is(button, [role=button], .primary,#load-example,#plan,#apply) {transition:none}
 body :is(button, [role=button], .primary,#load-example,#plan,#apply):not(:disabled,[aria-disabled=true]):active {scale:1}
}

.operation-status{flex-wrap:wrap}
#status:not(:empty){overflow-wrap:anywhere}
#correct-path {min-height:44px;border-radius:12px}
button[aria-busy=true]:disabled {cursor:progress;opacity:.75}
button[aria-busy=true]::before {content:'';display:inline-block;box-sizing:border-box;width:14px;height:14px;flex:none;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;vertical-align:middle;margin-inline-end:6px}
button[aria-busy=true] > svg {display:none}
@media(prefers-reduced-motion:no-preference){
 @keyframes work-progress {to{transform:rotate(360deg)}}
 button[aria-busy=true]::before {animation:work-progress .75s linear infinite}
}
#recent-paths:not([hidden]),#path-list,#task-jump:not([hidden]){display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#recent-paths{margin-top:12px;color:var(--muted);font-size:12px}
#path-list{flex:1;min-width:0}
#recent-paths button,#task-jump button{min-height:32px;font-size:13px;border:0;background:var(--accent-soft);color:var(--accent);padding:5px 10px;border-radius:8px}
#recent-paths #path-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));width:100%;gap:8px}
#recent-paths #path-list button{display:grid;gap:4px;text-align:left;overflow-wrap:anywhere;white-space:normal;justify-items:start;padding:10px 12px;min-height:56px;border:1px solid transparent}
#recent-paths #path-list button:focus-visible,#recent-paths #path-list button:hover{border-color:var(--accent);text-decoration:none}
#recent-paths #path-list button::after{content:attr(data-summary);font-size:12px;font-weight:400;color:var(--muted)}
#recent-paths #forget-paths{background:transparent;color:var(--muted)}
#path-list button{min-width:0;width:100%;justify-content:start}
#recent-paths #path-list button[data-attention=true]{border-inline-start:3px solid var(--warn)}
@media(max-width:720px){#recent-paths #path-list{flex-basis:100%;order:2}#recent-paths #forget-paths{margin-left:auto}}
#recent-paths button:hover,#task-jump button:hover{background:var(--panel);text-decoration:underline}
#workspace :is(h2,[tabindex="-1"]){scroll-margin-block:90px 32px}
@media(min-width:761px){
 .workspace-main{padding-top:0;min-width:0}
 .workspace-main .workspace-bar{position:sticky;top:0;z-index:4;display:flex;align-items:center;flex-wrap:wrap;gap:10px;justify-content:space-between;padding-block:14px;margin-bottom:20px;background:var(--paper);border-bottom:1px solid var(--line)}
 .page-heading .tray{width:90px}
 .page-heading h1{font-size:clamp(24px,2.4vw,34px)}
 .workspace-main main{gap:16px}
 #task-single .selection-options{margin-bottom:20px}
 .location:focus-within{box-shadow:0 0 0 3px var(--accent-soft);border-color:var(--accent)}
 #task-single .actions{margin-top:12px}
 .check-side .operation-reconnect{padding:16px;background:var(--panel);border-radius:12px}
}
`;

export const workbenchScript = `"use strict";
const $ = id => document.getElementById(id);
const nonce = document.querySelector('meta[name="client"]').content;
let busy = false, planId = null, selected = null, baselineId = null, historyId = null, historyOffset = 0, historyTotal = 0, historyLoading = false, historyRefreshQueued = false, renderedHistory = null, batchReady=false, summaryCanPlan=false, recoveryPath=null;
let localBusy=false,localApplying=false,checkingOperation=true,observedOperation=null,ownedOperationId=null,ownedOperationKind=null,operationTimer=null,operationController=null,operationReads=0,operationDisposed=false;
const trackedActions=new Set(["installed/scan","installed/preview","installed/apply","installed/backup",'repair/list','repair/check','repair/restore','repair/verify','select','choose','verify','plan','apply','batch/preview','batch/run','batch/open','history/open','history/export']);
let installedPlan=null,installedBackup=null;
const operationLabels={installed_scan:"扫描安装位置",installed_preview:"准备安装差异",installed_apply:"应用副本修复",installed_backup:"检查本次备份",repair_status:'查询恢复材料',repair_list:'读取修复备份',repair_check:'检查备份',repair_restore:'恢复新副本',repair_verify:'核验恢复副本',select:'选择目录',choose:'选择文件',verify:'核验',plan:'准备处理计划',apply:'应用已确认修复',batch_preview:'预检多批次计划',batch_run:'逐批核验',batch_open:'只读复核包',history_open:'读取历史',history_export:'导出历史摘要'};
const operationUUID=value=>typeof value==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(value);
// Switching tasks hides existing controls; it never replaces form nodes or submits them.
let historyFilters={query:''};
let historyCompareController=null,historyCompareSerial=0,historyCompareLoading=false;
let repairToken=null,repairCopyId=null,repairReport=null,repairPendingId=null,repairCopySnapshot=null;
let activeTask='single', resultOwner='single', resultAvailable=false, fixAvailable=false;
function syncWorkspace(){
 for(const task of ['single','batch','history']){ $('task-'+task).hidden=task!==activeTask; $('nav-'+task).setAttribute('aria-pressed',String(task===activeTask)); }
 $('result').hidden=!resultAvailable||resultOwner!==activeTask;
 $('task-jump').hidden=$('result').hidden;
 $('fix').hidden=!fixAvailable||activeTask!=='single';$('repair-recovery').hidden=activeTask!=='single';
}
const taskKeys=['single','batch','history'];
$('toggle-navigation').onclick=()=>{
 const sidebar=$('task-navigation');sidebar.hidden=!sidebar.hidden;
 document.documentElement.dataset.navigation=sidebar.hidden?'collapsed':'open';
 $('toggle-navigation').setAttribute('aria-expanded',String(!sidebar.hidden));
 $('toggle-navigation').textContent=sidebar.hidden?'展开导航':'收起导航';
};
$('jump-input').onclick=()=>setTask(activeTask,false,true);
$('jump-report').onclick=()=>$('result-title').focus();
function taskFromAddress(){
 const key=location.hash.slice(1);
 return taskKeys.includes(key)?key:'single';
}
function setTask(task, updateAddress=true, moveFocus=true){
 if(activeTask==='history'&&task!=='history')clearHistoryComparison();
 if(updateAddress&&task!==activeTask)history.pushState(null,'','#'+task);
 activeTask=task;
 $('task-caption').textContent={single:"检查技能文件夹",batch:"批量检查交付文件",history:"查看检查记录"}[task];
 syncWorkspace();
 $('active-view').textContent=$('nav-'+task).textContent;
 if(!$('result').hidden&&reportHtml)mountReport();
 if(moveFocus)$(task==='single'?'selection':task==='batch'?'batch-title':'history-title').focus();
}
window.addEventListener('hashchange',()=>{if(!location.hash||taskKeys.includes(location.hash.slice(1)))setTask(taskFromAddress(),false);});
function revealResult(owner){resultOwner=owner;resultAvailable=true;syncWorkspace();if(activeTask===owner)$('result-title').focus();}
function hideResult(){resultAvailable=false;syncWorkspace();}
function setFix(visible){fixAvailable=visible;syncWorkspace();}
for(const task of ['single','batch','history'])$('nav-'+task).onclick=()=>setTask(task);
function operationButton(action){
 const key=action==='select'?'verify':action.replace('/','-');
 return ['verify','batch-run','batch-preview','batch-open','installed-scan','installed-preview','installed-apply','installed-backup','repair-check','repair-restore','repair-verify','apply','plan'].includes(key)?$(key):null;
}
async function api(action, body = {}, signal) {
 const id=trackedActions.has(action)?crypto.randomUUID():null;
 const progress=id ? operationButton(action) : null;
 if(id){ownedOperationId=id;ownedOperationKind=action;progress?.setAttribute('aria-busy','true');renderLocks();}
 try{
  let response;try{response=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json','X-SkillSync-Client':nonce},body:JSON.stringify(id?{...body,operationId:id}:body),signal});}
  catch{throw new Error('无法连接本机服务，请确认核验台已启动后重试。');}
  let data;try{data=await response.json();}catch{throw new Error('服务响应不完整，请重新打开核验台后重试。');}
  if(response.status===403)throw new Error('核验台会话已失效，请重新打开页面后重试。');
  if(!response.ok)throw new Error(data.error||'请求未完成，请重试。');
  if(id&&(operationDisposed||ownedOperationId!==id))throw new Error('页面状态已改变，旧操作回应仅保留在历史，不恢复处理权限。');
  if(id&&data.operationId!==id)throw new Error('操作回应编号未能核对，请先查看后台状态和历史，原文件未重试。');
  return data;
 }finally{progress?.setAttribute('aria-busy','false');if(id&&ownedOperationId===id){ownedOperationId=null;ownedOperationKind=null;renderLocks();}}
}

// Keep one bounded report string and one fresh opaque browsing context.
let reportHtml='';
function mountReport(){
 const frame=document.createElement('iframe');frame.id='report';frame.title='核验报告';frame.setAttribute('sandbox','');
 frame.srcdoc=reportHtml;$('report').replaceWith(frame);
}
function showReport(html){reportHtml=html.replaceAll('href="#','href="about:srcdoc#');if(!$('result').hidden)mountReport();}
function clearReport(){ $('structured-report').textContent='打开一份已保存的核验记录后查看。';$('structured-details').open=false;summaryCanPlan=false;if(!reportHtml)return;reportHtml='';$('report').srcdoc='';}
function status(text){ $('status').textContent = text; $('correct-path').hidden=true; }
$('correct-path').onclick=()=>{if(busy)return;setTask('single',true,false);$('root').focus();$('root').select();};
function renderLocks(){const value=localBusy||checkingOperation||Boolean(observedOperation)||Boolean(ownedOperationId),applying=localApplying; busy=value;document.querySelectorAll('#recent-paths button').forEach(button=>button.disabled=value);syncRepairLocks();installedLocks(); ['guide-single','guide-batch','guide-history','verify','plan','result-recheck','result-details','mode-skill','mode-artifacts','reverify','choose','choose-contract','root','contract','kind','delivery','history-refresh','batch-plan','batch-preview','batch-recover','batch-output','batch-previous','batch-retry','batch-package','batch-digest','batch-open','choose-batch-plan','choose-batch-package'].forEach(id => $(id).disabled=value); $('batch-run').disabled=value||!batchReady; document.querySelectorAll('.history-open').forEach(button=>button.disabled=value||historyLoading); ['history-query','history-kind','history-exit','history-paired','history-filter','history-clear','history-refresh'].forEach(id=>$(id).disabled=value||historyLoading); $('history-page').disabled=value||historyLoading||historyTotal<=12; $('history-list').setAttribute('aria-busy',String(historyLoading)); $('history-prev').disabled=value||historyLoading||historyOffset===0; $('history-next').disabled=value||historyLoading||historyOffset+12>=historyTotal; $('export-summary').disabled=value||!historyId;$('export-json').disabled=value||!historyId;$('load-example').disabled=value; $('cancel').disabled=checkingOperation||!(observedOperation?.cancellable||ownedOperationId&&['verify','plan','batch/run','repair/restore','repair/verify'].includes(ownedOperationKind)&&!applying); $('confirm').disabled=value||!planId; $('apply').disabled=value || !$('confirm').checked || !planId; $('plan').disabled=value||!selected||!summaryCanPlan; syncHistoryCompareControls(); document.querySelectorAll('.history-compare-pick').forEach(button=>button.disabled=value||historyLoading); }
function syncRepairLocks(){for(const id of ['repair-list','repair-choice','repair-legacy-plan','repair-return','repair-existing'])$(id).disabled=busy;$('repair-check').disabled=busy||!$('repair-choice').value;$('repair-restore').disabled=busy||!repairToken;$('repair-verify').disabled=busy||!repairCopyId;$('repair-download').disabled=busy||!repairReport;}
function lock(value,applying=false){localBusy=value;localApplying=value&&applying;renderLocks();syncRepairLocks();}
function clearInstalledPlan(){
 installedPlan=null;$('installed-plan').hidden=true;$('installed-confirm').checked=false;
 $('installed-before').textContent='';$('installed-after').textContent='';
 $('installed-attachments').replaceChildren();$('installed-attachments').hidden=true;
}
function renderInstalled(data){
 const root=$('installed-groups'),source=$('installed-source'),target=$('installed-target');
 root.replaceChildren();source.replaceChildren();target.replaceChildren();clearInstalledPlan();
 let differs=0;
 for(const group of data.groups){
  const box=document.createElement('details'),title=document.createElement('summary'),list=document.createElement('ul');
  title.textContent=group.name+(group.differs?' · 内容冲突':' · 内容一致');box.append(title,list);
  for(const copy of group.copies){
   const item=document.createElement('li'),label=copy.profile+' · '+(copy.scope==='project'?'项目':'用户');
   item.textContent=label+' · '+copy.path+' · '+copy.digest;list.append(item);
   if(group.differs){
    for(const control of [source,target]){const option=document.createElement('option');option.value=copy.id;option.textContent=group.name+' · '+label;control.append(option);}
   }
  }
  if(group.differs)differs++;
  root.append(box);
 }
 $('installed-resolve').hidden=!differs;
 $('installed-status').textContent=differs?differs+' 组同名副本内容不同。':'未发现同名副本内容冲突。';
}
function installedLocks(){
 const value=localBusy||checkingOperation||Boolean(observedOperation)||Boolean(ownedOperationId);
 for(const id of ['installed-project','installed-scan','installed-source','installed-target','installed-preview','installed-confirm','installed-backup'])$(id).disabled=value;
 $('installed-apply').disabled=value||!installedPlan||!$('installed-confirm').checked;
}
async function installedAction(method,body,accept){
 if(busy)return;
 lock(true,method==='apply');
 try{accept(await api('installed/'+method,body));}
 catch(error){$('installed-status').textContent=error.message;}
 finally{lock(false);installedLocks();}
}
for(const id of ['installed-source','installed-target'])$(id).onchange=()=>{clearInstalledPlan();installedLocks();};
$('installed-project').oninput=()=>renderInstalled({groups:[]});
$('installed-confirm').onchange=installedLocks;
$('installed-scan').onclick=()=>{
 clearInstalledPlan();
 return installedAction('scan',{path:$('installed-project').value},renderInstalled);
};
$('installed-preview').onclick=()=>{
 clearInstalledPlan();
 return installedAction('preview',{source:$('installed-source').value,target:$('installed-target').value},data=>{
  if(!data.canApply){
   const list=$('installed-attachments'),labels={link:'链接需人工核对',target_only:'仅目标有',source_only:'仅来源有',changed:'正文或权限不同'};
   list.hidden=false;list.replaceChildren();
   for(const row of data.differences){const li=document.createElement('li');li.textContent=row.path+' · '+labels[row.kind];list.append(li);}
   $('installed-status').textContent='附属文件有 '+data.totalDifferences+' 项需要人工核对，本次没有可应用的计划。';
   return;
  }
  installedPlan=data.id;$('installed-before').textContent=data.before;$('installed-after').textContent=data.after;
  $('installed-plan').hidden=false;$('installed-status').textContent='拟替换 '+data.target+' 的 SKILL.md，来源 '+data.source+'。';
 });
};
$('installed-apply').onclick=()=>{
 const id=installedPlan,confirm=$('installed-confirm').checked;
 if(!id||!confirm)return;
 clearInstalledPlan();
 return installedAction('apply',{id,confirm},data=>{
  renderInstalled(data);
  installedBackup=data.recoveryId||null;$('installed-backup').hidden=!installedBackup;
  $('installed-status').textContent=data.rechecked?'已应用并备份，复扫确认所选两个副本一致。':'已应用并备份，复扫未能确认一致，请重新扫描。';
 });
};

function clearPlan(){$('fix-title').textContent='审阅修复计划';planId=null;$('confirm').checked=false;setFix(false);$('changes').textContent='';$('apply').disabled=true;}
$('installed-backup').onclick=()=>{
 if(!installedBackup)return;
 return installedAction('backup',{id:installedBackup},data=>{
  selected=true;$('root').value=data.path;
  clearRepair();repairToken=data.token;
  $('repair-choice').replaceChildren(new Option('本次应用保存的备份',data.backupId));
  $('repair-scope').textContent='完整性已核对：'+data.files+' 文件 / '+data.bytes+' 字节。'+data.message;
  $('repair-details').open=true;
  $('repair-recovery-title').scrollIntoView({block:'start'});
  $('repair-restore').disabled=false;
 });
};
function invalidate(){$('correct-path').hidden=true;clearRepair(); $('structured-report').textContent='尚未核验';$('export-json').disabled=true; $('plan').disabled=true;$('plan').hidden=true;fieldError('root','');fieldError('contract','');selected=null; planId=null; baselineId=null; historyId=null; $('comparison').textContent=''; $('export-summary').disabled=true; hideResult(); setFix(false); $('confirm').checked=false; clearReport(); status('目录或模式已更改，请重新核验'); }
['root','contract'].forEach(id=>$(id).addEventListener('input',()=>{invalidate();syncMode();}));
['kind','delivery'].forEach(id=>$(id).addEventListener('change',()=>{invalidate();syncMode();}));
// Keep only successfully checked skill paths, in this window's memory.
const checkedPaths=[];
function renderPaths(){
 $('recent-paths').hidden=!checkedPaths.length||$('kind').value!=='skill';
 $('path-list').replaceChildren(...checkedPaths.map(({path,summary})=>{
  const button=document.createElement('button');
  button.type='button';button.title=path;button.disabled=busy;
  button.textContent=path.split(String.fromCharCode(92)).join('/').split('/').filter(Boolean).slice(-2).join('/')||path;
  const last=summary?.title||'已核验';
  button.setAttribute('data-summary',last);
  button.setAttribute('data-attention',String(Boolean(summary?.attention)));
  button.setAttribute('aria-label','填入已检查的目录 '+path+'，上次结果 '+last);
  button.title=path+' · 上次结果 '+last+'，点击仅填入路径';
  button.onclick=()=>{
   if(busy||$('kind').value!=='skill')return;
   if($('root').value!==path){
    $('root').value=path;invalidate();syncMode();
    status('目录已填入。请重新核验，查看最新结果。');
   }
   $('root').focus();$('root').select();
  };
  return button;
 }));
}
$('forget-paths').onclick=()=>{checkedPaths.length=0;renderPaths();$('root').focus();};
function rememberPath(path,summary){
 const i=checkedPaths.findIndex(item=>item.path===path);
 if(i!==-1)checkedPaths.splice(i,1);
 checkedPaths.unshift({path,summary:{title:summary?.title,attention:needsAttention(summary?.counts||[])}});
 if(checkedPaths.length>4)checkedPaths.pop();
 renderPaths();
}
function syncMode(){renderPaths();const artifacts=$('kind').value==='artifacts';$('mode-skill').checked=!artifacts;$('mode-artifacts').checked=artifacts;$('contract-fields').hidden=!artifacts;$('root-label').textContent=artifacts?'交付目录':'要检查的目录';$('root').placeholder=artifacts?'/project/artifacts…':'/project/my-skill…';$('mode-help').textContent=artifacts?'需要交付目录和验收清单（YAML / JSON）。如使用 SkillTape 交付，请勾选 delivery.json 模式。':'首次使用建议选择直接包含 SKILL.md 的目录。这里只检查文件，不运行 Skill。';}
for(const [id,kind] of [['mode-skill','skill'],['mode-artifacts','artifacts']])$(id).onchange=()=>{if($(id).checked){$('kind').value=kind;invalidate();syncMode();}};
function fieldError(id,message){$(id+'-error').textContent=message;$(id).setAttribute('aria-invalid',String(Boolean(message)));if(message)$(id).focus();}
function validateInputs(){fieldError('root','');fieldError('contract','');if(!$('root').value.trim()){fieldError('root',$('kind').value==='artifacts'?'请选择或填写交付目录。':'请选择或填写 Skill 目录。');return false;}if($('kind').value==='artifacts'&&!$('contract').value.trim()){fieldError('contract','交付验收需要一份 YAML 或 JSON 清单，请选择清单文件。');return false;}return true;}
function needsAttention(counts){
 return counts.some(c=>['阻断问题','建议核对','尚未确认','问题定位','未完成对账'].includes(c.label)&&c.count>0);
}
function showTaskSummary(value){
 const artifacts=$('kind').value==='artifacts';
 const scope=(artifacts?'交付目录':'技能目录')+' · '+$('root').value;
 $('summary-context').textContent=scope+(artifacts?'\\n验收清单 · '+$('contract').value:'');
 $('summary-scope').textContent=value?.readOnly?'这是当时的报告。要了解现在的文件，请重新核验。'
   :artifacts?'只核对清单中列出的文件和数据。':'本次只检查文件，未运行技能。使用前请核对来源和所需权限。';
 const counts=value?.counts||[];
 const attention=needsAttention(counts);
 $('task-summary').setAttribute('data-attention',String(attention));
 $('task-summary').hidden=false;
 summaryCanPlan=Boolean(value?.canPlan)&&!value?.readOnly;
 $('summary-title').textContent=value?.title||'核验结果';
 $('summary-next').textContent=value?.description||'查看完整报告后，再决定下一步。';
 const list=$('summary-counts');
 list.replaceChildren();
 for(const item of counts){
   const li=document.createElement('li'),label=document.createElement('span'),count=document.createElement('strong');
   label.textContent=item.label;count.textContent=String(item.count);li.append(label,count);list.append(li);
 }
 $('plan').hidden=!summaryCanPlan;$('plan').disabled=busy||!selected||!summaryCanPlan;
}
for(const [id,task,heading] of [['guide-single','single','root'],['guide-batch','batch','batch-plan'],['guide-history','history','history-query']])$(id).onclick=()=>{if(busy)return;setTask(task);$(heading).focus();$(heading).scrollIntoView?.({block:'center',behavior:'auto'});};
$('result-details').onclick=()=>{$('report').scrollIntoView?.({block:'start',behavior:'auto'});$('report').focus();};
$('result-recheck').onclick=()=>{if(busy)return;setTask('single');return verify(false);};
syncMode();
for(const [button,field] of [['choose','root'],['choose-contract','contract']]) $(button).onclick=async()=>{ lock(true,true); status('请在系统窗口中选择；取消后也可直接填写完整路径。'); try { const data=await api('choose',{file:field==='contract'}); $(field).value=data.path; invalidate(); } catch(e){status(e.message);} finally{lock(false);} };
async function verify(recheck=false){ if(busy||!validateInputs())return;clearPlan();hideResult();clearReport();selected=null;$('plan').hidden=true;lock(true); status(recheck?'正在重新核验…':'正在核对目录…'); let selecting=!recheck; try {
 if(!recheck){ await api('select',{path:$('root').value,kind:$('kind').value,contract:$('contract').value,delivery:$('delivery').checked,...(baselineId?{baselineId}:{})}); planId=null; setFix(false); $('confirm').checked=false; }
 selecting=false;
 if(!recheck)status('目录已找到，正在检查文件和权限…');
 const data=await api('verify'); if($('kind').value==='skill')rememberPath($('root').value,data.summary); selected=true; historyId=data.historyId; baselineId=data.baselineId; planId=null; $('confirm').checked=false; setFix(false); showComparison(data.comparison); await loadHistory(true); revealResult('single'); showReport(data.html); showTaskSummary(data.summary); status((recheck?'重新核验完成':'核验完成')+' · '+data.status); if(recheck) $('receipt').textContent='最新核验：'+data.status;
 }catch(e){status(e.message);$('correct-path').hidden=!selecting;}finally{lock(false);} }
$('verify').onclick=()=>verify(); $('reverify').onclick=()=>verify(true);
$('cancel').onclick=async()=>{const id=observedOperation?.id||ownedOperationId;if(!id){status('当前操作尚未核对，请先检查后台状态。');return;}try{await api('cancel',{operationId:id});status('已请求取消，等待准备或核验器退出；结果以回执为准。');if(observedOperation){observedOperation={...observedOperation,cancellable:false};renderLocks();}}catch(e){status(e.message);}};
$('plan').onclick=async()=>{if(!selected||!summaryCanPlan)return;clearPlan();lock(true);try{const data=await api('plan');planId=data.id; $('changes').textContent=data.description; setFix(true); $('confirm').checked=false; $('receipt').textContent='确认应用后才会修改文件。'; status('计划已生成，请审阅'); await loadHistory(true);}catch(e){status(e.message);}finally{lock(false);}};
$('confirm').onchange=()=>{$('apply').disabled=busy||!$('confirm').checked||!planId;};
$('apply').onclick=async()=>{
 if(busy||!planId||!$('confirm').checked)return;
 const id=planId;planId=null;summaryCanPlan=false;$('plan').hidden=true;$('confirm').checked=false;lock(true,true);$('fix-title').textContent='应用结果与复查';
 showTaskSummary({title:'正在应用已审阅的计划',description:'完成后仍须重新核验当前目录。',counts:[],canPlan:false});
 try{const data=await api('apply',{id,confirm:true});$('receipt').textContent=data.message;showTaskSummary({title:'已应用并备份，待重新核验',description:'刚才的报告保留为历史依据。请重新核验当前文件后再决定下一步。',counts:[],canPlan:false});status('已备份并应用，请重新核验');await loadHistory(true);}
 catch(e){$('receipt').textContent=e.message;showTaskSummary({title:'应用结果待核对',description:'原计划已失效。请查看保存的回执或重新核验当前目录，不要重复应用旧计划。',counts:[],canPlan:false});status(e.message+'；请重新核验当前目录');}
 finally{lock(false);}
};

function clearRepair(){repairCopySnapshot=null;repairToken=null;repairCopyId=null;repairReport=null;$('repair-restore').disabled=true;$('repair-verify').disabled=true;$('repair-download').disabled=true;$('repair-report').hidden=true;$('repair-report').srcdoc='';$('repair-copy-path').textContent='';$('repair-scope').textContent='';}
$('repair-choice').onchange=()=>{clearRepair();$('repair-check').disabled=busy||!$('repair-choice').value;};
$('repair-legacy-plan').onchange=()=>{clearRepair();syncRepairLocks();};
$('repair-list').onclick=async()=>{if(busy)return;clearRepair();lock(true);try{if(!selected)throw new Error('请先选择并核验当前 Skill 目录。');const data=await api('repair/list');$('repair-choice').replaceChildren(new Option('选择一份备份',''));for(const item of data.items){const option=new Option((item.createdAt||'不完整材料')+' · '+item.state+(item.legacy?' · 旧版需原计划':''),item.id);option.disabled=item.state==='incomplete';$('repair-choice').add(option);}$('repair-legacy-plan').replaceChildren(new Option('旧版备份请选择原计划',''));for(const item of data.plans)$('repair-legacy-plan').add(new Option(item.createdAt,item.id));$('repair-existing').replaceChildren(new Option('选择已有恢复操作',''));for(const item of data.copies||[])$('repair-existing').add(new Option(item.createdAt+' · '+item.state,item.id));$('repair-scope').textContent=data.items.length?'请选择备份并检查；列表尚未验证文件正文。':'当前目录尚无保留的修复备份。';}catch(e){$('repair-scope').textContent=e.message;}finally{lock(false);}};
$('repair-check').onclick=async()=>{if(busy||!$('repair-choice').value)return;clearRepair();lock(true);try{const data=await api('repair/check',{id:$('repair-choice').value,planHistoryId:$('repair-legacy-plan').value||undefined});repairToken=data.token;$('repair-scope').textContent='完整性已核对：'+data.files+' 文件 / '+data.bytes+' 字节。'+data.message;}catch(e){$('repair-scope').textContent=e.message;}finally{lock(false);$('repair-restore').disabled=!repairToken;}};
$('repair-restore').onclick=async()=>{if(busy||!repairToken)return;const token=repairToken;repairToken=null;lock(true);$('repair-scope').textContent='正在创建新副本；原目录保留。';try{const pending=api('repair/restore',{token,confirm:true});repairPendingId=ownedOperationId;const data=await pending;repairCopyId=data.id;repairCopySnapshot=data.snapshot;$('repair-copy-path').textContent=data.path;$('repair-scope').textContent=(data.originalFingerprintConfirmed===true?'复扫确认已恢复修复前指纹。':data.originalFingerprintConfirmed===false?'副本已保留，尚未确认修复前指纹。':'')+'副本已生成，尚未重新核验。备份文件为修复前版本，其他文件来自当前目录；原目录保持。';}catch(e){$('repair-scope').textContent=e.message+' 原操作可能保留不完整副本，请先核对后台状态和私有恢复目录，不要重复创建。';}finally{lock(false);$('repair-restore').disabled=true;$('repair-verify').disabled=!repairCopyId;}};
$('repair-return').onclick=async()=>{if(busy)return;const id=$('repair-existing').value||repairPendingId||(observedOperation&&observedOperation.kind==='repair_restore'?observedOperation.id:null);if(!id){$('repair-scope').textContent='尚无待查恢复编号。刷新后可先读取后台操作。';return;}lock(true);try{const data=await api('repair/status',{id});if(data.status==='ready'){repairCopyId=data.id;repairCopySnapshot=data.snapshot;$('repair-copy-path').textContent=data.path;$('repair-scope').textContent='已查回原恢复副本，没有再创建；请只读核验。';}else{$('repair-scope').textContent=data.status==='modified'?'副本已变化，不能再作为原恢复结果。请保留材料并另行核对。':data.status==='incomplete'?'原恢复尚不完整，请保留私有恢复目录并核对，未创建另一副本。':'原编号未找到完成副本，请先核对后台状态。';}}catch(e){$('repair-scope').textContent=e.message;}finally{lock(false);$('repair-verify').disabled=!repairCopyId;}};
$('repair-verify').onclick=async()=>{if(busy||!repairCopyId)return;const id=repairCopyId,path=$('repair-copy-path').textContent,snapshot=repairCopySnapshot;repairReport=null;$('repair-report').hidden=true;$('repair-report').srcdoc='';lock(true);try{const data=await api('repair/verify',{id});if(operationDisposed||repairCopyId!==id||data.id!==id||data.readOnly!==true||data.path!==path||typeof snapshot!=='string'||data.snapshot!==snapshot||!data.report||data.report.schema_version!==1||!Array.isArray(data.report.issues)||!Array.isArray(data.report.targets)||data.report.targets.length!==1||!(data.report.targets[0].path===path||data.report.targets[0].path==='<local-path>')||typeof data.html!=='string'||data.html.length>8*1024*1024)throw new Error('副本核验回应未能绑定当前目录，已保留副本，未启用下载。');repairReport=data.report;$('repair-report').srcdoc=data.html;$('repair-report').hidden=false;$('repair-scope').textContent='副本核验报告已保存。结果仅属于此副本，当前选择未切换；副本中的问题仍需逐项处理。';await loadHistory(true);}catch(e){$('repair-scope').textContent=e.message;}finally{lock(false);$('repair-verify').disabled=!repairCopyId;$('repair-download').disabled=!repairReport;}};
$('repair-download').onclick=()=>{if(!repairReport)return;const url=URL.createObjectURL(new Blob([JSON.stringify(repairReport,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='skillsync-recovery-verification.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
function syncHistoryCompareControls(){
 $('history-compare').disabled=busy||historyCompareLoading;
 $('history-compare-before').disabled=busy;$('history-compare-after').disabled=busy;
 $('history-reorder').disabled=busy||historyCompareLoading;
 $('history-compare-cancel').hidden=!historyCompareLoading;
}
function clearHistoryComparison(){
 historyCompareController?.abort();historyCompareController=null;historyCompareSerial++;historyCompareLoading=false;
 $('history-reorder').hidden=true;
 $('history-compare-info').textContent='';$('history-compare-result').replaceChildren();$('history-compare-result').hidden=true;syncHistoryCompareControls();
}
const historyReasons={'not-verification':'只比较已存核验报告，计划或应用回执不能替代核验结果。','selection-changed':'两份记录的目录或核验方式不同，不能按同一范围对照。','declared-targets-changed':'两份报告声明的核验目标不同。','incomplete-evidence':'证据不完整或达到容量上限，没有生成零变化结论。','invalid-evidence':'历史报告结构或记录关联无效，原材料保留。','contract-changed':'契约摘要缺失或不同，不能按相同声明对照。','check-declarations-changed':'两份交付报告声明的检查项不同。'};
const historyChangeLabels={added:'新增',ongoing:'仍存在',resolved:'较晚记录未出现',changed:'同类证据变化',improved:'记录检查改善',regressed:'记录检查回退'};
function renderHistoryComparison(data,before,after){
 if(!data||data.schema!=='skillsync.history-comparison/v1'||data.before?.id!==before||data.after?.id!==after||data.readOnly!==true||data.execution!=='not-run'||data.provenance!=='not-authenticated'||!['skill','artifacts'].includes(data.kind))throw new Error('历史对照响应不完整，请重新选择两份记录。');
 if(data.status==='unavailable'){$('history-compare-info').textContent='历史记录不可比较：'+(historyReasons[data.reason]||'材料无法完整比较，请检查两份原记录。');return;}
 const start=Date.parse(data.before.createdAt),end=Date.parse(data.after.createdAt);
 if(start>end){
   $('history-compare-info').textContent='两份记录的时间顺序反了。对调后再查看新增和已解决的问题。';
   $('history-reorder').hidden=false;
   return;
 }
 if(start===end){
   $('history-compare-info').textContent='两份记录的保存时间相同，无法判断先后。请选择不同时间的记录。';
   return;
 }
 const keys=data.kind==='skill'?['added','ongoing','resolved','changed']:['added','ongoing','resolved'];
 if(data.status!=='compared'||!data.counts||!keys.every(key=>Number.isSafeInteger(data.counts[key])&&data.counts[key]>=0&&data.counts[key]<=256)||!Array.isArray(data.details)||data.details.length>32||!Number.isSafeInteger(data.detailsTotal)||data.detailsTotal<0||data.detailsTotal>512||data.details.length!==Math.min(data.detailsTotal,32)||data.detailsTruncated!==(data.detailsTotal>data.details.length)||data.details.some(row=>!row||typeof row.code!=='string'||row.code.length>128||!/^[A-Za-z0-9][A-Za-z0-9._:-]*$/.test(row.code)||!Object.hasOwn(historyChangeLabels,row.change)||!Number.isSafeInteger(row.count)||row.count<1||row.count>256))throw new Error('历史对照响应不完整，请重新选择两份记录。');
 const result=$('history-compare-result'),summary=document.createElement('dl');summary.className='history-comparison-counts';
 for(const key of keys){const row=document.createElement('div'),name=document.createElement('dt'),value=document.createElement('dd');name.textContent=historyChangeLabels[key];value.textContent=String(data.counts[key]);row.append(name,value);summary.append(row);}result.append(summary);
 if(data.details.length){
   const filter=document.createElement('button'),list=document.createElement('ul'),notice=document.createElement('p');
   const term=document.createElement('input'),kind=document.createElement('select');
   term.type='search';term.maxLength=128;term.className='history-find';
   term.placeholder='查找问题编号';term.setAttribute('aria-label','在对比明细中查找问题编号');
   kind.setAttribute('aria-label','按变化类型筛选明细');
   for(const key of ['',...new Set(['added',...data.details.map(item=>item.change)])]){
     const option=document.createElement('option');
     option.value=key;option.textContent=key?historyChangeLabels[key]:'全部变化';
     kind.append(option);
   }
   const tools=document.createElement('div'),head=document.createElement('div');
   tools.className='history-filters';tools.append(term,kind);head.append(summary,tools,notice);
   list.className='history-items';
   const rows=data.details.map(item=>{
     const row=document.createElement('li'),code=document.createElement('code'),text=document.createElement('span');
     code.textContent=item.code;text.textContent=historyChangeLabels[item.change]+' · '+item.count;
     row.append(code,text);list.append(row);return row;
   });
   filter.type='button';filter.textContent='只看新增';filter.className='history-added';
   notice.setAttribute('role','status');
   function filterDetails(){
     const query=term.value.trim().toLowerCase();
     let visible=0;
     rows.forEach((row,i)=>{
       const item=data.details[i];
       row.hidden=Boolean((kind.value&&item.change!==kind.value)||!item.code.toLowerCase().includes(query));
       if(!row.hidden)visible++;
     });
     filter.setAttribute('aria-pressed',String(kind.value==='added'));
     list.scrollTop=0;
     notice.textContent=visible?'显示 '+visible+' / '+rows.length+' 类明细，导出仍包含全部统计。':
       data.detailsTruncated?'已载入的明细中没有匹配项，请核对完整记录。':'没有匹配项，换个编号或筛选条件。';
   }
   filter.onclick=()=>{kind.value=kind.value==='added'?'':'added';filterDetails();};
   term.oninput=kind.onchange=filterDetails;
   result.replaceChildren(head,filter,list);
   filterDetails();
 }
 if(data.detailsTruncated){const note=document.createElement('p');note.textContent='显示 '+data.details.length+'/'+data.detailsTotal+' 类明细，汇总仍覆盖已接受的完整范围。';result.append(note);}
 const stamp=time=>new Date(time).toLocaleString('zh-CN',{hour12:false});
 const period=Number.isFinite(start)&&Number.isFinite(end)?stamp(start)+' 至 '+stamp(end)+' · ':'';
 const save=document.createElement('button');
 save.type='button';save.id='save-comparison';save.textContent='导出对比统计';
 const counts=Object.fromEntries(keys.map(key=>[key,data.counts[key]]));
 const kind=data.kind;
 save.onclick=()=>downloadJSON({schema:'skillsync.comparison-summary/v1',kind,counts},'skillsync-comparison.json');
 const show=document.createElement('button'),text=document.createElement('textarea');
 show.type='button';show.id='show-summary';show.textContent='选中统计文字';
 text.id='comparison-text';text.readOnly=true;text.hidden=true;text.rows=keys.length+1;
 text.setAttribute('aria-label','可复制的对比统计');
 text.value=['SkillSync 检查对比',...keys.map(key=>historyChangeLabels[key]+' '+counts[key])].join('\\n');
 show.onclick=()=>{text.hidden=false;text.focus();text.select();};
 result.append(save,show,text);
 result.hidden=false;$('history-compare-info').textContent=period+'已对比历史记录，未重新检查当前目录。';
}
$('history-compare').onclick=async()=>{
 if(busy||historyCompareLoading)return;
 clearHistoryComparison();const before=$('history-compare-before').value.trim(),after=$('history-compare-after').value.trim();
 const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
 if(!uuid.test(before)||!uuid.test(after)||before===after){$('history-compare-info').textContent='请选择两份不同的有效历史记录编号。';return;}
 const serial=historyCompareSerial,controller=new AbortController();historyCompareController=controller;historyCompareLoading=true;syncHistoryCompareControls();$('history-compare-info').textContent='正在只读核对两份历史材料…';
 try{const data=await api('history/compare',{beforeId:before,afterId:after},controller.signal);if(serial===historyCompareSerial&&!controller.signal.aborted)renderHistoryComparison(data,before,after);}
 catch(error){if(serial===historyCompareSerial&&!controller.signal.aborted)$('history-compare-info').textContent=error.message;}
 finally{if(serial===historyCompareSerial){historyCompareController=null;historyCompareLoading=false;syncHistoryCompareControls();}}
};
$('history-reorder').onclick=()=>{
 if(busy||historyCompareLoading||$('history-reorder').hidden)return;
 const before=$('history-compare-before'),after=$('history-compare-after');
 [before.value,after.value]=[after.value,before.value];
 $('history-compare').focus();
 $('history-compare').click();
};
$('history-compare-cancel').onclick=()=>{clearHistoryComparison();$('history-compare-info').textContent='已取消历史对照，原记录未改变。';};
for(const name of ['before','after']){const field=$('history-compare-'+name);field.addEventListener('input',clearHistoryComparison);field.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();$('history-compare').click();}});}

function showComparison(value){ $('comparison').textContent=!value?'此次结果可作为后续复查基线。':value.status==='compared'?'与基线相比：新增 '+value.added+' · 仍然存在 '+value.ongoing+' · 证据变化 '+(value.changed||0)+' · 本次不再出现 '+value.resolved:'基线无法比较：范围已变化或证据不完整。'; }
function showHistoryFilters(){ $('history-paired').checked=Boolean(historyFilters.comparableOnly); $('history-query').value=historyFilters.query; $('history-kind').value=historyFilters.kind||''; $('history-exit').value=historyFilters.exitCode===undefined?'':String(historyFilters.exitCode); }
async function loadHistory(newest=false, filters=historyFilters, offset=newest?0:historyOffset){
 if(historyLoading){if(newest)historyRefreshQueued=true;return;}historyLoading=true;renderLocks();
 try{
 const data=await api('history',{offset,...filters});
 // Validate the whole response before replacing rows or advancing the pagination controls.
 if(!data || data.offset!==offset || !Number.isSafeInteger(data.total) || data.total<0 || data.total>120 ||
    !Array.isArray(data.items) || data.items.length!==Math.min(12,Math.max(0,data.total-offset)) ||
    !data.items.every(item=>item && typeof item.id==='string' && typeof item.label==='string' &&
      typeof item.createdAt==='string' && ['verify','plan','apply-intent','apply'].includes(item.kind)) ||
    !Number.isSafeInteger(data.capacity?.files) || !Number.isSafeInteger(data.capacity?.maxFiles)){
   throw new Error('历史分页响应不完整。');
 }
 historyTotal=data.total;historyOffset=offset;historyFilters=filters;showHistoryFilters();
 // At most 12 metadata rows; unchanged refreshes keep existing elements and listeners.
 const signature=JSON.stringify(data.items); if(signature!==renderedHistory){ $('history-list').replaceChildren();
 for(const item of data.items){const row=document.createElement('p'), label=document.createElement('span'), button=document.createElement('button');
 label.textContent=item.label;
 const stamp=document.createElement('time');
 stamp.textContent=({verify:'检查',plan:'修复计划','apply-intent':'应用请求',apply:'应用回执'}[item.kind])+' · '+new Date(item.createdAt).toLocaleString('zh-CN',{hour12:false});
 label.append(stamp); button.type='button';button.className='history-open';button.textContent=item.kind==='verify'?'查看并设为基线':'查看'; button.disabled=busy||historyLoading;
 button.onclick=async()=>{lock(true,true);try{const data=await api('history/open',{id:item.id}); selected=null;planId=null;baselineId=data.baselineId||null;historyId=data.id;$('root').value=data.selection.path;$('kind').value=data.selection.kind;$('contract').value=data.selection.contract||'';$('delivery').checked=data.selection.delivery;syncMode();$('confirm').checked=false;setFix(false);$('plan').hidden=true;revealResult('history');showReport(data.html);showComparison(data.comparison);showTaskSummary(data.summary);status('正在查看历史记录；点击“核验目录”检查当前文件。');}catch(e){status(e.message);}finally{lock(false);}};
 row.setAttribute('data-history-id',item.id);row.append(label,button);
 if(item.kind==='verify')for(const [side,text]of [['before','设为较早'],['after','设为较晚']]){const pick=document.createElement('button');pick.type='button';pick.className='history-compare-pick';pick.textContent=text;pick.disabled=busy||historyLoading;pick.setAttribute('aria-label','将记录 '+item.id+' '+text);pick.onclick=()=>{$('history-compare-'+side).value=item.id;clearHistoryComparison();};row.append(pick);}
 if(item.kind==='verify' && item.previousId && item.previousAt){
   const compare=document.createElement('button');
   compare.type='button'; compare.className='history-compare-pick previous-check';
   compare.textContent='与上次对比';
   compare.title='上次检查 '+new Date(item.previousAt).toLocaleString('zh-CN',{hour12:false});
   compare.setAttribute('aria-label',item.label+'，与上次对比，'+compare.title);
   compare.disabled=busy||historyLoading;
   compare.onclick=()=>{
     if(busy||historyLoading)return;
     clearHistoryComparison();
     $('history-compare-before').value=item.previousId;
     $('history-compare-after').value=item.id;
     $('history-compare').click();
     $('history-compare-title').setAttribute('tabindex','-1');
     $('history-compare-title').focus();
   };
   row.append(compare);
 }
 $('history-list').append(row);}
 renderedHistory=signature; }
 const pages=Math.max(1,Math.ceil(historyTotal/12));
 const pager=$('history-page');
 if(pager.children.length!==pages)pager.replaceChildren(...Array.from({length:pages},(_,i)=>new Option('第 '+(i+1)+' / '+pages+' 页',String(i*12))));
 $('history-info').textContent=(!data.total && filters.comparableOnly?'没有同一目录和检查方式的上次记录。取消勾选后可查看全部记录。 ':'')+(data.items.length?'正在显示 '+(offset+1)+'–'+(offset+data.items.length)+' · ':'')+data.total+' 条匹配记录 · 保存文件 '+data.capacity.files+'/'+data.capacity.maxFiles+(data.unavailable?' · '+data.unavailable+' 份材料未完成或无法读取（已保留，不计完成记录）':'');
 $('history-prev').disabled=busy||historyOffset===0;$('history-next').disabled=busy||historyOffset+12>=historyTotal;
 }catch(e){$('history-info').textContent='历史暂不可用，保留上次结果与筛选条件，原文件未删除。';showHistoryFilters();}finally{$('history-page').value=String(historyOffset);historyLoading=false;renderLocks();if(historyRefreshQueued){historyRefreshQueued=false;await loadHistory(true);}}
}
$('history-refresh').onclick=()=>loadHistory(true);
$('history-page').onchange=()=>{
 const offset=Number($('history-page').value);
 if(busy||historyLoading||!Number.isInteger(offset)||offset%12||offset<0||offset>=historyTotal||offset===historyOffset)return;
 return loadHistory(false,historyFilters,offset);
};
$('history-prev').onclick=()=>{if(historyLoading)return;return loadHistory(false,historyFilters,Math.max(0,historyOffset-12));};
$('history-next').onclick=()=>{if(historyLoading)return;return loadHistory(false,historyFilters,historyOffset+12);};
$('history-filter').onclick=()=>{if(historyLoading||busy)return;const filters={query:$('history-query').value.trim(),...($('history-paired').checked?{comparableOnly:true}:{}),...($('history-kind').value?{kind:$('history-kind').value}:{}),...($('history-exit').value!==''?{exitCode:Number($('history-exit').value)}:{})};return loadHistory(true,filters);};
$('history-clear').onclick=()=>{if(historyLoading||busy)return;return loadHistory(true,{query:''});};
$('history-query').addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();$('history-filter').click();}});

$('load-example').onclick=async()=>{if(busy)return;lock(true,true);try{const data=await api('example');$('root').value=data.path;$('kind').value='skill';invalidate();syncMode();status('示例目录已填入。点击核验目录查看结果；不会执行 Skill。');}catch(e){status(e.message);}finally{lock(false);}};
async function readStructured(){if(!historyId)throw new Error('请先完成核验或打开历史记录。');return api('history/json',{id:historyId});}
$('structured-details').addEventListener('toggle',async()=>{if(!$('structured-details').open||busy)return;try{$('structured-report').textContent='正在读取已存证据…';const data=await readStructured();$('structured-report').textContent=JSON.stringify(data,null,2);}catch(e){$('structured-report').textContent=e.message;}});
function downloadJSON(data,name){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('export-json').onclick=async()=>{if(busy)return;lock(true,true);try{const data=await readStructured();downloadJSON(data,'skillsync-evidence.json');status('已导出已存核验，没有重新执行。');}catch(e){status(e.message);}finally{lock(false);}};
$('export-summary').onclick=async()=>{lock(true,true);try{const data=await api('history/export',{id:historyId});const url=URL.createObjectURL(new Blob([data.html],{type:'text/html;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='skillsync-comparison.html';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){status(e.message);}finally{lock(false);}};
function clearBatchContext(){recoveryPath=null;$('batch-recovery').hidden=true;$('batch-receipt').textContent='';clearPlan();selected=null;historyId=null;baselineId=null;$('plan').hidden=true;setFix(false);$('export-summary').disabled=true;$('comparison').textContent='';hideResult();clearReport();}
$('batch-plan').addEventListener('input',()=>{batchReady=false;$('batch-run').disabled=true;$('batch-info').textContent='计划已改变，请重新预检。';});
for(const [button,field]of [['choose-batch-plan','batch-plan'],['choose-batch-package','batch-package'],['choose-batch-contract','batch-contract']])$(button).onclick=async()=>{lock(true,true);try{const data=await api('choose',{file:true});$(field).value=data.path;if(field==='batch-package'||field==='batch-contract')batchPackageEdited();if(field==='batch-plan'){batchReady=false;$('batch-info').textContent='请选择预检。';}}catch(e){status(e.message);}finally{lock(false);}};
$('batch-preview').onclick=async()=>{clearBatchContext();batchReady=false;lock(true);status('正在预检多批次计划…');try{const data=await api('batch/preview',{path:$('batch-plan').value});batchReady=true;$('batch-output').value=data.suggestedOutput;$('batch-info').textContent=data.batches.map(item=>item.id+' · '+item.files+' 文件 / '+item.bytes+' 字节'+(item.available?'':' · 来源不可用')).join('；');status('计划预检完成，尚未生成复核包。');}catch(e){status(e.message);}finally{lock(false);}};
function batchPackageEdited(){clearBatchContext();status('复核包或原契约路径已改变，请重新检查。手动输入的预期摘要会保留并用于下一次复核。');}
$('batch-package').addEventListener('input',batchPackageEdited);
$('batch-contract').addEventListener('input',batchPackageEdited);
$('batch-digest').addEventListener('input',()=>{clearBatchContext();status('预期摘要已改变，请重新检查所选包。');});
function showBatch(data){$('task-summary').hidden=true;$('plan').hidden=true;setFix(false);const c=data.summary.counts;$('batch-receipt').textContent='复核包完整性已验证 · 通过 '+c.passed+' · 失败 '+c.failed+' · 不完整 '+c.incomplete+' · SHA-256 '+data.package_sha256;status('已读取有界验收证据；原始数据未在打开时重新核验，作者未认证。');revealResult('batch');showReport(data.html);}
function offerBatchRecovery(path,message){
 recoveryPath=typeof path==='string'&&path.trim()&&path.length<=4096&&!/[\u0000-\u001f]/.test(path)?path:null;
 $('batch-recovery').hidden=!recoveryPath;if(!recoveryPath)return;
 $('batch-package').value=recoveryPath;$('batch-recovery-state').textContent=message+' 此次输出：'+recoveryPath+'。先只读检查可能已生成的包；文件不存在时会明确说明，原输出不会被覆盖。';
}
$('batch-run').onclick=async()=>{const output=$('batch-output').value;clearBatchContext();batchReady=false;lock(true);status('正在逐批核验并生成新复核包…');try{const data=await api('batch/run',{path:$('batch-plan').value,output,previous:$('batch-previous').value,retryFailed:$('batch-retry').checked});$('batch-package').value=data.packagePath;showBatch(data);}catch(e){status(e.message);offerBatchRecovery(output,e.message);}finally{lock(false);}};
$('batch-recover').onclick=async()=>{if(busy||!recoveryPath)return;const path=recoveryPath;lock(true);status('正在只读核对此次输出…');try{showBatch(await api('batch/open',{path,expectSha256:'',contract:$('batch-contract').value||undefined}));$('batch-package').value=path;recoveryPath=null;$('batch-recovery').hidden=true;}catch(e){$('batch-recovery-state').textContent=e.message+'；路径保留，可稍后再检查。';status(e.message);}finally{lock(false);}};
$('batch-open').onclick=async()=>{clearBatchContext();batchReady=false;lock(true);status('正在复核已保存的包…');try{showBatch(await api('batch/open',{path:$('batch-package').value,expectSha256:$('batch-digest').value,contract:$('batch-contract').value||undefined}));}catch(e){status(e.message);}finally{lock(false);}};
function validOperationStatus(value){
 if(!value||value.schema!=='skillsync.workbench-operation/v1'||value.readOnly!==true||!Object.hasOwn(value,'active')||!Object.hasOwn(value,'last'))return false;
 const basic=v=>v&&operationUUID(v.id)&&Object.hasOwn(operationLabels,v.kind)&&Number.isSafeInteger(v.startedAt)&&v.startedAt>0;
 if(value.active!==null&&(!basic(value.active)||!['preparing','running','finalizing','applying'].includes(value.active.phase)||typeof value.active.cancellable!=='boolean'||typeof value.active.cancelRequested!=='boolean'))return false;
 if(value.last!==null&&(!basic(value.last)||!Number.isSafeInteger(value.last.finishedAt)||value.last.finishedAt<value.last.startedAt||!['completed','failed','cancelled','unconfirmed'].includes(value.last.outcome)||(value.last.historyId!==undefined&&!operationUUID(value.last.historyId))))return false;
 return true;
}
function stopOperationPolling(){if(operationTimer!==null){clearTimeout(operationTimer);operationTimer=null;}}
function scheduleOperationPolling(){
 stopOperationPolling();if(operationDisposed||document.hidden||!observedOperation||checkingOperation)return;
 if(operationReads>=90){$('operation-state').textContent+=' 自动读取已暂停，请手动检查；后台操作未自动取消。';return;}
 operationTimer=setTimeout(()=>{operationTimer=null;void checkOperation(false);},2000);
}
async function checkOperation(reset=true){
 if(operationDisposed||ownedOperationId)return;if(reset)operationReads=0;stopOperationPolling();operationController?.abort();
 const controller=new AbortController();operationController=controller;operationReads++;checkingOperation=true;$('operation-check').disabled=true;renderLocks();
 try{
  const value=await api('operation',{},controller.signal);if(value.last&&value.last.kind==='repair_restore')repairPendingId=value.last.id;
  if(operationController!==controller||controller.signal.aborted||operationDisposed||ownedOperationId)return;
  if(!validOperationStatus(value))throw new Error('后台状态回应无法核对，请重新打开核验台。');
  checkingOperation=false;const previous=observedOperation;
  if(value.active){
   if(!previous||previous.id!==value.active.id){clearPlan();clearReport();hideResult();selected=null;baselineId=null;historyId=null;batchReady=false;summaryCanPlan=false;}
   observedOperation=value.active;
   const phase={preparing:'正在准备',running:'仍在后台进行',finalizing:'正在保存结果',applying:'正在写入，暂不可取消'}[value.active.phase];
   $('operation-state').textContent=operationLabels[value.active.kind]+' · '+(value.active.cancelRequested?'已请求取消，等待退出':phase)+'。这里只恢复状态，不恢复旧处理计划或勾选确认。';
  }else{
   observedOperation=null;
   const ended=value.last&&(!previous||value.last.id===previous.id)?value.last:null;const words={completed:'操作请求已结束，核验结论以报告为准。',failed:'上次操作未完成。',cancelled:'上次取消请求已收口。',unconfirmed:'上次写入或批次输出结果尚未确认。'};
   $('operation-state').textContent=ended?words[ended.outcome]+' 请到历史或原输出位置查看保留证据，重新选择后再核验；不会自动重跑。':'后台当前空闲。重启前或未确认的写入仍需查看历史并重新核验。';
   if(previous)void loadHistory(true);
  }
 }catch(error){
  if(operationController===controller&&!controller.signal.aborted&&!operationDisposed){checkingOperation=true;if(observedOperation)observedOperation={...observedOperation,cancellable:false};$('operation-state').textContent=error.message+' 后台状态未确认，原文件与输入保留；请检查后再继续。';}
 }finally{if(operationController===controller){operationController=null;$('operation-check').disabled=false;renderLocks();scheduleOperationPolling();}}
}
$('operation-check').onclick=()=>checkOperation();
window.addEventListener('pagehide',()=>{operationDisposed=true;stopOperationPolling();operationController?.abort();operationController=null;ownedOperationId=null;ownedOperationKind=null;clearRepair();clearHistoryComparison();clearPlan();clearReport();hideResult();selected=null;baselineId=null;historyId=null;batchReady=false;});
window.addEventListener('pageshow',event=>{if(event.persisted){operationDisposed=false;localBusy=false;localApplying=false;ownedOperationId=null;ownedOperationKind=null;checkingOperation=true;void checkOperation();}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopOperationPolling();operationController?.abort();operationController=null;}else if(!ownedOperationId)void checkOperation();});
document.addEventListener('keydown',event=>{
 if(event.defaultPrevented||event.isComposing||event.repeat||event.altKey||event.shiftKey||!(event.ctrlKey||event.metaKey)||busy)return;
 if(event.key==='Enter'&&activeTask==='single'&&document.activeElement===$('root')){
  event.preventDefault();$('verify').click();
 }
});
$('root').setAttribute('aria-keyshortcuts','Control+Enter Meta+Enter');
setTask(taskFromAddress(),false,false);
renderLocks();
loadHistory();
void checkOperation();
`;
