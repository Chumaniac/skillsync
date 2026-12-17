/** Static local UI. All evidence is inserted as text or in a scriptless report frame. */
export function workbenchPage(nonce: string): string {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="client" content="${nonce}"><title>SkillSync 核验台</title><link rel="stylesheet" href="/style.css"></head><body><a class="skip-link" href="#workspace">跳到当前操作</a><div class="workspace-shell"><aside class="app-sidebar" id="task-navigation"><a class="app-brand" href="#workspace"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#243e58"/><g fill="none" stroke="#f5f9ff" stroke-width="3" stroke-linejoin="round"><path d="m6 16 10-6 9 5-10 6zM6 23l9 5 6-3"/><path stroke="#aacde7" d="m20 22 5 5 9-12"/></g></svg><strong>SkillSync</strong></a><p class="sidebar-label">工作区</p><nav class="task-nav" aria-label="核验任务"><button id="nav-single" type="button" aria-controls="task-single" aria-pressed="true">单目录核验</button><button id="nav-batch" type="button" aria-controls="task-batch" aria-pressed="false">多批次验收</button><button id="nav-history" type="button" aria-controls="task-history" aria-pressed="false">历史记录</button></nav><div class="sidebar-bottom"><span>本机文件核验</span><small>核验不运行 Skill</small></div></aside><div class="workspace-main"><header class="workspace-bar"><span class="workspace-path"><button type="button" id="toggle-navigation" aria-expanded="true" aria-controls="task-navigation">收起导航</button>核验台 <span aria-hidden="true">/</span> <strong id="active-view">单目录核验</strong></span><span class="workspace-status">本机工作区</span></header><main id="workspace" tabindex="-1"><header class="page-heading"><h1>检查 Skill</h1><p>选好目录，检查文件并保存报告。</p><details class="workbench-guide"><summary>第一次使用，怎么选？</summary><ol><li><strong>第一次核对技能包</strong><p>准备包含 SKILL.md 的目录。进入单目录核验，可先填入内置示例，点“核验目录”后读清阻断、警告与尚未确认项。</p><button id="guide-single" type="button">从一份目录开始</button></li><li><strong>接收多份交付</strong><p>准备交付目录与验收清单。先预检计划，再按声明逐批核验；得到复核包，不会替你提交或修改交付文件。</p><button id="guide-batch" type="button">查看批次核验准备</button></li><li><strong>回看并处理结果</strong><p>历史是只读依据。若要修正 Skill，先生成计划、审阅并明确确认；应用后重新核验，不沿用旧的通过结论。</p><button id="guide-history" type="button">查阅已存核验依据</button></li></ol></details></header>
<section id="task-batch" hidden aria-labelledby="batch-title"><h2 id="batch-title" tabindex="-1">验收多个交付</h2><ol class="workbench-journey" aria-label="批次流程"><li><span>01</span>预检计划</li><li><span>02</span>逐批核验</li><li><span>03</span>保留复核包</li></ol><p>按计划只读核验多个交付；修正失败批次后保留已通过的证据。打开复核包只检查完整性，不重新核验原始数据或认证作者。</p><label for="batch-plan">验收计划文件</label><div class="row"><input id="batch-plan" autocomplete="off" placeholder="/project/acceptance-plan.json"><button id="choose-batch-plan" type="button">选择计划…</button></div><button id="batch-preview" type="button">预检验收计划</button><p id="batch-info" role="status"></p><label for="batch-output">新复核包文件</label><input id="batch-output" autocomplete="off"><label for="batch-previous">上次复核包（可选）</label><input id="batch-previous" autocomplete="off"><label><input id="batch-retry" type="checkbox">只重验失败或不完整批次，已通过输入必须保持不变</label><div class="row actions"><button class="primary" id="batch-run" type="button" disabled>执行并生成复核包</button></div><div id="batch-recovery" class="mode-help" hidden><h3>先核对此次输出</h3><p id="batch-recovery-state" role="status"></p><button id="batch-recover" type="button">检查此次输出包</button></div><hr><h3>查阅已保存的复核包</h3><p>此操作只读取已有证据，不重新核验原始文件。</p><label for="batch-package">复核包路径</label><div class="row"><input id="batch-package" autocomplete="off"><button id="choose-batch-package" type="button">选择复核包…</button></div><label for="batch-digest">预期 SHA-256（可选，来自独立可信来源，不会自动填入包自身摘要）</label><input id="batch-digest" autocomplete="off" maxlength="64"><label for="batch-contract">原契约路径（旧复核包必填，新包可选）</label><div class="row"><input id="batch-contract" autocomplete="off"><button id="choose-batch-contract" type="button">选择原契约…</button></div><button id="batch-open" type="button">打开并复核完整性</button><p id="batch-receipt" role="status"></p></section>
<section id="task-history" hidden aria-labelledby="history-title"><h2 id="history-title" tabindex="-1">检查记录</h2><p class="archive-note">点「与上次对比」，查看同一目录、同一检查方式下的问题变化。只读取已保存的报告。</p><div class="history-workspace"><div class="history-browser"><div class="history-filters"><label for="history-query">目录名包含</label><input id="history-query" maxlength="128" autocomplete="off" placeholder="只查目录名"><label for="history-kind">任务类型</label><select id="history-kind"><option value="">全部任务</option><option value="verify">核验</option><option value="plan">修复计划</option><option value="apply-intent">应用请求</option><option value="apply">应用回执</option></select><label for="history-exit">已记录的退出码</label><select id="history-exit"><option value="">全部结果</option><option value="0">0 · 正常完成</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select><div class="row actions"><button id="history-filter" type="button">筛选记录</button><button id="history-clear" type="button">清除筛选</button></div></div><p id="history-info" role="status"></p><div id="history-list"></div><div class="row actions"><button id="history-prev" type="button" disabled>上一页</button><button id="history-next" type="button" disabled>下一页</button><button id="history-refresh" type="button">刷新</button></div><p>选择历史记录作为基线，再核验当前文件。历史记录只读，打开不会重新执行核验或授予修复权限。</p></div><div class="history-comparison" role="region" aria-labelledby="history-compare-title"><h3 id="history-compare-title">对比两次检查</h3><p>在记录旁选择较早、较晚的核验，或输入两份记录编号。不会重新运行核验，也不改变当前修复计划。</p><label for="history-compare-before">较早记录编号</label><input id="history-compare-before" maxlength="36" autocomplete="off" spellcheck="false"><label for="history-compare-after">较晚记录编号</label><input id="history-compare-after" maxlength="36" autocomplete="off" spellcheck="false"><div class="row actions"><button id="history-compare" type="button">比较已存记录</button><button id="history-compare-cancel" type="button" hidden>取消历史对照</button></div><p id="history-compare-info" role="status"></p><div id="history-compare-result" hidden></div><p>仅对照保存的证据；较晚记录未出现某项，不代表当前目录已经修复。报告未完整记录工具与策略条件，不能据此授予执行或修复权限。</p></div></div></section>
<section id="task-single" aria-labelledby="selection"><div class="task-panel-heading"><h2 id="selection" tabindex="-1">核验一个目录</h2><span class="read-only-pill">只读检查</span></div><ol class="workbench-journey" aria-label="核验流程"><li><span>01</span>选择范围</li><li><span>02</span>查看结论</li><li><span>03</span>保存证据</li></ol><label for="root" id="root-label">要检查的目录</label><div class="row"><input id="root" name="root" aria-describedby="mode-help root-error" placeholder="/path/to/skill…" autocomplete="off"><button id="choose" type="button">选择目录…</button><button id="load-example" type="button">填入示例目录</button></div><p id="root-error" class="field-error" role="alert"></p><fieldset class="selection-options"><legend>选择要完成的任务</legend><label><input id="mode-skill" name="verification-kind" type="radio" value="skill" checked><span><strong>检查一个 Skill</strong><small>检查目录结构、兼容性和权限声明</small></span></label><label><input id="mode-artifacts" name="verification-kind" type="radio" value="artifacts"><span><strong>验收交付文件</strong><small>按交付清单核对文件，保存结果</small></span></label></fieldset><input id="kind" type="hidden" value="skill"><p id="mode-help" class="mode-help"></p><div id="contract-fields" hidden><label for="contract">验收清单路径（YAML / JSON）</label><div class="row"><input id="contract" name="contract" aria-describedby="contract-error" autocomplete="off"><button id="choose-contract" type="button">选择清单…</button></div><p id="contract-error" class="field-error" role="alert"></p><label><input id="delivery" type="checkbox">按 SkillTape 交付清单核验（delivery.json）</label></div><div class="row actions"><button class="primary" id="verify" type="button">核验目录</button></div></section>
<div class="check-side"><section class="operation-reconnect" aria-labelledby="operation-title"><h2 id="operation-title">后台任务</h2><p id="operation-state" role="status" aria-live="polite">正在核对后台状态…</p><button id="operation-check" type="button">刷新状态</button></section><div class="operation-status"><p id="status" role="status" aria-live="polite">尚未核验</p><button id="cancel" type="button" disabled>取消当前核验</button></div><section id="result" hidden aria-labelledby="result-title"><h2 id="result-title" tabindex="-1">核验结果与证据</h2><div id="task-summary" class="result-summary" aria-labelledby="summary-title"><p id="summary-context" class="summary-context"></p><h3 id="summary-title"></h3><p id="summary-scope"></p><p id="summary-next" role="status"></p><ul id="summary-counts"></ul><div class="row actions"><button id="plan" type="button" hidden>生成处理计划</button><button id="result-recheck" type="button">重新核验当前文件</button><button id="result-details" type="button">查看报告明细</button></div></div><p id="comparison" role="status"></p><button id="export-summary" type="button" disabled>导出摘要</button><button id="export-json" type="button" disabled>导出核验 JSON</button><details id="structured-details"><summary>查看结构化证据</summary><pre id="structured-report">打开一份已保存的核验记录后查看。</pre></details><iframe id="report" title="核验报告" sandbox=""></iframe></section>
<div class="check-tools"><h2>更多工具</h2><details class="workbench-guide"><summary>同时检查两个目录</summary><p>填写两个完整目录路径，分别查看 Codex 核验摘要。</p><div class="row"><label>目录一 <input data-inspect-input="inspect-first" maxlength="4096" required></label><p id="inspect-first" role="status"></p></div><div class="row"><label>目录二 <input data-inspect-input="inspect-second" maxlength="4096" required></label><p id="inspect-second" role="status"></p></div><button id="inspect-submit" type="button">核验两个目录</button></details><section aria-labelledby="installed-title"><details id="installed-skills"><summary id="installed-title">检查同名 Skill 安装冲突</summary><p>盘点所选项目以及当前账户的安装位置。附属文件一致时可预览并替换目标的 SKILL.md，原文件会备份。</p><label>项目目录 <input id="installed-project" placeholder="输入完整项目路径" autocomplete="off"></label><button id="installed-scan" type="button">扫描安装位置</button><p id="installed-status" role="status"></p><div id="installed-groups"></div><div id="installed-resolve" hidden><label>保留来源<select id="installed-source"></select></label><label>更新目标<select id="installed-target"></select></label><button id="installed-preview" type="button">预览文件差异</button></div><ul id="installed-attachments" hidden></ul><button id="installed-backup" type="button" hidden>检查并恢复本次备份</button><div id="installed-plan" hidden><details open><summary>目标原文</summary><pre id="installed-before"></pre></details><details open><summary>拟写入内容</summary><pre id="installed-after"></pre></details><label><input type="checkbox" id="installed-confirm">确认替换目标 SKILL.md 并保留备份</label><button id="installed-apply" type="button" disabled>应用并复扫</button></div></details></section><section id="repair-recovery" aria-labelledby="repair-recovery-title"><details id="repair-details"><summary id="repair-recovery-title">检查备份与恢复副本</summary><p>检查已保留的修复原件，在新副本中恢复并重新核验。当前目录不被覆盖；副本可能重新出现修复前的问题。</p><button type="button" id="repair-list">读取当前目录的修复备份</button><label for="repair-choice">保留的备份</label><select id="repair-choice"><option value="">先读取备份</option></select><label for="repair-legacy-plan">旧版备份的原计划（仅未绑定目录的备份需要）</label><select id="repair-legacy-plan"><option value="">请选择原计划</option></select><div class="row"><button type="button" id="repair-check" disabled>检查备份完整性</button><button type="button" id="repair-restore" disabled>确认恢复到新副本</button></div><p id="repair-scope" role="status" aria-live="polite"></p><p id="repair-copy-path" class="summary-context"></p><label for="repair-existing">已保存的恢复操作</label><select id="repair-existing"><option value="">读取备份后选择已有恢复材料</option></select><button type="button" id="repair-return">查询上次恢复操作</button><button type="button" id="repair-verify" disabled>只读核验这个副本</button><button type="button" id="repair-download" disabled>下载副本核验 JSON</button><iframe id="repair-report" title="恢复副本的只读核验报告" sandbox hidden></iframe></details></section></div></div>
<section id="fix" hidden aria-labelledby="fix-title"><h2 id="fix-title" tabindex="-1">审阅修复计划</h2><pre id="changes"></pre><label><input id="confirm" type="checkbox">我已审阅，应用以上安全修复并保留备份</label><div class="row actions"><button id="apply" type="button" disabled>应用并备份</button><button id="reverify" type="button">重新核验</button></div><p id="receipt"></p></section><footer><p>只检查本机文件，不运行 Skill。</p><details><summary>报告保存位置</summary><p>报告、计划和回执保存在本机私有目录；历史功能启用前的文件仍保留。</p></details></footer></main></div></div><script src="/app.js"></script><script type="module" src="/parallel-inspector.js"></script></body></html>`;
}

export const workbenchStyle = `
#repair-recovery{min-width:0}#repair-recovery select{width:100%;min-height:44px}#repair-report{width:100%;min-height:420px;border:1px solid var(--line);border-radius:8px}#repair-recovery p{overflow-wrap:anywhere}@media(min-width:1100px){#repair-recovery{grid-column:1/-1}}

:root{color-scheme:light;font:14px/1.65 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;color:#242424;background:#fff;--line:#e8e8e4;--muted:#686862;--sidebar:#f6f6f4;--panel:#fafaf9}*{box-sizing:border-box}body{margin:0}a{color:inherit;text-decoration:none}[hidden]{display:none!important}button,input,select,textarea{font:inherit;touch-action:manipulation;max-width:100%}button{min-height:38px;padding:8px 14px;border:1px solid #d4d4ce;border-radius:8px;color:#292929;background:#fff;cursor:pointer;transition:background-color .18s,border-color .18s}button:hover{background:#efefea}button:disabled{opacity:.5;cursor:default}button.primary{background:#292929;border-color:#292929;color:#fff}button.primary:hover{background:#444}.workspace-shell{display:grid;grid-template-columns:244px minmax(0,1fr);min-height:100dvh}.app-sidebar{position:sticky;top:0;display:flex;flex-direction:column;height:100dvh;padding:24px 14px 16px;background:var(--sidebar);border-right:1px solid var(--line)}.app-brand{display:flex;align-items:center;gap:10px;padding:0 9px 18px;font-size:15px;letter-spacing:-.02em}.sidebar-label{padding:0 10px;margin:16px 0 10px;font-size:12px;color:var(--muted)}.task-nav{display:grid;gap:5px}.task-nav button{width:100%;text-align:left;justify-content:flex-start;border-color:transparent;background:transparent;font-size:13px}.task-nav button:hover{background:#edede8}.task-nav button[aria-pressed=true]{background:#e7e7e2;color:#242424;font-weight:500}.sidebar-bottom{display:grid;gap:3px;margin-top:auto;padding:14px 10px 0;border-top:1px solid var(--line);font-size:12px}.sidebar-bottom small{font-size:11px;color:var(--muted)}.workspace-main{min-width:0}.workspace-bar{height:59px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 32px;border-bottom:1px solid var(--line);font-size:13px}.workspace-status{font-size:12px;color:var(--muted)}main{padding:38px 40px;max-width:1120px;margin:auto;min-width:0}.page-heading{margin-bottom:30px}.page-heading h1{margin:0 0 12px;font-size:26px;line-height:1.35;font-weight:600;letter-spacing:-.04em}.page-heading p{margin:0;max-width:650px;color:var(--muted)}section{min-width:0;padding:24px;margin-bottom:22px;border:1px solid var(--line);border-radius:10px;background:#fff}h2{margin:0 0 14px;font-size:18px;font-weight:600;letter-spacing:-.02em}h3{font-size:15px;font-weight:600}.task-steps{font-size:12px;color:var(--muted)}label{display:block;margin:18px 0 8px;font-size:13px}input,select{width:100%;min-width:0;min-height:42px;padding:9px 12px;border:1px solid #d4d4ce;border-radius:8px;background:#fff;color:#242424}input::placeholder{color:var(--muted)}input[type=checkbox],input[type=radio]{width:18px;min-height:18px;accent-color:#292929;vertical-align:middle}input[type=checkbox]{margin-right:8px}.row{display:flex;gap:10px;align-items:center}.row input{flex:1;min-width:0}.row button{white-space:nowrap}.actions{flex-wrap:wrap;margin-top:18px}:focus-visible{outline:2px solid #777772;outline-offset:3px}iframe{width:100%;height:min(70vh,580px);border:1px solid var(--line);border-radius:8px;margin:18px 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.75 ui-monospace,SFMono-Regular,monospace;max-height:440px;overflow:auto;background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:16px}#history-list p,#batch-receipt,#batch-info,p,li,code{overflow-wrap:anywhere}footer{font-size:12px;color:var(--muted);padding:4px 0 16px}footer p{margin:8px 0}summary{cursor:pointer;min-height:36px;padding:6px 0}.operation-status{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:24px}.operation-status button{flex-shrink:0}#status{padding:12px 0;color:var(--muted)}.selection-options{border:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:22px}.selection-options label{display:flex;align-items:flex-start;gap:10px;border:1px solid var(--line);border-radius:8px;padding:15px;margin:0;background:var(--panel)}.selection-options label:has(input:checked){border-color:#999991;background:#f0f0eb}.selection-options input[type=radio]{flex:0 0 18px;margin-top:4px}.selection-options small{display:block;color:var(--muted);font-size:12px}.field-error{color:#a33f3b;font-size:13px}.mode-help{background:var(--panel);padding:12px 14px;border-radius:8px;color:var(--muted)}.result-summary{padding:0;margin:16px 0}.result-summary ul{display:flex;gap:18px;flex-wrap:wrap;padding-left:20px}.result-summary .actions{margin-bottom:16px}.history-comparison{margin-top:24px;padding-top:20px;border-top:1px solid var(--line)}.history-comparison-counts{display:flex;gap:20px;flex-wrap:wrap}.history-comparison-counts div{min-width:100px}.history-comparison-counts dt{font-size:12px;color:var(--muted)}.history-comparison-counts dd{font-size:24px;margin:4px 0}.history-comparison ul{padding-left:20px}#history-list button{margin:4px}#structured-report{max-height:400px}.history-filters{display:grid;grid-template-columns:1fr 1fr;column-gap:16px}.history-filters .actions{grid-column:1/-1}.skip-link{position:fixed;left:10px;top:-80px;z-index:10;padding:10px 14px;background:#fff;border:1px solid var(--line);border-radius:8px}.skip-link:focus{top:10px}
@media(max-width:980px){.workspace-shell{grid-template-columns:218px minmax(0,1fr)}main{padding:30px 26px}.row{flex-wrap:wrap}.row input{flex-basis:100%}}
@media(max-width:720px){.workspace-shell{display:block}.app-sidebar{position:static;height:auto;padding:18px 16px}.app-brand{padding-bottom:0}.sidebar-label,.sidebar-bottom{display:none}.task-nav{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:16px}.task-nav button{text-align:center;padding:8px;min-width:0;line-height:1.4}.workspace-bar{padding:0 20px;height:52px}main{padding:28px 20px}.page-heading h1{font-size:23px}section{padding:18px}.selection-options,.history-filters{grid-template-columns:1fr}.row{flex-wrap:wrap}.row input{flex-basis:100%}.operation-status{align-items:flex-start;flex-direction:column}button,input,select{min-height:44px}input,select{font-size:16px}.actions button{flex:1 1 120px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
/* SkillSync: porcelain surfaces and steel-blue selection. */
:root{background:#eef1f4;color:#263443;--line:#d8dfe5;--muted:#626e7b;--sidebar:#e4e9ef;--panel:#f3f5f7;--accent:#3d5e7b;--accent-deep:#29445d;--accent-soft:#e2eaf1}
body,.workspace-main{background:#eef1f4}.app-sidebar{background:#e4e9ef;border-color:#d0d8e1}.app-brand{color:#243d53}
.sidebar-label{color:#526777;font-size:11px;letter-spacing:.06em}.task-nav button{color:#526273;box-shadow:none}.task-nav button:hover{background:#d9e1e9}.task-nav button[aria-pressed=true]{background:#f7fafc;color:#29445d;box-shadow:0 1px 4px #243d5312,inset 2px 0 #547794;font-weight:550}.sidebar-bottom{color:#526273;border-top-color:#c7d2dc}
.workspace-bar{background:#f8fafb;border-bottom-color:var(--line)}.workspace-status{color:#526b7d;background:transparent;padding:0}.workspace-status::before{content:'';display:inline-block;width:5px;height:5px;background:#597f6b;border-radius:50%;margin-right:7px}
.page-heading{padding:0 0 24px;background:transparent;border:0;border-bottom:1px solid #d0d8e1;border-radius:0}.page-heading h1{color:#243d53;font-weight:550;letter-spacing:-.035em}
#task-single,#task-batch,#task-history,#result,#fix,.operation-reconnect{border-radius:11px;border-color:#d8dfe5;background:#fff;box-shadow:0 1px 2px #243d5305,0 8px 28px #243d5305}h2{color:#29445d;font-size:17px}#task-single>h2,#task-batch>h2,#task-history>h2{border-bottom:1px solid #e6ebef;padding-bottom:16px}
button{border-color:#bfcbd5;background:#fbfcfd;color:#344b5d;box-shadow:inset 0 1px #fff}button:hover{background:#edf2f6;border-color:#8ea4b5}button.primary{background:#3d5e7b;border-color:#3d5e7b;box-shadow:inset 0 1px #ffffff24,0 2px 4px #243d5315}button.primary:hover{background:#29445d;border-color:#29445d}
input,select{border-color:#bcc8d2;background:#fbfcfd;color:#263443;box-shadow:inset 0 1px 2px #243d5305}input[type=radio],input[type=checkbox]{accent-color:#3d5e7b}:focus-visible{outline-color:#547794}
.selection-options label{background:#f8fafb;border-radius:9px}.selection-options label:has(input:checked){background:#edf3f7;border-color:#94abbc;box-shadow:inset 0 1px #fff}.selection-options strong{font-weight:550}.mode-help{background:#f1f5f8;border-left:2px solid #94abbc}.result-summary{padding:16px;background:#f1f5f8;border:1px solid var(--line);border-radius:8px}#result{border-top:2px solid #547794}pre{background:#f5f7f9}.history-comparison{background:#f5f7f9;padding:18px;border:1px solid var(--line);border-radius:8px}.history-comparison-counts dd{color:#29445d;font-weight:550;font-variant-numeric:tabular-nums}
@media(max-width:720px){.page-heading{padding:0 0 20px}.workspace-status{font-size:11px}}

/* A scope-to-evidence workbench, using real summary counts and mounted task controls. */
main{max-width:1240px}.page-heading{padding-bottom:22px;margin-bottom:24px}.workbench-eyebrow{font-size:10px!important;letter-spacing:.14em;margin:0 0 10px!important;color:#526b7c!important}.page-heading h1{font-size:30px;margin-bottom:10px}.task-panel-heading{display:flex;align-items:center;justify-content:space-between;gap:14px;border-bottom:1px solid #e5ebef;padding-bottom:16px;margin-bottom:20px}.task-panel-heading h2{margin:0}.read-only-pill{font-size:11px;white-space:nowrap;padding:5px 10px;border:1px solid #cad7e1;border-radius:20px;color:#3d5e7b;background:#f5f9fb}
#task-single,#task-batch,#task-history,#result,#fix{padding:26px;border-radius:18px;box-shadow:0 2px 3px #243d5306,0 10px 30px #243d5305}h2{font-weight:550}.workbench-journey{display:flex;gap:20px;align-items:center;list-style:none;margin:0 0 24px;padding:0;color:#536777;font-size:11px}.workbench-journey li{display:flex;align-items:center;gap:8px;flex:1}.workbench-journey li:not(:last-child)::after{content:'';height:1px;flex:1;margin-left:4px;background:#dce4ea}.workbench-journey span{display:grid;place-content:center;border:1px solid #cddae4;border-radius:50%;width:25px;height:25px;flex-shrink:0;font-size:10px;color:#3d5e7b;background:#f4f8fb}
.selection-options{gap:14px}.selection-options label{position:relative;padding:20px 16px;min-height:104px;border-radius:13px;background:#f7f9fb;transition:border-color .18s,background-color .18s}.selection-options label:has(input:checked){background:#edf3f8;border-color:#6f91ab;box-shadow:inset 3px 0 #547794}.selection-options strong{display:block;font-size:14px;font-weight:550;margin-bottom:6px}.selection-options small{line-height:1.7}.selection-options legend{font-size:12px;color:#536777;padding-bottom:12px}.mode-help{font-size:12px;line-height:1.75;background:#f4f7f9}.row.actions{gap:10px}#verify{min-width:150px;border-radius:9px;min-height:44px}.row input{min-height:46px}.operation-reconnect{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:18px;padding:14px 18px;background:#f5f8fa;border:1px dashed #c7d5df;border-radius:12px;margin-bottom:10px;box-shadow:none}.operation-reconnect h2{font-size:12px;margin:0;color:#50697c}.operation-reconnect p{font-size:12px;margin:0;color:#536777}.operation-reconnect button{font-size:11px;min-height:34px;padding:5px 10px}.operation-status{margin-bottom:18px}.operation-status p{font-size:12px}.operation-status button{font-size:11px;min-height:34px}
#result>h2{margin-bottom:22px}#task-summary{padding:0;border:0;background:transparent}#summary-title{font-size:23px;line-height:1.5;letter-spacing:-.025em;margin:0 0 10px;font-weight:550;color:#29445d}#summary-next{font-size:13px;color:#626e7b;line-height:1.8;max-width:70ch}#summary-counts{padding:0;list-style:none}#summary-counts li{min-width:0;background:#f6f9fb}#summary-counts span{display:block;font-size:11px;color:#536777}#summary-counts strong{display:block;font-weight:500;font-size:29px;line-height:1.4;letter-spacing:-.03em;font-variant-numeric:tabular-nums}#result>button{margin:4px 6px 12px 0;font-size:12px}#comparison{font-size:12px}#report{border-radius:12px;background:#f4f7f9}
.history-workspace{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(270px,.85fr);gap:24px;align-items:start}.history-browser{min-width:0}.history-comparison{margin:0;position:sticky;top:20px;padding:20px;border-radius:13px;background:#f3f7fa}.history-comparison>h3{margin-top:0}.history-comparison p{font-size:12px;color:#657886}.history-comparison-counts{gap:14px}.history-filters{background:#f6f8fa;padding:16px;border:1px solid #dce4ea;border-radius:12px}.history-filters label:first-child{margin-top:0}#history-list>p{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:16px;border:1px solid #dce4ea;border-radius:12px;background:#fff}#history-list>p>span{flex-basis:100%;font-size:12px;line-height:1.8}#history-list button{margin:0;font-size:11px;min-height:34px;padding:5px 9px}#history-info{font-size:12px;color:#657886}
@media(max-width:1000px){.history-workspace{grid-template-columns:minmax(0,1fr)}.history-comparison{position:static}}@media(max-width:720px){#task-single,#task-batch,#task-history,#result,#fix{padding:18px;border-radius:14px}.page-heading h1{font-size:26px}.workbench-journey{gap:8px;font-size:10px}.workbench-journey li{gap:5px;line-height:1.5}.workbench-journey span{width:22px;height:22px}.workbench-journey li:not(:last-child)::after{display:none}.selection-options{grid-template-columns:minmax(0,1fr)}.selection-options label{min-height:88px;padding:17px 14px}.operation-reconnect{grid-template-columns:minmax(0,1fr);gap:8px}.operation-reconnect button{justify-self:start;min-height:44px}#summary-counts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#summary-counts li{padding:13px}#summary-counts strong{font-size:26px}.read-only-pill{font-size:10px}#history-list button{min-height:44px}}


/* Reading order: scope, outcome, then full evidence. */
.summary-context{font:13px/1.65 ui-monospace,monospace;color:var(--muted);overflow-wrap:anywhere;white-space:pre-line;margin:0 0 12px}
#summary-scope{font-size:14px;line-height:1.65;margin:8px 0}
#summary-counts:empty{display:none}
#summary-counts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:16px 0}
#summary-counts li{padding:12px;border:0;border-radius:8px}
#task-summary .actions button{min-height:44px}
@media(max-width:720px){#result-title{scroll-margin-top:144px}}
@media(max-width:480px){
 #summary-counts li{padding:8px 4px;text-align:center}
 #summary-counts li span{font-size:12px}
 #summary-title{font-size:20px}
 #task-summary .actions button{flex:1 1 100%}
}
#task-summary[data-attention=true] #summary-title{color:#825617}
#workspace .page-heading{display:flex;align-items:baseline;flex-wrap:wrap;gap:8px 16px;border:0;padding:0;margin:0 0 24px}
#workspace .page-heading h1{font-size:25px;margin:0}
#workspace .page-heading .workbench-guide{margin:0 0 0 auto;min-width:0}
#workspace .page-heading .workbench-guide[open]{flex-basis:100%}
#workspace .page-heading summary{font-weight:500}
#workspace .workbench-journey li:after{display:none}
.check-side{min-width:0;display:flex;flex-direction:column;gap:16px}
.check-side #result{order:-1}
.check-side .operation-status,.check-side .operation-reconnect,.check-side #result{margin:0}
.check-side .operation-reconnect{background:var(--panel);border:0;gap:8px 16px;padding:16px 24px;grid-template-columns:minmax(0,1fr) auto}
.check-side .operation-reconnect h2{font-size:15px;margin:0;grid-column:1}
.check-side .operation-reconnect button{grid-column:2;grid-row:1/span 2}
.check-side .operation-reconnect p{margin:0;font-size:13px;line-height:1.65}
.check-side .operation-status{padding:0 8px}
.check-tools{background:var(--panel);border-radius:12px;padding:20px 24px 12px}
.check-tools h2{font-size:15px;margin:0 0 8px}
.check-tools>section,.check-tools details,.check-tools .workbench-guide{background:transparent;border:0;box-shadow:none;margin:0;padding:0}
.check-tools summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;color:inherit;cursor:pointer;font-size:14px;font-weight:500;list-style:none}
.check-tools summary::-webkit-details-marker{display:none}
.check-tools summary::after{content:"";width:6px;height:6px;flex:none;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(-45deg);margin-inline:8px 4px}
.check-tools details[open]>summary::after{transform:rotate(45deg)}
.check-tools summary:hover{color:var(--accent-deep)}
.check-tools details[open]{padding-bottom:16px}
.check-tools label,.check-tools input{min-width:0;max-width:100%}
@media(min-width:1100px){
 main{display:grid;grid-template-columns:minmax(0,1.16fr) minmax(0,1fr);gap:0 24px;align-items:start}
 .page-heading,#task-batch,#task-history,footer,.check-side{grid-column:1/-1}
 #task-single:not([hidden])+.check-side{grid-column:2;grid-row:2/span 2}
 #fix{grid-column:1}
 #report{min-height:420px}
 .selection-options{grid-template-columns:1fr}
}
@media(max-width:1099px){.check-side{margin:16px 0}.check-side #result{order:0}}
@media(max-width:720px){
 #workspace .page-heading .workbench-guide{margin:0;flex-basis:100%}
 .check-side .operation-reconnect{padding:16px;grid-template-columns:1fr}
 .check-side .operation-reconnect button{grid-column:auto;grid-row:auto}
 .check-tools{padding:16px}
}
@media(max-width:720px){.app-sidebar{position:sticky;top:0;z-index:10;padding:12px 18px}.app-brand{padding-bottom:10px}.task-nav{margin-top:0}.sidebar-label{display:none}.task-nav button{font-size:12px}#result-title,#selection,#fix-title{scroll-margin-top:150px}}

:root{--muted:#526576}
.workbench-guide{margin-top:18px;padding:0 16px;border:1px solid var(--line);border-radius:7px;background:#fff}.workbench-guide>summary{cursor:pointer;font-size:13px;font-weight:550;padding:12px 0;color:#29445d}.workbench-guide ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;padding:0 0 0 20px;margin:12px 0 18px}.workbench-guide li{min-width:0;font-size:12px}.workbench-guide li p{font-size:12px;line-height:1.8}.workbench-guide button{font-size:12px;margin-top:10px}@media(max-width:900px){.workbench-guide ol{grid-template-columns:1fr;gap:16px}.workbench-guide button{min-height:44px}}

.workspace-path{display:flex;align-items:center;gap:10px}.workspace-path>span{color:var(--muted)}.workspace-path strong{font-weight:600}
.task-nav button[aria-pressed=true]{box-shadow:inset 3px 0 #385870;background:#fff;color:#243d53}

html[data-navigation=collapsed] .workspace-shell{grid-template-columns:minmax(0,1fr)}
#toggle-navigation{font:inherit;min-height:34px;padding:4px 9px}
@media(max-width:480px){.workspace-bar{padding:0 12px;gap:4px}.workspace-bar .workspace-status{display:none}.workspace-path{gap:7px}}

.workspace-main .page-heading h1{font-size:clamp(24px,3vw,34px);letter-spacing:-.025em}
.workspace-main .page-heading p{max-width:46em;line-height:1.8}
.workspace-main .selection-options{gap:12px}
.workspace-main .selection-options label{padding:16px;border-radius:12px}
.workspace-main .selection-options label:has(input:checked){border-color:var(--accent);box-shadow:inset 3px 0 var(--accent)}
.workspace-main .result-summary{padding:20px;border-radius:12px;line-height:1.8}
@media(max-width:720px){.workspace-main .selection-options label{padding:12px}}
@media(prefers-color-scheme:dark){
 :root{color-scheme:dark;--line:#354350;--sidebar:#17212b;--muted:#b4c1cd;--panel:#18232e;--accent:#9bc3e7;--accent-deep:#d2e6fa;--accent-soft:#21394d}
 :root,body,.workspace-main{background:#111920;color:#e0e8ee}
 .app-sidebar,.workspace-bar,.workbench-guide,.history-comparison,section,details,pre,#task-single,#task-batch,#task-history,#result,#fix,.operation-reconnect{color:inherit;background:var(--panel);border-color:var(--line);box-shadow:none}
 .app-brand,.page-heading h1,h2,#summary-title,.selection-options strong,.workspace-path strong{color:var(--accent-deep)}
 .page-heading p,.sidebar-label,.workspace-status,.sidebar-bottom,.workbench-journey li,.task-nav button,#summary-next,.mode-help,.selection-options small,label,summary,small{color:var(--muted)}
 .page-heading,.task-panel-heading{border-color:var(--line)}
 .mode-help{background:var(--accent-soft);color:var(--accent-deep)}
 .operation-reconnect h2,.operation-reconnect p,.selection-options legend,.history-comparison p{color:var(--muted)}
 .workbench-guide>summary{color:var(--accent-deep)}
 .history-filters,#history-list>p{background:var(--panel);border-color:var(--line)}
 .workbench-eyebrow{color:var(--accent)!important}
 button,input,select,.selection-options label,.workspace-main .selection-options label,#summary-counts li,#summary-counts li:first-child{color:#dae6ef;background:#202f3c;border-color:#415365;box-shadow:none}
 button:hover,.task-nav button:hover,.task-nav button[aria-pressed=true],.workspace-main .selection-options label:has(input:checked){background:#263f55;color:#f3f8ff;border-color:#698aaa}
 button.primary{background:#356189;color:white;border-color:#5079a0}
 .field-error,#task-summary[data-attention=true] #summary-title{color:#ffcb8c}
 .read-only-pill,.workbench-journey li span{background:#243c50;color:#c7e1f7}
 #summary-counts span,#summary-counts li:first-child span{color:var(--muted)}
 :focus-visible{outline-color:var(--accent)}
}


/* Align history metadata while keeping manual comparison and export accessible. */
.workspace-shell .workspace-main{max-width:1400px}
.workspace-main :is(#task-single,#task-batch,#task-history,#result,#fix){box-shadow:none;border:0;border-radius:12px;padding:clamp(16px,2vw,28px)}
.workspace-shell .app-sidebar{border-right:0}
.workspace-main h2{font-size:19px;font-weight:600;letter-spacing:-.02em}
.workspace-main .selection-options label{box-shadow:none;border-radius:10px;padding:16px}
.workspace-main .selection-options label:has(input:checked){background:var(--accent-soft);color:var(--accent-deep);box-shadow:none}
.workspace-main .archive-note{color:var(--muted);margin:6px 0 24px;font-size:14px}
#task-history .history-filters{border:0;border-radius:10px;gap:12px;padding:14px}
#task-history .history-comparison{background:var(--panel);border:0;border-radius:12px}
#task-history #history-list>p{display:flex;align-items:center;gap:4px 8px;flex-wrap:wrap;margin:0;background:transparent;padding:14px 12px;border:0;border-radius:8px}
#task-history #history-list>p:is(:focus-within,:hover){background:var(--panel)}
#task-history #history-list>p>span{color:inherit;font-weight:550;flex:1 1 100%;font-size:15px;display:flex;gap:8px;justify-content:space-between;align-items:baseline;flex-wrap:wrap;overflow-wrap:anywhere}
#history-list time{font-size:12px;font-weight:400;font-variant-numeric:tabular-nums;color:var(--muted)}
#task-history #history-list button{padding:8px 10px;border:0;background:transparent;color:var(--accent-deep);font-size:13px;border-radius:7px;min-height:38px}
#task-history #history-list button:is(:hover,:focus-visible,.previous-check){background:var(--accent-soft)}
#task-history #history-list .previous-check{margin-left:auto;font-weight:600}
#history-compare-title:focus{outline-offset:4px}
@media(max-width:720px){#task-history #history-list button{min-height:44px}#task-history #history-list>p{padding-inline:0}}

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
 $('fix').hidden=!fixAvailable||activeTask!=='single';$('repair-recovery').hidden=activeTask!=='single';
}
const taskKeys=['single','batch','history'];
$('toggle-navigation').onclick=()=>{
 const sidebar=$('task-navigation');sidebar.hidden=!sidebar.hidden;
 document.documentElement.dataset.navigation=sidebar.hidden?'collapsed':'open';
 $('toggle-navigation').setAttribute('aria-expanded',String(!sidebar.hidden));
 $('toggle-navigation').textContent=sidebar.hidden?'展开导航':'收起导航';
};
function taskFromAddress(){
 const key=location.hash.slice(1);
 return taskKeys.includes(key)?key:'single';
}
function setTask(task, updateAddress=true, moveFocus=true){
 if(activeTask==='history'&&task!=='history')clearHistoryComparison();
 if(updateAddress&&task!==activeTask)history.pushState(null,'','#'+task);
 activeTask=task;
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
async function api(action, body = {}, signal) {
 const id=trackedActions.has(action)?crypto.randomUUID():null;
 if(id){ownedOperationId=id;ownedOperationKind=action;renderLocks();}
 try{
  let response;try{response=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json','X-SkillSync-Client':nonce},body:JSON.stringify(id?{...body,operationId:id}:body),signal});}
  catch{throw new Error('无法连接本机服务，请确认核验台已启动后重试。');}
  let data;try{data=await response.json();}catch{throw new Error('服务响应不完整，请重新打开核验台后重试。');}
  if(response.status===403)throw new Error('核验台会话已失效，请重新打开页面后重试。');
  if(!response.ok)throw new Error(data.error||'请求未完成，请重试。');
  if(id&&(operationDisposed||ownedOperationId!==id))throw new Error('页面状态已改变，旧操作回应仅保留在历史，不恢复处理权限。');
  if(id&&data.operationId!==id)throw new Error('操作回应编号未能核对，请先查看后台状态和历史，原文件未重试。');
  return data;
 }finally{if(id&&ownedOperationId===id){ownedOperationId=null;ownedOperationKind=null;renderLocks();}}
}

// Keep one bounded report string and one fresh opaque browsing context.
let reportHtml='';
function mountReport(){
 const frame=document.createElement('iframe');frame.id='report';frame.title='核验报告';frame.setAttribute('sandbox','');
 frame.srcdoc=reportHtml;$('report').replaceWith(frame);
}
function showReport(html){reportHtml=html.replaceAll('href="#','href="about:srcdoc#');if(!$('result').hidden)mountReport();}
function clearReport(){ $('structured-report').textContent='打开一份已保存的核验记录后查看。';$('structured-details').open=false;summaryCanPlan=false;if(!reportHtml)return;reportHtml='';$('report').srcdoc='';}
function status(text){ $('status').textContent = text; }
function renderLocks(){const value=localBusy||checkingOperation||Boolean(observedOperation)||Boolean(ownedOperationId),applying=localApplying; busy=value;syncRepairLocks();installedLocks(); ['guide-single','guide-batch','guide-history','verify','plan','result-recheck','result-details','mode-skill','mode-artifacts','reverify','choose','choose-contract','root','contract','kind','delivery','history-refresh','batch-plan','batch-preview','batch-recover','batch-output','batch-previous','batch-retry','batch-package','batch-digest','batch-open','choose-batch-plan','choose-batch-package'].forEach(id => $(id).disabled=value); $('batch-run').disabled=value||!batchReady; document.querySelectorAll('.history-open').forEach(button=>button.disabled=value||historyLoading); ['history-query','history-kind','history-exit','history-filter','history-clear','history-refresh'].forEach(id=>$(id).disabled=value||historyLoading); $('history-prev').disabled=value||historyLoading||historyOffset===0; $('history-next').disabled=value||historyLoading||historyOffset+12>=historyTotal; $('export-summary').disabled=value||!historyId;$('export-json').disabled=value||!historyId;$('load-example').disabled=value; $('cancel').disabled=checkingOperation||!(observedOperation?.cancellable||ownedOperationId&&['verify','plan','batch/run','repair/restore','repair/verify'].includes(ownedOperationKind)&&!applying); $('confirm').disabled=value||!planId; $('apply').disabled=value || !$('confirm').checked || !planId; $('plan').disabled=value||!selected||!summaryCanPlan; syncHistoryCompareControls(); document.querySelectorAll('.history-compare-pick').forEach(button=>button.disabled=value||historyLoading); }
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
function invalidate(){clearRepair(); $('structured-report').textContent='尚未核验';$('export-json').disabled=true; $('plan').disabled=true;$('plan').hidden=true;fieldError('root','');fieldError('contract','');selected=null; planId=null; baselineId=null; historyId=null; $('comparison').textContent=''; $('export-summary').disabled=true; hideResult(); setFix(false); $('confirm').checked=false; clearReport(); status('目录或模式已更改，请重新核验'); }
['root','contract'].forEach(id=>$(id).addEventListener('input',()=>{invalidate();syncMode();}));
['kind','delivery'].forEach(id=>$(id).addEventListener('change',()=>{invalidate();syncMode();}));
function syncMode(){const artifacts=$('kind').value==='artifacts';$('mode-skill').checked=!artifacts;$('mode-artifacts').checked=artifacts;$('contract-fields').hidden=!artifacts;$('root-label').textContent=artifacts?'交付目录':'要检查的目录';$('root').placeholder=artifacts?'/project/artifacts…':'/project/my-skill…';$('mode-help').textContent=artifacts?'需要交付目录和验收清单（YAML / JSON）。如使用 SkillTape 交付，请勾选 delivery.json 模式。':'首次使用建议选择直接包含 SKILL.md 的目录。这里只检查文件，不运行 Skill。';}
for(const [id,kind] of [['mode-skill','skill'],['mode-artifacts','artifacts']])$(id).onchange=()=>{if($(id).checked){$('kind').value=kind;invalidate();syncMode();}};
function fieldError(id,message){$(id+'-error').textContent=message;$(id).setAttribute('aria-invalid',String(Boolean(message)));if(message)$(id).focus();}
function validateInputs(){fieldError('root','');fieldError('contract','');if(!$('root').value.trim()){fieldError('root',$('kind').value==='artifacts'?'请选择或填写交付目录。':'请选择或填写 Skill 目录。');return false;}if($('kind').value==='artifacts'&&!$('contract').value.trim()){fieldError('contract','交付验收需要一份 YAML 或 JSON 清单，请选择清单文件。');return false;}return true;}
function showTaskSummary(value){
 const artifacts=$('kind').value==='artifacts';
 const scope=(artifacts?'交付目录':'技能目录')+' · '+$('root').value;
 $('summary-context').textContent=scope+(artifacts?'\\n验收清单 · '+$('contract').value:'');
 $('summary-scope').textContent=value?.readOnly?'这是当时的报告。要了解现在的文件，请重新核验。'
   :artifacts?'只核对清单中列出的文件和数据。':'本次只检查文件，未运行技能。使用前请核对来源和所需权限。';
 const counts=value?.counts||[];
 const attention=counts.some(c=>['阻断问题','建议核对','尚未确认','问题定位','未完成对账'].includes(c.label)&&c.count>0);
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
async function verify(recheck=false){ if(busy||!validateInputs())return;clearPlan();hideResult();clearReport();selected=null;$('plan').hidden=true;lock(true); status(recheck?'正在重新核验…':'正在核验…'); try {
 if(!recheck){ await api('select',{path:$('root').value,kind:$('kind').value,contract:$('contract').value,delivery:$('delivery').checked,...(baselineId?{baselineId}:{})}); planId=null; setFix(false); $('confirm').checked=false; }
 const data=await api('verify'); selected=true; historyId=data.historyId; baselineId=data.baselineId; planId=null; $('confirm').checked=false; setFix(false); showComparison(data.comparison); await loadHistory(true); revealResult('single'); showReport(data.html); showTaskSummary(data.summary); status((recheck?'重新核验完成':'核验完成')+' · '+data.status); if(recheck) $('receipt').textContent='最新核验：'+data.status;
 }catch(e){status(e.message);}finally{lock(false);} }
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
 $('history-compare-cancel').hidden=!historyCompareLoading;
}
function clearHistoryComparison(){
 historyCompareController?.abort();historyCompareController=null;historyCompareSerial++;historyCompareLoading=false;
 $('history-compare-info').textContent='';$('history-compare-result').replaceChildren();$('history-compare-result').hidden=true;syncHistoryCompareControls();
}
const historyReasons={'not-verification':'只比较已存核验报告，计划或应用回执不能替代核验结果。','selection-changed':'两份记录的目录或核验方式不同，不能按同一范围对照。','declared-targets-changed':'两份报告声明的核验目标不同。','incomplete-evidence':'证据不完整或达到容量上限，没有生成零变化结论。','invalid-evidence':'历史报告结构或记录关联无效，原材料保留。','contract-changed':'契约摘要缺失或不同，不能按相同声明对照。','check-declarations-changed':'两份交付报告声明的检查项不同。'};
const historyChangeLabels={added:'新增',ongoing:'仍存在',resolved:'较晚记录未出现',changed:'同类证据变化',improved:'记录检查改善',regressed:'记录检查回退'};
function renderHistoryComparison(data,before,after){
 if(!data||data.schema!=='skillsync.history-comparison/v1'||data.before?.id!==before||data.after?.id!==after||data.readOnly!==true||data.execution!=='not-run'||data.provenance!=='not-authenticated'||!['skill','artifacts'].includes(data.kind))throw new Error('历史对照响应不完整，请重新选择两份记录。');
 if(data.status==='unavailable'){$('history-compare-info').textContent='历史记录不可比较：'+(historyReasons[data.reason]||'材料无法完整比较，请检查两份原记录。');return;}
 const keys=data.kind==='skill'?['added','ongoing','resolved','changed']:['added','ongoing','resolved'];
 if(data.status!=='compared'||!data.counts||!keys.every(key=>Number.isSafeInteger(data.counts[key])&&data.counts[key]>=0&&data.counts[key]<=256)||!Array.isArray(data.details)||data.details.length>32||!Number.isSafeInteger(data.detailsTotal)||data.detailsTotal<0||data.detailsTotal>512||data.details.length!==Math.min(data.detailsTotal,32)||data.detailsTruncated!==(data.detailsTotal>data.details.length)||data.details.some(row=>!row||typeof row.code!=='string'||row.code.length>128||!/^[A-Za-z0-9][A-Za-z0-9._:-]*$/.test(row.code)||!Object.hasOwn(historyChangeLabels,row.change)||!Number.isSafeInteger(row.count)||row.count<1||row.count>256))throw new Error('历史对照响应不完整，请重新选择两份记录。');
 const result=$('history-compare-result'),summary=document.createElement('dl');summary.className='history-comparison-counts';
 for(const key of keys){const row=document.createElement('div'),name=document.createElement('dt'),value=document.createElement('dd');name.textContent=historyChangeLabels[key];value.textContent=String(data.counts[key]);row.append(name,value);summary.append(row);}result.append(summary);
 if(data.details.length){const list=document.createElement('ul');for(const item of data.details){const row=document.createElement('li'),code=document.createElement('code'),text=document.createElement('span');code.textContent=item.code;text.textContent=' · '+historyChangeLabels[item.change]+' · '+item.count;row.append(code,text);list.append(row);}result.append(list);}
 if(data.detailsTruncated){const note=document.createElement('p');note.textContent='显示 '+data.details.length+'/'+data.detailsTotal+' 类明细，汇总仍覆盖已接受的完整范围。';result.append(note);}
 result.hidden=false;$('history-compare-info').textContent='历史证据对照已完成；没有重新核验当前目录。';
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
$('history-compare-cancel').onclick=()=>{clearHistoryComparison();$('history-compare-info').textContent='已取消历史对照，原记录未改变。';};
for(const name of ['before','after']){const field=$('history-compare-'+name);field.addEventListener('input',clearHistoryComparison);field.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();$('history-compare').click();}});}

function showComparison(value){ $('comparison').textContent=!value?'此次结果可作为后续复查基线。':value.status==='compared'?'与基线相比：新增 '+value.added+' · 仍然存在 '+value.ongoing+' · 证据变化 '+(value.changed||0)+' · 本次不再出现 '+value.resolved:'基线无法比较：范围已变化或证据不完整。'; }
function showHistoryFilters(){ $('history-query').value=historyFilters.query; $('history-kind').value=historyFilters.kind||''; $('history-exit').value=historyFilters.exitCode===undefined?'':String(historyFilters.exitCode); }
async function loadHistory(newest=false, filters=historyFilters, offset=newest?0:historyOffset){
 if(historyLoading){if(newest)historyRefreshQueued=true;return;}historyLoading=true;renderLocks();
 try{
 const data=await api('history',{offset,...filters});
 // Validate the whole response before replacing rows or advancing the pagination controls.
 if(!data || data.offset!==offset || !Number.isSafeInteger(data.total) || data.total<0 ||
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
 $('history-info').textContent=data.total+' 条匹配记录 · 保存文件 '+data.capacity.files+'/'+data.capacity.maxFiles+(data.unavailable?' · '+data.unavailable+' 份材料未完成或无法读取（已保留，不计完成记录）':'');
 $('history-prev').disabled=busy||historyOffset===0;$('history-next').disabled=busy||historyOffset+12>=historyTotal;
 }catch(e){$('history-info').textContent='历史暂不可用，保留上次结果与筛选条件，原文件未删除。';showHistoryFilters();}finally{historyLoading=false;renderLocks();if(historyRefreshQueued){historyRefreshQueued=false;await loadHistory(true);}}
}
$('history-refresh').onclick=()=>loadHistory(true);
$('history-prev').onclick=()=>{if(historyLoading)return;return loadHistory(false,historyFilters,Math.max(0,historyOffset-12));};
$('history-next').onclick=()=>{if(historyLoading)return;return loadHistory(false,historyFilters,historyOffset+12);};
$('history-filter').onclick=()=>{if(historyLoading||busy)return;const filters={query:$('history-query').value.trim(),...($('history-kind').value?{kind:$('history-kind').value}:{}),...($('history-exit').value!==''?{exitCode:Number($('history-exit').value)}:{})};return loadHistory(true,filters);};
$('history-clear').onclick=()=>{if(historyLoading||busy)return;return loadHistory(true,{query:''});};
$('history-query').addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();$('history-filter').click();}});

$('load-example').onclick=async()=>{if(busy)return;lock(true,true);try{const data=await api('example');$('root').value=data.path;$('kind').value='skill';invalidate();syncMode();status('示例目录已填入。点击核验目录查看结果；不会执行 Skill。');}catch(e){status(e.message);}finally{lock(false);}};
async function readStructured(){if(!historyId)throw new Error('请先完成核验或打开历史记录。');return api('history/json',{id:historyId});}
$('structured-details').addEventListener('toggle',async()=>{if(!$('structured-details').open||busy)return;try{$('structured-report').textContent='正在读取已存证据…';const data=await readStructured();$('structured-report').textContent=JSON.stringify(data,null,2);}catch(e){$('structured-report').textContent=e.message;}});
$('export-json').onclick=async()=>{if(busy)return;lock(true,true);try{const data=await readStructured();const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='skillsync-evidence.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('已导出已存核验，没有重新执行。');}catch(e){status(e.message);}finally{lock(false);}};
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
setTask(taskFromAddress(),false,false);
renderLocks();
loadHistory();
void checkOperation();
`;
