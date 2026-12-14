import { parseSkillDocument, type ParseSkillDocumentResult } from "../src/domain/frontmatter";

function repairInstruction(failure: Extract<ParseSkillDocumentResult, {ok: false}>): string {
  switch (failure.kind) {
    case "opening": return "在文档第一行单独写 ---，然后填写名称和描述。";
    case "closing": return "在必填项与正文之间，另起一行写 ---。";
    case "mapping": return "每行写一个字段，例如 name: inventory-check。";
    case "yaml":
      switch (failure.yamlCode) {
        case "DUPLICATE_KEY": return "字段重复。请删除重复项或改名。";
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
const status = document.querySelector<HTMLElement>("#status")!;
const message = document.querySelector<HTMLElement>("#message")!;
const locate = document.querySelector<HTMLButtonElement>("#locate")!;
let errorLocation: {start: number; end: number; line: number; column: number} | undefined;
const panel = document.querySelector<HTMLElement>(".result-panel")!;
function setState(value: string) { panel.dataset.state = value; }
function resetLocation() {
  errorLocation = undefined;
  locate.hidden = true;
}
locate.addEventListener("click", () => {
  if (!errorLocation) return;
  input.focus();
  input.setSelectionRange(errorLocation.start, errorLocation.end);
  // Keep the selection in view when the text wraps.
  const measure = input.cloneNode(false) as HTMLTextAreaElement;
  measure.removeAttribute("id");
  measure.className = "diagnostic-measure";
  measure.setAttribute("aria-hidden", "true");
  measure.tabIndex = -1;
  measure.style.width = input.clientWidth + "px";
  measure.value = input.value.slice(0, errorLocation.start) + "\u200b";
  input.after(measure);
  input.scrollTop = Math.max(0, measure.scrollHeight - input.clientHeight / 2);
  measure.remove();
});
const fields = document.querySelector<HTMLElement>("#fields")!;
const example = "---\nname: inventory-check\ndescription: 对照清单核对库存。\n---\n\n先读取清单，再逐项核对应有与实收数量。";
const byteLimit = 24 * 1024;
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
  const { value, selectionStart, selectionEnd } = input;
  const length = value.length - (selectionEnd - selectionStart) + text.length;
  if (length * 3 <= byteLimit) return;
  if (length > byteLimit || tooLarge(value.slice(0, selectionStart) + text + value.slice(selectionEnd))) {
    event.preventDefault();
    oversized();
    message.textContent = "本次输入超过 24 KiB，原文已保留。";
  }
}
input.addEventListener("paste", event => checkInsertion(event, event.clipboardData?.getData("text/plain") ?? null));
input.addEventListener("beforeinput", event => {
  if (event.cancelable && event.inputType.startsWith("insert")) checkInsertion(event, event.data);
});
function clear() {
  if (panel.dataset.state === "idle") return;
  setState("idle");
  resetLocation();
  status.textContent = "";
  message.textContent = "待检查";
  fields.replaceChildren();
}
function check() {
  if (tooLarge(input.value)) {
    oversized(); return;
  }
  resetLocation();
  fields.replaceChildren();
  const parsed = parseSkillDocument(input.value);
  if (!parsed.ok) {
    setState("error");
    status.textContent = "无法解析文档";
    errorLocation = parsed.location;
    if (errorLocation) {
      message.textContent = "第 " + errorLocation.line + " 行，第 " + errorLocation.column + " 列。" + repairInstruction(parsed);
      locate.hidden = false;
    } else {
      message.textContent = repairInstruction(parsed);
    }
    return;
  }
  const {frontmatter, body} = parsed.value;
  const missing = ["name","description"].filter(key => typeof frontmatter[key] !== "string" || !frontmatter[key].trim());
  setState(missing.length ? "error" : "valid");
  status.textContent = missing.length ? "缺少必填内容" : "检查通过";
  message.textContent = missing.length
    ? "请在两行 --- 之间填写 " + missing.join("、") + "。每个字段单独一行。"
    : "";
  const values = Object.entries(frontmatter).flatMap(([key,value]) => typeof value === "string" ? [[key,value]] : []);
  values.push(["正文", [...body.trim()].length + " 字"]);
  for (const [key,value] of values) {
    const term = document.createElement("dt"), detail = document.createElement("dd");
    term.textContent = key; detail.textContent = value; fields.append(term,detail);
  }
}
input.value = example;
input.addEventListener("input",clear);
function inspect() { check(); document.getElementById("result-heading")!.focus(); }
document.querySelector("#check")!.addEventListener("click", inspect);
input.addEventListener("keydown", event => { if ((event.metaKey || event.ctrlKey) && event.key === "Enter") { event.preventDefault(); inspect(); } });
document.querySelector("#example")!.addEventListener("click", () => {
  if (input.value.trim() && input.value !== example && !window.confirm("用示例替换当前文档？")) return;
  input.value = example;
  clear();
  input.focus();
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
