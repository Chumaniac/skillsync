import { missingFields, suggestions } from "../src/domain/document-fields";
import { documentLocation, parseSkillDocument, type ParseSkillDocumentResult } from "../src/domain/frontmatter";

import { compareReviews, reviewBatch, readBackup, writeBackup, batchChecklist, byteLimit, copyName, editedMarkdown, nameSuggestion, nameIssue, nextProblem, readBatch, type DocumentState } from "./document";

function repairInstruction(failure: Extract<ParseSkillDocumentResult, {ok: false}>): string {
  switch (failure.kind) {
    case "opening": return "第一行需要单独写 ---。下一行开始填写技能名称和用途说明。";
    case "closing": return "在必填项与正文之间，另起一行写 ---。";
    case "mapping": return "每行写一个字段，例如 name: inventory-check。";
    case "yaml":
      switch (failure.yamlCode) {
        case "DUPLICATE_KEY": return "同一项重复填写了。请合并内容，只保留一行。";
        case "TAB_AS_INDENT":
        case "BAD_INDENT": return "请用空格缩进，同级字段对齐。";
        case "MISSING_CHAR": return "请检查附近是否少了引号、冒号或括号。";
        case "BAD_DQ_ESCAPE": return "请检查双引号内的反斜杠，或改用单引号。";
        default: return "请检查附近的冒号、引号和缩进。";
      }
  }
}
const showPageError = () => { document.querySelector<HTMLElement>("#page-error")!.hidden = false; };
window.addEventListener("error", showPageError);
window.addEventListener("unhandledrejection", showPageError);
const input = document.querySelector<HTMLTextAreaElement>("#source")!;
const position = document.querySelector<HTMLElement>("#position")!;
const lineCount = document.querySelector<HTMLElement>("#line-count")!;
let lines = 1;
function countLines() {
  const text = input.value;
  lines = 1;
  for (let i = text.indexOf("\n"); i !== -1; i = text.indexOf("\n", i + 1)) lines++;
  const label = lines + " 行";
  if (lineCount.textContent !== label) lineCount.textContent = label;
}
for (const id of ["to-start", "to-end"]) {
  document.getElementById(id)!.addEventListener("click", () => {
    const end = id === "to-end";
    const offset = end ? input.value.length : 0;
    input.focus();
    input.setSelectionRange(offset, offset);
    input.scrollTop = end ? input.scrollHeight : 0;
    showPosition();
  });
}
function showPosition() {
  const {line, column} = documentLocation(input.value, input.selectionStart);
  const label = `第 ${line} 行，第 ${column} 列`;
  if (position.textContent !== label) position.textContent = label;
}
input.addEventListener("selectionchange", showPosition);
const status = document.querySelector<HTMLElement>("#status")!;
const message = document.querySelector<HTMLElement>("#message")!;
const problemLine = document.querySelector<HTMLElement>("#problem-line")!;
const locate = document.querySelector<HTMLButtonElement>("#locate")!;
let errorLocation: {start: number; end: number; line: number; column: number} | undefined;
const panel = document.querySelector<HTMLElement>(".result-panel")!;
const save = document.querySelector<HTMLButtonElement>("#save-file")!;
const open = document.querySelector<HTMLButtonElement>("#open-file")!;
const picker = document.querySelector<HTMLInputElement>("#picker")!;
const notice = document.querySelector<HTMLElement>("#notice")!;
const filename = document.querySelector<HTMLElement>("#filename")!;
let clean = "";
let original = "";
const batch = document.querySelector<HTMLSelectElement>("#batch")!;
let docs: Awaited<ReturnType<typeof readBatch>> = [];
let selected = 0;
let states: DocumentState[] = [];
let initialReview: DocumentState[] = [];
let baseline: DocumentState[] = [];
const compareButton = document.querySelector<HTMLButtonElement>("#compare-batch")!;
const changes = document.querySelector<HTMLElement>("#batch-changes")!;
const deltaRows = document.querySelector<HTMLElement>("#delta-rows")!;
const resetBaseline = document.querySelector<HTMLButtonElement>("#reset-baseline")!;
const prevButton = document.querySelector<HTMLButtonElement>("#prev-problem")!;
const nextButton = document.querySelector<HTMLButtonElement>("#next-problem")!;
const summary = document.querySelector<HTMLElement>("#batch-summary")!;
// Batches hold at most eight documents. Index keys distinguish files with identical names.
const drafts = new Map<number, string>();
const positions = new Map<number, {
  start: number; end: number; direction: HTMLTextAreaElement["selectionDirection"]; top: number; left: number;
}>();
const backupDraft = document.querySelector<HTMLButtonElement>("#backup-draft")!;
const nextDraft = document.querySelector<HTMLButtonElement>("#next-draft")!;
function beforeLeave(event: BeforeUnloadEvent) {
  event.preventDefault();
  event.returnValue = "";
}
const stateLabels = {valid:"通过", advice:"建议调整", error:"需修改", idle:"待检查"};
const queue = document.querySelector<HTMLElement>("#issue-queue")!;
const lineError = document.querySelector<HTMLButtonElement>("#line-error")!;
lineError.onclick = () => errorLocation ? locate.click() : input.focus();
const addHeader = document.querySelector<HTMLButtonElement>("#insert-header")!;
const undoHeader = document.querySelector<HTMLButtonElement>("#undo-header")!;
let previousText: string | undefined;
let problemLines: (number | undefined)[] = [];
const queueToggle = document.querySelector<HTMLButtonElement>("#show-queue")!;
const narrowQueue = window.matchMedia("(max-width: 800px)");
const exampleToggle = document.querySelector<HTMLButtonElement>("#toggle-examples")!;
const commands = exampleToggle.parentElement!;
function showExamples(open: boolean) {
  exampleToggle.setAttribute("aria-expanded",String(open));
  exampleToggle.textContent = open ? "收起示例" : "新建与示例";
}
exampleToggle.onclick = () => showExamples(exampleToggle.getAttribute("aria-expanded") !== "true");
function compactQueue(compact: boolean) {
  batch.parentElement!.toggleAttribute("data-compact", compact);
  queueToggle.setAttribute("aria-expanded", String(!compact));
  queueToggle.textContent = compact ? "待处理与备份" : "收起列表";
}
queueToggle.onclick = () => {
  compactQueue(queueToggle.getAttribute("aria-expanded") === "true");
  queue.querySelector('[aria-pressed="true"]:not([hidden])')?.scrollIntoView({block:"nearest",inline:"nearest"});
};
narrowQueue.addEventListener("change", () => compactQueue(false));
const track = document.querySelector<HTMLElement>("#batch-track")!;
function buildQueue() {
  compactQueue(false);
  track.replaceChildren(...states.map((_, index) => {
    const step = document.createElement("button");
    step.type = "button";
    step.textContent = String(index + 1);
    step.addEventListener("click", () => {
      if (importing) return;
      selectDocument(index);
      if (panel.dataset.state === "error") revealIssue();
      else {
        if (narrowQueue.matches) compactQueue(true);
        input.focus({preventScroll:true});
        input.scrollIntoView({block:"nearest"});
      }
    });
    return step;
  }));
  queue.replaceChildren(...states.map((_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.append(document.createElement("span"), document.createElement("small"));
    button.firstElementChild!.textContent = (index + 1) + " · " + docs[index]!.name;
    button.addEventListener("click", () => {
      if (importing) return;
      selectDocument(index);
      revealIssue();
    });
    return button;
  }));
}
function updateQueue() {
  problemLines[selected] = errorLocation?.line;
  states.forEach((state, index) => {
    const step = track.children[index] as HTMLButtonElement;
    const description = (index + 1) + " · " + docs[index]!.name + " · " + stateLabels[state] + (drafts.has(index) ? " · 修改未下载" : "");
    if (step.title !== description) {
      step.title = description;
      step.setAttribute("aria-label", description);
      step.dataset.state = state;
      step.toggleAttribute("data-draft", drafts.has(index));
    }
    const option = batch.options[index]!;
    const labelText = (index+1)+" · "+(drafts.has(index)?"未下载 · ":"")+stateLabels[state]+" · "+docs[index]!.name;
    if (option.text !== labelText) option.text = labelText;
    step.setAttribute("aria-pressed", String(index === selected));
    const badge = state === "error" ? "!" : state === "valid" ? "✓" : state === "advice" ? "?" : "·";
    if (step.dataset.badge !== badge) step.dataset.badge = badge;
    const button = queue.children[index] as HTMLButtonElement;
    button.hidden = state === "valid";
    button.setAttribute("aria-pressed", String(index === selected));
    const line = problemLines[index];
    const label = stateLabels[state] + (line ? " · 第 " + line + " 行" : "");
    if (button.lastElementChild!.textContent !== label) button.lastElementChild!.textContent = label;
  });
  queue.hidden = states.every(state=>state==="valid");
}
function revealIssue() {
  if (errorLocation) locate.click();
  else input.focus();
  if (narrowQueue.matches) {
    if (!batch.parentElement!.hidden) compactQueue(true);
    const target = batch.parentElement!.hidden ? document.querySelector(".editor-panel")! : batch.parentElement!;
    target.scrollIntoView({block:"start"});
  }
}
const header = "---\nname: \ndescription: \n---\n";
addHeader.onclick = () => {
  const old = input.value;
  if (addHeader.hidden || importing || tooLarge(header + old)) return;
  input.value = header + old;
  input.dispatchEvent(new Event("input", {bubbles:true}));
  previousText = old;
  undoHeader.hidden = undoHeader.parentElement!.hidden = false;
  selectRange(10, 10);
};
undoHeader.onclick = () => {
  if (previousText === undefined) return;
  input.value = previousText;
  input.dispatchEvent(new Event("input", {bubbles:true}));
  check();
  updateDrafts();
  input.focus();
};
const changeView = document.querySelector<HTMLDetailsElement>("#changes")!;
const resultJump = document.querySelector<HTMLButtonElement>("#result-jump")!;
// Show the changed range, with matching lines stripped from each end.
// Read from the current document only, with no extra copy kept after closing.
function paintChanges() {
  const left = document.getElementById("base-text")!;
  const right = document.getElementById("draft-text")!;
  if (changeView.hidden || !changeView.open) {
    left.textContent = right.textContent = "";
    return;
  }
  const a = clean ? clean.split("\n") : [];
  const b = input.value ? input.value.split("\n") : [];
  let start = 0, tail = 0;
  const n = Math.min(a.length, b.length);
  while (start < n && a[start] === b[start]) start++;
  while (start + tail < n && a[a.length-1-tail] === b[b.length-1-tail]) tail++;
  // A document of mostly newlines can contain 24,576 lines. Bound the rendered preview.
  const excerpt = (lines:string[]) => {
    const end = lines.length-tail;
    if (end === start) return "（无对应行）";
    const count = Math.min(120, end-start);
    const rows = lines.slice(start, start+count)
      .map((text, i) => (start+i+1) + "  " + (text || "（空行）"));
    if (start+count < end) rows.push("… 还有 " + (end-start-count) + " 行未展示");
    return rows.join("\n");
  };
  left.textContent = excerpt(a);
  right.textContent = excerpt(b);
}
changeView.addEventListener("toggle", paintChanges);
resultJump.addEventListener("click", () => panel.dataset.state === "idle" ? inspect() : focusResult());
// One explicit snapshot per tab. Never persist document contents automatically.
const snapshotKey = "skillsync.tab.drafts.v1";
const resumeBar = document.querySelector<HTMLElement>("#resume-bar")!;
const resumeTitle = document.querySelector<HTMLElement>("#resume-title")!;
const resumeSave = document.querySelector<HTMLButtonElement>("#resume-save")!;
const resumeOpen = document.querySelector<HTMLButtonElement>("#resume-open")!;
const resumeForget = document.querySelector<HTMLButtonElement>("#resume-forget")!;
let hasSnapshot = false;
try { hasSnapshot = !!sessionStorage.getItem(snapshotKey); } catch { /* File backup remains available. */ }
function drawResume() {
  resumeBar.hidden = !hasSnapshot && !drafts.size;
  resumeOpen.hidden = resumeForget.hidden = !hasSnapshot;
  resumeSave.hidden = !drafts.size;
  resumeSave.textContent = hasSnapshot ? "更新暂存" : "暂存进度";
  resumeTitle.textContent = hasSnapshot ? "此标签页有一份暂存 · 手动更新" : "还有 " + drafts.size + " 份修改未下载";
}
function snapshot() {
  return writeBackup(docs.length ? docs : [{name:"SKILL.md",text:original}],drafts,selected);
}
resumeSave.onclick = () => {
  if (importing || !drafts.size || (hasSnapshot && !window.confirm("用当前整批文档和修改替换上次暂存？"))) return;
  try {
    sessionStorage.setItem(snapshotKey, snapshot());
    hasSnapshot = true;
    drawResume();
    notice.textContent = "已暂存 " + (docs.length || 1) + " 份文档，刷新此页可继续。后续编辑请重新暂存。";
  } catch { notice.textContent = "暂存失败，当前编辑仍在。请下载草稿备份。"; }
};
resumeOpen.onclick = () => {
  if (importing) return;
  try {
    const text = sessionStorage.getItem(snapshotKey);
    if (!text) throw Error();
    void importFile([new File([text],"skillsync-session.json")]);
  } catch { notice.textContent = "无法读取暂存，当前编辑已保留。"; }
};
resumeForget.onclick = () => {
  if (importing || !window.confirm("清除此标签页的暂存？当前编辑不受影响。")) return;
  try {
    sessionStorage.removeItem(snapshotKey);
    hasSnapshot = false;
    drawResume();
    notice.textContent = "已清除暂存。";
    input.focus();
  } catch { notice.textContent = "无法清除暂存。"; }
};
function updateDrafts() {
  changeView.hidden = input.value === clean;
  resultJump.dataset.result = panel.dataset.advice === "true" ? "advice" : panel.dataset.state;
  resultJump.textContent = panel.dataset.state === "idle" ? "检查当前文档 →" : status.textContent + " ↓";
  paintChanges();
  const showIssue = panel.dataset.state === "error";
  lineError.parentElement!.hidden = !showIssue;
  lineError.textContent = showIssue ? message.textContent : "";
  addHeader.hidden = (panel.dataset.state !== "error" && !!input.value) || /^\s*---/.test(input.value) || tooLarge(header + input.value);
  undoHeader.hidden = previousText === undefined;
  addHeader.parentElement!.hidden = addHeader.hidden && undoHeader.hidden;
  countLines();
  if (input.value !== clean) drafts.set(selected, input.value);
  else drafts.delete(selected);
  drawResume();
  if (drafts.size) window.addEventListener("beforeunload", beforeLeave);
  else window.removeEventListener("beforeunload", beforeLeave);
  const tag = document.querySelector<HTMLElement>("#draft-state")!;
  tag.hidden = !drafts.size;
  tag.textContent = drafts.size ? drafts.size+" 份修改尚未下载" : "";
  backupDraft.hidden = docs.length > 1 || !drafts.size;
  nextDraft.hidden = drafts.size === 0;
  nextDraft.disabled = drafts.size === 1 && drafts.has(selected);
  const option = batch.options[selected];
  if (option) {
    const current = panel.dataset.state;
    const result = current === "valid" ? (panel.dataset.advice === "true" ? "advice" : "valid") : current === "error" ? "error" : "idle";
    states[selected] = result;
    updateQueue();
    if (!changes.hidden) renderComparison();
    const passed = states.filter(item => item === "valid").length;
    const failed = states.filter(item => item === "error").length;
    const advice = states.filter(item => item === "advice").length;
    const progress = passed+" 份通过 · "+failed+" 份需修改"+(advice ? " · "+advice+" 份建议调整" : "")+" · "+(states.length-passed-failed-advice)+" 份待检查";
    if (summary.textContent !== progress) summary.textContent = progress;
    prevButton.disabled = nextButton.disabled = nextProblem(states, selected) < 0;
  }
}
let checked: string | undefined;
const fillField = document.querySelector<HTMLFormElement>("#fill-field")!;
const missingValue = document.querySelector<HTMLInputElement>("#missing-value")!;
const suggestion = document.getElementById("suggestion")!;
const applyName = document.getElementById("apply-name")!;
const undoName = document.getElementById("undo-name")!;
let beforeName: string | undefined;

function forgetFix() {
  beforeName = undefined;
  undoName.hidden = true;
  applyName.onclick = null;
  suggestion.hidden = true;
}

function suggestName(text: string, header: string, name: string) {
  const change = nameSuggestion(header, name);
  if (!change) return;
  const proposed = text.slice(0,change.start) + change.after + text.slice(change.end);
  const result = parseSkillDocument(proposed);
  if (!result.ok || result.value.frontmatter.name !== change.after || tooLarge(editedMarkdown(original, proposed))) return;
  const where = documentLocation(text, change.start, change.end);
  errorLocation = where;
  locate.textContent = "定位到第 "+where.line+" 行";
  locate.hidden = false;
  suggestion.hidden = false;
  document.getElementById("old-name")!.textContent = name;
  document.getElementById("new-name")!.textContent = change.after;
  applyName.onclick = () => {
    if (input.value !== text) return;
    input.setRangeText(change.after, change.start, change.end, "select");
    input.dispatchEvent(new Event("input",{bubbles:true}));
    inspect();
    beforeName = text;
    undoName.hidden = false;
  };
}
undoName.onclick = () => {
  if (beforeName === undefined) return;
  input.value = beforeName;
  input.dispatchEvent(new Event("input",{bubbles:true}));
  inspect();
};

function setState(value: string) {
  panel.dataset.advice = "false";
  if (value !== "valid") checked = undefined;
  panel.dataset.state = value;
  save.disabled = value !== "valid";
}
function resetLocation() {
  fillField.hidden = true;
  fillField.onsubmit = null;
  missingValue.value = "";
  forgetFix();
  problemLine.hidden = true;
  problemLine.textContent = "";
  errorLocation = undefined;
  locate.hidden = true;
}
const lineForm = document.querySelector<HTMLFormElement>("#line-form")!;
const target = document.querySelector<HTMLInputElement>("#line-target")!;
const feedback = document.querySelector<HTMLElement>("#line-feedback")!;
const goLine = document.querySelector<HTMLButtonElement>("#go-line")!;
goLine.addEventListener("click", () => {
  endFind();
  lineForm.hidden = false;
  target.value = String(documentLocation(input.value, input.selectionStart).line);
  feedback.textContent = "共 " + lines + " 行";
  target.focus();
  target.select();
});
function closeJump() {
  lineForm.hidden = true;
  input.focus();
}
document.querySelector("#line-close")!.addEventListener("click", closeJump);
lineForm.addEventListener("submit", event => {
  event.preventDefault();
  const number = Number(target.value);
  if (!/^\d+$/.test(target.value) || number < 1 || number > lines) {
    feedback.textContent = "请输入 1 到 " + lines + " 之间的行号";
    target.focus();
    target.select();
    return;
  }
  const text = input.value;
  let start = 0;
  for (let n = 1; n < number; n++) start = text.indexOf("\n", start) + 1;
  const end = text.indexOf("\n", start);
  selectRange(start, end === -1 ? text.length : end);
});
locate.addEventListener("click", () => {
  if (errorLocation) selectRange(errorLocation.start, errorLocation.end);
});
function selectRange(start: number, end: number, keepSearch = false) {
  if (!keepSearch) {
    endFind();
    closeJump();
  }
  input.setSelectionRange(start, end);
  showPosition();
  // Keep the selection in view when the text wraps.
  const measure = input.cloneNode(false) as HTMLTextAreaElement;
  measure.removeAttribute("id");
  measure.className = "diagnostic-measure";
  measure.setAttribute("aria-hidden", "true");
  measure.tabIndex = -1;
  measure.style.width = input.clientWidth + "px";
  measure.value = input.value.slice(0, start) + "\u200b";
  input.after(measure);
  input.scrollTop = Math.max(0, measure.scrollHeight - input.clientHeight / 2);
  measure.remove();
}
const reader = document.querySelector<HTMLDialogElement>("#read-view")!;
const reading = document.querySelector<HTMLElement>("#read-body")!;
document.querySelector("#read-close")!.addEventListener("click", () => reader.close());
reader.addEventListener("close", () => reading.replaceChildren());
document.querySelector("#read-doc")!.addEventListener("click", () => {
  const text = input.value;
  const rows = text.split("\n");
  // Leave HTML inert and cap the preview at 320 nonempty rows.
  const blocks = document.createDocumentFragment();
  let offset = 0, fence = "", header = rows[0]?.trim() === "---", count = 0;
  for (const [index, row] of rows.entries()) {
    const start = offset;
    offset += row.length + 1;
    const raw = row.trim();
    const meta = header;
    if (header && index > 0 && raw === "---") header = false;
    const delimiter = /^(\x60{3,}|~{3,})/.exec(raw)?.[1];
    const code = !!fence || !!delimiter;
    if (!meta && delimiter) {
      if (!fence) fence = delimiter;
      else if (raw === delimiter && delimiter.startsWith(fence)) fence = "";
    }
    if (!raw || (meta && raw === "---") || (!meta && delimiter)) continue;
    const heading = !code && !meta && /^#{1,6}\s+/.exec(raw);
    const tail = ++count === 320;
    const item = document.createElement("button");
    const num = document.createElement("small");
    const body = document.createElement("span");
    item.type = "button";
    item.className = tail ? "read-tail" : meta ? "meta" : code ? "code" : heading ? "heading" : "";
    num.textContent = String(index + 1);
    body.textContent = tail ? "继续在编辑器中查看剩余内容 →" : code ? row :
      heading ? raw.slice(heading[0].length) : raw.replace(/^[-*+]\s+/, "•  ");
    item.append(num, body);
    item.addEventListener("click", () => {
      reader.close();
      if (input.value !== text) return;
      input.focus();
      selectRange(start, start + row.length);
    });
    blocks.append(item);
    if (tail) break;
  }
  reading.replaceChildren(blocks);
  if (!count) reading.textContent = "文档还是空的。返回编辑，写下技能名称、用途和操作说明。";
  reader.showModal();
  reading.scrollTop = 0;
});
const find = document.querySelector<HTMLButtonElement>("#find")!;
const searchForm = document.querySelector<HTMLFormElement>("#find-form")!;
const term = document.querySelector<HTMLInputElement>("#find-term")!;
const total = document.querySelector<HTMLOutputElement>("#find-total")!;
const preview = document.querySelector<HTMLButtonElement>("#find-preview")!;
const previousHit = document.querySelector<HTMLButtonElement>("#find-prev")!;
const nextHit = document.querySelector<HTMLButtonElement>("#find-next")!;
let hits: number[] = [], hit = 0;
function endFind() {
  if (searchForm.hidden) return;
  searchForm.hidden = true;
  find.setAttribute("aria-expanded", "false");
  hits = [];
  preview.replaceChildren();
}
function showHit(delta: number) {
  previousHit.disabled = nextHit.disabled = hits.length < 2;
  preview.hidden = !hits.length;
  if (!hits.length) {
    total.value = term.value ? "无匹配" : "";
    preview.replaceChildren();
    return;
  }
  hit = (hit + delta + hits.length) % hits.length;
  const start = hits[hit]!, end = start + term.value.length;
  const line = documentLocation(input.value, start).line;
  total.value = (hit+1) + " / " + hits.length;
  const mark = document.createElement("mark");
  mark.textContent = term.value;
  preview.replaceChildren("第 " + line + " 行  " + input.value.slice(Math.max(0,start-8),start).split("\n").pop(),
    mark, input.value.slice(end,end+42).split("\n")[0] ?? "");
  selectRange(start, end, true);
}
function findInDocument() {
  hits = [];
  const query = term.value, text = input.value;
  if (query) {
    for (let index = text.indexOf(query); index !== -1; index = text.indexOf(query,index+query.length)) hits.push(index);
  }
  hit = Math.max(0,hits.findIndex(start=>start>=input.selectionStart));
  showHit(0);
}
function returnToHit() {
  endFind();
  input.focus();
}
find.addEventListener("click", () => {
  if (!searchForm.hidden) return returnToHit();
  lineForm.hidden = true;
  searchForm.hidden = false;
  find.setAttribute("aria-expanded","true");
  const selection = input.value.slice(input.selectionStart, input.selectionEnd);
  if (selection && selection.length <= term.maxLength && !selection.includes("\n")) term.value = selection;
  term.focus();
  term.select();
  findInDocument();
});
term.addEventListener("input",findInDocument);
previousHit.addEventListener("click",()=>showHit(-1));
preview.addEventListener("click",returnToHit);
document.getElementById("find-close")!.addEventListener("click",returnToHit);
searchForm.addEventListener("submit",event=>{event.preventDefault(); showHit(1);});
term.addEventListener("keydown",event=>{
  if (event.key === "Enter" && !event.isComposing && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    showHit(event.shiftKey ? -1 : 1);
  }
});
const fields = document.querySelector<HTMLElement>("#fields")!;
const example = "---\nname: inventory-check\ndescription: 对照清单核对库存。\n---\n\n先读取清单，再逐项核对应有与实收数量。";

const encoder = new TextEncoder();
function tooLarge(value: string) {
  // Each UTF-16 code unit takes at most three bytes in UTF-8.
  return value.length > byteLimit || (value.length * 3 > byteLimit && encoder.encode(value).length > byteLimit);
}
function oversized() {
  setState("error");
  resetLocation();
  fields.replaceChildren();
  status.textContent = "文档过大";
  message.textContent = "最多可检查 24 KiB。请缩短文档后重试。";
}
function checkInsertion(event: Event, text: string | null) {
  if (!text) return;
  // Textareas normalize CRLF. Even all-CRLF input cannot shrink by more than half.
  if (text.length <= byteLimit * 2) text = text.replace(/\r\n?/g, "\n");
  const { value, selectionStart, selectionEnd } = input;
  const length = value.length - (selectionEnd - selectionStart) + text.length;
  if (length * 3 <= byteLimit) return;
  if (length > byteLimit || tooLarge(value.slice(0, selectionStart) + text + value.slice(selectionEnd))) {
    event.preventDefault();
    // The rejected insertion never changes the document or its check result.
    notice.textContent = "本次输入超过 24 KiB，原文和检查结果已保留。";
  }
}
input.addEventListener("paste", event => checkInsertion(event, event.clipboardData?.getData("text/plain") ?? null));
input.addEventListener("beforeinput", event => {
  if (event.cancelable && event.inputType.startsWith("insert")) checkInsertion(event, event.data);
});
function clear() {
  if (panel.dataset.state === "idle") {
    message.textContent = input.value ? "内容已修改，请重新检查后再下载。" : "粘贴技能说明，或从空白模板开始。";
    return;
  }
  setState("idle");
  resetLocation();
  status.textContent = "待检查";
  message.textContent = "内容已修改，请重新检查后再下载。";
  fields.replaceChildren();
}
function check() {
  const text = input.value;
  if (text === checked) return;
  if (tooLarge(text)) {
    oversized(); return;
  }
  resetLocation();
  fields.replaceChildren();
  const parsed = parseSkillDocument(text);
  if (!parsed.ok) {
    setState("error");
    status.textContent = "文件开头的格式有误";
    errorLocation = parsed.location;
    if (errorLocation) {
      message.textContent = "第 " + errorLocation.line + " 行，第 " + errorLocation.column + " 列。" + repairInstruction(parsed);
      const start = text.lastIndexOf("\n", errorLocation.start - 1) + 1;
      const end = text.indexOf("\n", errorLocation.start);
      const line = text.slice(start, end < 0 ? undefined : end);
      problemLine.textContent = line.length > 160 ? line.slice(0, 160) + "…" : line;
      problemLine.hidden = !line.trim();
      locate.textContent = "跳到出错位置";
      locate.hidden = false;
    } else {
      message.textContent = repairInstruction(parsed);
    }
    return;
  }
  const {frontmatter, body} = parsed.value;
  const missing = missingFields(frontmatter);
  if (!missing.length) checked = text;
  setState(missing.length ? "error" : "valid");
  if (missing.length) {
    const key = missing[0]!;
    const header = text.slice(0, parsed.value.sourceRange.end);
    // The parser has already delimited this block. Never search for keys in the body.
    const existing = key === "name" ? /^name[ \t]*:[ \t]*/m.exec(header) : /^description[ \t]*:[ \t]*/m.exec(header);
    const offset = existing ? existing.index + existing[0].length
      : Object.hasOwn(frontmatter, key) ? header.indexOf("\n") + 1 : header.lastIndexOf("---");
    errorLocation = documentLocation(text, offset);
    // Only insert absent keys, leaving quoted, nested or commented fields to the editor.
    if (!existing && !Object.hasOwn(frontmatter, key) && offset >= 4 && text[offset - 1] === "\n") {
      fillField.hidden = false;
      fillField.querySelector("label")!.textContent = key === "name" ? "补充技能名称" : "补充用途说明";
      missingValue.placeholder = key === "name" ? "例如 inventory-check" : "例如 按订单核对到货数量";
      const feedback = fillField.querySelector("span")!;
      feedback.textContent = "";
      fillField.onsubmit = (event) => {
        event.preventDefault();
        const value = missingValue.value.trim();
        if (!value || importing || input.value !== text) {
          feedback.textContent = "请填写内容，并确认当前文档没有改动。";
          return;
        }
        const line = key + ": " + JSON.stringify(value) + "\n";
        const next = text.slice(0,offset) + line + text.slice(offset);
        if (tooLarge(editedMarkdown(original,next))) {
          feedback.textContent = "文件超过 24 KiB，请先精简。";
          return;
        }
        const parsedNext = parseSkillDocument(next);
        if (!parsedNext.ok || parsedNext.value.frontmatter[key] !== value || parsedNext.value.body !== body) {
          feedback.textContent = "无法安全写入，请在左侧手动填写。";
          return;
        }
        input.setRangeText(line,offset,offset,"select");
        input.dispatchEvent(new Event("input",{bubbles:true}));
        inspect();
      };
    }
    const names = missing.map(field => field === "name" ? "技能名称" : "用途说明");
    status.textContent = "请补全" + names.join("和");
    message.textContent = key === "name"
      ? "在开头填写技能名称，例如 name: inventory-check。" + (missing.length > 1 ? "下一行用 description 写明用途。" : "")
      : "在开头用 description 写明这项技能能做什么，例如 description: 核对库存。";
    locate.textContent = "跳到第 " + errorLocation.line + " 行填写";
    locate.hidden = false;
  } else {
    status.textContent = "格式检查通过";
    const name = String(frontmatter.name);
    const advice = suggestions(frontmatter);
    if (advice.length) {
      panel.dataset.advice = "true";
      status.textContent = "可以读取，建议调整";
      message.textContent = advice.join(" ");
      if (nameIssue(name)) suggestName(text, text.slice(0,parsed.value.sourceRange.end), name);
    } else {
      message.textContent = "名称和用途已填写。未运行技能脚本。";
    }
  }
  const values = Object.entries(frontmatter).flatMap(([key,value]) => typeof value === "string" ? [[key,value]] : []);
  let count = 0;
  for (const _char of body.trim()) count++;
  values.push(["正文", count + " 字"]);
  const header = text.slice(0, parsed.value.sourceRange.end);
  for (const [index, [key,value]] of values.entries()) {
    const term = document.createElement("dt"), detail = document.createElement("dd");
    term.textContent = key === "name" ? "技能名称" : key === "description" ? "用途说明" : key;
    // Link only a literal top-level key or the parsed body, never a duplicate in prose.
    const match = key === "name" ? /^name[ \t]*:[ \t]*/m.exec(header)
      : key === "description" ? /^description[ \t]*:[ \t]*/m.exec(header) : null;
    const start = index === values.length - 1 && body.trim()
      ? header.length + body.length - body.trimStart().length
      : match ? match.index + match[0].length : undefined;
    if (start !== undefined && start < text.length) {
      const jump = document.createElement("button");
      jump.type = "button";
      jump.className = "field-link";
      jump.textContent = value || "—";
      jump.title = "定位" + term.textContent;
      jump.setAttribute("aria-label", jump.title + " · " + jump.textContent);
      jump.setAttribute("aria-controls", "source");
      jump.addEventListener("click", () => {
        if (text !== input.value) return;
        const end = text.indexOf("\n", start);
        selectRange(start, end < 0 ? text.length : end);
        input.scrollIntoView({block: "nearest"});
      });
      detail.append(jump);
    } else detail.textContent = value;
    fields.append(term,detail);
  }
}
const expand = document.querySelector<HTMLButtonElement>("#expand")!;
function setExpanded(active: boolean) {
  document.getElementById("workspace")!.classList.toggle("expanded", active);
  expand.setAttribute("aria-pressed", String(active));
  expand.querySelector("span")!.textContent = active ? "退出专注" : "专注编辑";
}
expand.addEventListener("click", () => {
  setExpanded(expand.getAttribute("aria-pressed") !== "true");
  input.focus();
});
function focusResult() {
  setExpanded(false);
  const heading = document.getElementById("result-heading")!;
  // Only errors need both the explanation and the repair action in view.
  if (panel.dataset.state !== "error") {
    heading.focus();
    return;
  }
  heading.focus({preventScroll:true});
  const last = locate.hidden ? message : locate;
  if (heading.getBoundingClientRect().top < 0 || last.getBoundingClientRect().bottom > window.innerHeight) {
    panel.scrollIntoView({block:"start", behavior:"instant"});
  }
}
let importing: AbortController | undefined;
const stopRead = document.querySelector<HTMLButtonElement>('#stop-read')!;
function cancelRead() {
  if (!importing || importing.signal.aborted) return;
  importing.abort();
  notice.textContent = '已取消读取，当前文档和修改已保留。';
}
stopRead.addEventListener('click', cancelRead);
function loadDocument(name:string, text:string, blank = false) {
  endFind();
  term.value = "";
  lineForm.hidden = true;
  importing?.abort();
  setExpanded(false);
  previousText = undefined;
  changeView.open = false;
  commands.toggleAttribute("data-file",docs.length > 0 || blank);
  showExamples(false);
  filename.textContent = name;
  checked = undefined;
  forgetFix();
  input.value = text;
  clean = input.value;
  original = text;
  const draft = drafts.get(selected);
  if (draft !== undefined) input.value = draft;
  input.scrollTop = 0;
  input.setSelectionRange(0, 0);
  showPosition();
  notice.textContent = "";
  if (blank) {
    setState("idle");
    resetLocation();
    fields.replaceChildren();
    status.textContent = "待检查";
    message.textContent = "粘贴技能说明，或从空白模板开始。";
  } else check();
  updateDrafts();
}
loadDocument("示例 · SKILL.md", example);
input.addEventListener("input", () => {
  previousText = undefined;
  endFind();
  importing?.abort();
  if (filename.textContent === "示例 · SKILL.md" && !docs.length) filename.textContent = "正在编辑 · SKILL.md";
  notice.textContent = "";
  clear();
  updateDrafts();
});
function inspect() {
  check();
  updateDrafts();
  if (panel.dataset.state === "valid") compactQueue(false);
  focusResult();
}
document.querySelector("#check")!.addEventListener("click", inspect);
function canReplace() {
  return !drafts.size || window.confirm("仍有 "+drafts.size+" 份修改尚未下载。放弃这些修改并继续吗？");
}
function loadExample(name: string, text: string, showResult = false) {
  if (!canReplace()) return;
  importing?.abort();
  closeComparison();
  baseline = initialReview = [];
  docs = [];
  states = [];
  track.replaceChildren();
  selected = 0;
  drafts.clear();
  positions.clear();
  batch.replaceChildren();
  queue.replaceChildren();
  compactQueue(false);
  batch.parentElement!.hidden = true;
  loadDocument(name, text, !text);
  if (showResult) focusResult();
  else input.focus();
}
document.querySelector("#empty-document")!.addEventListener("click", () => {
  loadExample("新建 · SKILL.md", "");
});
document.querySelector("#example")!.addEventListener("click", () => loadExample("示例 · SKILL.md", example));
document.querySelector("#example-repair")!.addEventListener("click", () => {
  loadExample("命名示例 · SKILL.md", example.replace("inventory-check", "Inventory_Check"), true);
});
function selectDocument(index: number) {
  const doc = docs[index];
  if (!doc || selected === index) return;
  positions.set(selected, { start: input.selectionStart, end: input.selectionEnd,
    direction: input.selectionDirection, top: input.scrollTop, left: input.scrollLeft });
  selected = index;
  batch.selectedIndex = index;
  loadDocument(doc.name, doc.text);
  const pos = positions.get(index);
  if (pos) {
    input.setSelectionRange(pos.start, pos.end, pos.direction);
    input.scrollTop = pos.top;
    input.scrollLeft = pos.left;
    showPosition();
  }
}
nextDraft.addEventListener("click", () => {
  for (let step = 1; step < docs.length; step++) {
    const index = (selected + step) % docs.length;
    if (drafts.has(index)) {
      selectDocument(index);
      input.focus();
      return;
    }
  }
});
batch.addEventListener("change", () => {
  selectDocument(batch.selectedIndex);
  if (panel.dataset.state === "error") revealIssue();
});
function goToProblem(direction: 1 | -1) {
  const next = nextProblem(states, selected, direction);
  if (next < 0) return;
  selectDocument(next);
  if (panel.dataset.state === "error") revealIssue();
  else focusResult();
}
prevButton.addEventListener("click", () => goToProblem(-1));
nextButton.addEventListener("click", () => goToProblem(1));

async function importFile(files: FileList | File[] | null, demo = false) {
  if (!files?.length || open.disabled) return;
  open.disabled = true;
  open.setAttribute('aria-busy', 'true');
  stopRead.hidden = false;
  const controller = new AbortController();
  importing = controller;
  notice.textContent = "正在读取文档…";
  const timeout = setTimeout(() => controller.abort(new Error("文件读取超时，请重新选择。")), 10000);
  try {
    const cancelled = new Promise<never>((_, reject) => {
      controller.signal.addEventListener("abort", () => reject(controller.signal.reason), { once: true });
    });
    const first = files[0]!;
    const load = files.length === 1 && /\.json$/i.test(first.name)
      ? readBackup(first,controller.signal)
      : readBatch(files,controller.signal).then(docs=>({docs,selected:0,drafts:new Map<number,string>()}));
    const session = await Promise.race([load,cancelled]);
    const incoming = session.docs;
    if (controller.signal.aborted) return;
    importing = undefined;
    if (!canReplace()) {
      notice.textContent = "已取消，当前编辑已保留。";
      return;
    }
    const results = incoming.length === 1 ? [] : reviewBatch(incoming, session.drafts);
    const choices = results.map((_, i) => new Option("", String(i)));
    drafts.clear();
    for (const [i,text] of session.drafts) drafts.set(i,text);
    positions.clear();
    closeComparison();
    initialReview = session.drafts.size && results.length
      ? reviewBatch(incoming, new Map()).map(item => item.state) : results.map(item => item.state);
    baseline = initialReview;
    docs = incoming;
    states = results.map(item => item.state);
    problemLines = results.map(item => item.line);
    buildQueue();
    selected = session.selected;
    batch.replaceChildren(...choices);
    batch.parentElement!.hidden = !choices.length;
    batch.selectedIndex = selected;
    loadDocument(docs[selected]!.name, docs[selected]!.text);
    if(narrowQueue.matches && choices.length && !demo) compactQueue(true);
    notice.textContent = demo ? "示例文件 · 点选待处理项，修正名称并补充用途。均在本机检查。" : /\.json$/i.test(first.name) ? "已恢复 "+docs.length+" 份文档。修改仍需单独下载。" : "已检查所选文件，原件未修改。";
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return;
    notice.textContent = (error instanceof Error ? error.message : "文件读取失败。") + " 当前文档已保留。";
  } finally {
    clearTimeout(timeout);
    importing = undefined;
    const returnFocus = document.activeElement === stopRead;
    open.disabled = false;
    open.removeAttribute('aria-busy');
    stopRead.hidden = true;
    if (returnFocus) open.focus();
  }
}
open.addEventListener("click", () => picker.click());
picker.addEventListener("change", () => { void importFile(picker.files); picker.value = ""; });
const editor = document.querySelector<HTMLElement>(".editor-panel")!;
function endDrag() { editor.classList.remove("file-over"); }
window.addEventListener("dragover", event => {
  if (!event.dataTransfer?.types.includes("Files")) return;
  event.preventDefault();
  editor.classList.add("file-over");
});
window.addEventListener("dragend", endDrag);
window.addEventListener("blur", endDrag);
window.addEventListener("dragleave", event => {
  if (!event.relatedTarget) endDrag();
});
window.addEventListener("drop", event => {
  endDrag();
  if (!event.dataTransfer?.types.includes("Files")) return;
  event.preventDefault();
  void importFile(event.dataTransfer.files);
});
function downloadFile(contents: string, type: string, filename: string) {
  const link = document.createElement("a");
  const url = URL.createObjectURL(new Blob([contents], {type: type + ";charset=utf-8"}));
  link.href = url;
  link.download = filename;
  try { link.click(); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
}
function backupDrafts() {
  if (importing) return;
  try {
    downloadFile(snapshot(),"application/json","skillsync-drafts.json");
    notice.textContent = "备份包含全部文档原文和修改。下次用「打开文件或备份」恢复，原件不会被覆盖。";
  } catch (error) {
    notice.textContent = error instanceof Error ? error.message : "无法生成备份，当前编辑已保留。";
  }
}
backupDraft.addEventListener("click", backupDrafts);
document.querySelector("#backup-batch")!.addEventListener("click", backupDrafts);
function recheckBatch() {
  if (docs.length < 2 || importing) return false;
  const results = reviewBatch(docs, drafts);
  states = results.map(item => item.state);
  problemLines = results.map(item => item.line);
  check();
  updateDrafts();
  return true;
}
function closeComparison() {
  changes.hidden = true;
  deltaRows.replaceChildren();
  compareButton.setAttribute("aria-expanded","false");
  compareButton.textContent = "对比修改前后";
}
function renderComparison() {
  const labels = {improved:"改善",regressed:"退步",unchanged:"不变",pending:"待复查"};
  const rows = compareReviews(baseline, states);
  const count = (type:keyof typeof labels) => rows.filter(r => r.change === type).length;
  resetBaseline.hidden = baseline === initialReview;
  document.querySelector("#batch-delta")!.textContent =
    (resetBaseline.hidden ? "与打开时相比" : "与上次基准相比") + " · 改善 " + count("improved") +
    " · 退步 " + count("regressed") + " · 不变 " + count("unchanged") + " · 待复查 " + count("pending");
  deltaRows.replaceChildren(...rows.map(row => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "secondary";
    button.dataset.change = row.change;
    button.textContent = row.number+" · "+stateLabels[row.before]+" → "+stateLabels[row.after]+" · "+labels[row.change];
    button.onclick = () => { selectDocument(row.number-1); revealIssue(); };
    return button;
  }));
}
compareButton.onclick = () => {
  if (!changes.hidden) { closeComparison(); return; }
  if (!recheckBatch()) return;
  changes.hidden = false;
  compareButton.setAttribute("aria-expanded","true");
  compareButton.textContent = "收起对比";
  renderComparison();
};
document.querySelector("#set-baseline")!.addEventListener("click", () => {
  if (!recheckBatch()) return;
  baseline = states.slice();
  renderComparison();
});
resetBaseline.onclick = () => {
  if (!recheckBatch()) return;
  baseline = initialReview;
  renderComparison();
};
document.querySelector("#export-delta")!.addEventListener("click", () => {
  if (!recheckBatch()) return;
  const rows = compareReviews(baseline, states);
  downloadFile(JSON.stringify({format:"skillsync.review-delta/v1",rows},null,2),"application/json","skillsync-review-delta.json");
  notice.textContent = "已按最新草稿导出匿名对比，只包含序号和检查结果。";
});
document.querySelector("#recheck-batch")!.addEventListener("click", () => {
  if (recheckBatch()) notice.textContent = "已复查全部 " + docs.length + " 份文档，保留了未下载的修改。";
});
document.querySelector("#export-batch")!.addEventListener("click", () => {
  if (!recheckBatch()) return;
  const files = batchChecklist(docs, states, drafts);
  downloadFile(JSON.stringify({version:1, files}, null, 2), "application/json", "skillsync-checklist.json");
  notice.textContent = "已导出 " + files.length + " 份文件的检查清单。清单不含正文，修改过的文档请单独下载。";
});
save.addEventListener("click", () => {
  check();
  if (save.disabled) { updateDrafts(); return; }
  const text = input.value === clean ? original : editedMarkdown(original, input.value);
  if (tooLarge(text)) {
    notice.textContent = "保留原文件换行格式后超过 24 KiB。请缩短文档后再下载。";
    updateDrafts();
    return;
  }
  const copy = docs.length > 1 ? copyName(docs[selected]!.name, selected) : "SKILL.md";
  downloadFile(text, "text/markdown", copy);
  beforeName = undefined;
  undoName.hidden = true;
  clean = input.value;
  original = text;
  if (docs[selected]) docs[selected]!.text = text;
  updateDrafts();
  notice.textContent = "正在下载 "+copy+" 副本，原文件未修改。";
});
window.addEventListener("keydown", event => {
  if (reader.open || event.isComposing || event.altKey) return;
  if (event.key === "Escape" && !searchForm.hidden && (event.target === input || searchForm.contains(event.target as Node))) {
    event.preventDefault();
    returnToHit();
    return;
  }
  if ((event.target === input || event.target === term) && (event.metaKey || event.ctrlKey) && !event.shiftKey && event.key.toLowerCase() === "f") {
    event.preventDefault();
    if (searchForm.hidden) find.click();
    else { term.focus(); term.select(); }
    return;
  }
  if (event.key === "Escape" && !lineForm.hidden) {
    event.preventDefault();
    closeJump();
    return;
  }
  if (event.target === input && (event.metaKey || event.ctrlKey) && !event.shiftKey && event.key.toLowerCase() === "g") {
    event.preventDefault();
    goLine.click();
    return;
  }
  if (event.key === 'Escape' && importing) {
    event.preventDefault();
    cancelRead();
    return;
  }
  if (event.key === "Escape" && !event.defaultPrevented && panel.contains(document.activeElement)) {
    event.preventDefault();
    input.focus();
    return;
  }
  if (event.shiftKey) {
    if (event.key === "F8" && !event.metaKey && !event.ctrlKey && !nextButton.disabled && states.length) {
      event.preventDefault();
      if (!event.repeat) nextButton.click();
    }
    return;
  }
  if (event.key === "Escape" && expand.getAttribute("aria-pressed") === "true") {
    setExpanded(false);
    input.focus();
    return;
  }
  if (event.key === "F8" && errorLocation) {
    event.preventDefault();
    locate.click();
    return;
  }
  if (!event.metaKey && !event.ctrlKey) return;
  const key = event.key.toLowerCase();
  if (!["enter","o","s"].includes(key)) return;
  event.preventDefault();
  if (event.repeat) return;
  if (key === "o") open.click();
  else if (key === "enter") inspect();
  else {
    if (save.disabled) { check(); updateDrafts(); }
    if (save.disabled) {
      notice.textContent = "请先修正问题再下载。";
      focusResult();
    } else save.click();
  }
});

// Appearance follows the system until the reader chooses; only that choice is stored.
const themeToggle = document.querySelector<HTMLButtonElement>("#theme-toggle")!;
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
let chosenTheme: "light" | "dark" | null = null;
try {
  const saved = localStorage.getItem("skillsync.browser.theme");
  if (saved === "dark" || saved === "light") chosenTheme = saved;
} catch { /* storage may be unavailable; the system appearance still applies */ }
function paintTheme() {
  const theme = chosenTheme ?? (darkQuery.matches ? "dark" : "light");
  if (chosenTheme) document.documentElement.dataset.theme = chosenTheme;
  themeToggle.dataset.shows = theme;
  themeToggle.setAttribute("aria-label", theme === "dark" ? "切换到浅色外观" : "切换到深色外观");
}
themeToggle.addEventListener("click", () => {
  chosenTheme = themeToggle.dataset.shows === "dark" ? "light" : "dark";
  try { localStorage.setItem("skillsync.browser.theme", chosenTheme); } catch { /* the choice still applies to this visit */ }
  paintTheme();
});
darkQuery.addEventListener("change", paintTheme);
paintTheme();


// Use the regular import path so validation, draft protection and exports are identical.
function checkExamples() {
  void importFile([
    new File([example.replace("inventory-check", "Inventory_Check")], "inventory.md"),
    new File(["---\nname: order-summary\n---\n\n按门店统计每周的到货数量。"], "orders.md"),
    new File(["---\nname: stock-alert\ndescription: 列出低于安全库存的商品。\n---\n\n读取库存表，逐项对照补货线。"], "alerts.md"),
  ], true);
}
document.querySelector("#example-batch")!.addEventListener("click", checkExamples);
if (new URLSearchParams(location.search).get("case") === "batch") checkExamples();
