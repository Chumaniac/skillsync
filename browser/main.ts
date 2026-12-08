import { parseSkillDocument, type ParseSkillDocumentResult } from "../src/domain/frontmatter";

function repairInstruction(failure: Extract<ParseSkillDocumentResult, {ok: false}>): string {
  switch (failure.kind) {
    case "opening": return "在文档第一行单独写 ---，然后填写名称和描述。";
    case "closing": return "在最后一个文档头字段与正文之间另起一行写 ---。定位会移到文末，方便核对边界。";
    case "mapping": return "将文档头写成键值对，例如 name: inventory-check。不要以列表项开头。";
    case "yaml":
      switch (failure.yamlCode) {
        case "DUPLICATE_KEY": return "同一层级的字段重复。保留需要的一项，删除重复项或改成不同字段名。";
        case "TAB_AS_INDENT":
        case "BAD_INDENT": return "检查这一行及前一行的缩进。同级键用相同数量的空格，不要用 Tab。";
        case "MISSING_CHAR": return "检查定位处附近缺失的引号、冒号或列表括号，再重新检查。";
        case "BAD_DQ_ESCAPE": return "检查双引号内的反斜杠转义，或用单引号保留原样。";
        default: return "检查定位处附近的冒号、引号和缩进，再重新检查。";
      }
  }
}
// A script failure is said on the page instead of leaving controls that silently do nothing.
const showPageError = () => { document.querySelector<HTMLElement>("#page-error")!.hidden = false; };
window.addEventListener("error", showPageError);
window.addEventListener("unhandledrejection", showPageError);
const input = document.querySelector<HTMLTextAreaElement>("#source")!;
const status = document.querySelector<HTMLElement>("#status")!;
const message = document.querySelector<HTMLElement>("#message")!;
const locate = document.querySelector<HTMLButtonElement>("#locate")!;
let errorLocation: {start: number; end: number; line: number; column: number} | undefined;
function setState(value: string) { document.querySelector<HTMLElement>(".result-panel")!.dataset.state = value; }
function updateMeta() { document.querySelector("#document-meta")!.textContent = input.value.split("\n").length + " 行 · " + new TextEncoder().encode(input.value).length + " B"; }
function resetLocation() {
  errorLocation = undefined;
  locate.hidden = true;
}
locate.addEventListener("click", () => {
  if (!errorLocation) return;
  input.focus();
  input.setSelectionRange(errorLocation.start, errorLocation.end);
  // WebKit can move the selection without scrolling a wrapped textarea.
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
  return value.length > byteLimit || encoder.encode(value).length > byteLimit;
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
  if (text.length > byteLimit || tooLarge(input.value.slice(0, input.selectionStart) + text + input.value.slice(input.selectionEnd))) {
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
  setState("idle"); updateMeta();
  resetLocation();
  status.textContent = "";
  message.textContent = "文档已更新，请重新检查。";
  fields.replaceChildren();
}
function check() {
  resetLocation();
  fields.replaceChildren();
  if (tooLarge(input.value)) {
    oversized(); return;
  }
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
  status.textContent = missing.length ? "必要字段需要修正" : "网页检查通过";
  message.textContent = missing.length
    ? "请在两行 --- 之间填写非空文本字段 " + missing.join("、") + "。每个字段单独一行，例如 description: 核对库存。"
    : "YAML 文档头可解析，名称与描述均已填写。";
  const values = Object.entries(frontmatter).map(([key,value]) => [key, typeof value === "string" ? value : "（结构化字段）"]);
  values.push(["正文", [...body.trim()].length + " 个字符"]);
  for (const [key,value] of values) {
    const term = document.createElement("dt"), detail = document.createElement("dd");
    term.textContent = key; detail.textContent = value; fields.append(term,detail);
  }
}
input.value = example;
updateMeta();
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
