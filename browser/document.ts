export const byteLimit = 24 * 1024;

type MarkdownFile = Pick<File, "name" | "size" | "arrayBuffer">;

function validate(file: MarkdownFile) {
  if (!/\.md$/i.test(file.name)) throw Error("请选择 .md 文件。");
  if (file.size > byteLimit) throw Error("文件超过 24 KiB。");
}

export async function readMarkdown(file: MarkdownFile) {
  validate(file);
  return decode(file);
}

async function decode(file: MarkdownFile, signal?: AbortSignal) {
  signal?.throwIfAborted();
  const bytes = await file.arrayBuffer();
  signal?.throwIfAborted();
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw Error("请将文档另存为 UTF-8 后重试。");
  }
  if (!text.trim() || text.includes("\0")) throw Error("请选择非空的 Markdown 文本文件。");
  return text;
}

export async function readBatch(input: ArrayLike<MarkdownFile>, signal?: AbortSignal) {
  if (input.length > 8) throw Error("一次最多打开 8 份文档。");
  const files = Array.from(input);
  let total = 0;
  for (const file of files) {
    validate(file);
    total += file.size;
  }
  if (total > 96 * 1024) throw Error("这批文档合计超过 96 KiB。");
  const docs = [];
  for (const file of files) docs.push({name:file.name, text:await decode(file, signal)});
  return docs;
}

export type DocumentState = "advice" | "valid" | "error" | "idle";

export function nextProblem(states: readonly DocumentState[], current: number, direction: 1 | -1 = 1) {
  for (let step = 1; step < states.length; step++) {
    const index = (current + states.length + direction * step) % states.length;
    if (states[index] !== "valid") return index;
  }
  return -1;
}

export function copyName(name: string, index: number) {
  // Use the same position shown in the selector, even for identical SKILL.md names.
  const base = name.replace(/\.md$/i, "").replace(/[^\p{L}\p{M}\p{N}_. -]/gu, "_").trim();
  return String(index + 1).padStart(2, "0") + "-" + (Array.from(base).slice(0, 54).join("") || "SKILL") + ".md";
}

export function editedMarkdown(original: string, current: string) {
  // Textareas normalize line breaks. Keep uniform CRLF documents usable on Windows.
  return original.includes("\r\n") && !/\r(?!\n)|(?<!\r)\n/.test(original)
    ? current.replace(/\n/g, "\r\n") : current;
}

// Only offer a change for a plain, single-line name whose source matches the
// parser. Do not rewrite quoted escapes, block scalars, aliases or the body.
export function nameSuggestion(header: string, name: string) {
  if (!/^[A-Za-z0-9 _-]+$/.test(name)) return;
  const after = name.trim().toLowerCase().replace(/[ _-]+/g, "-").replace(/^-|-$/g, "");
  if (!after || after.length > 64 || name === after) return;
  const match = /^name[ \t]*:[ \t]*(["']?)/m.exec(header);
  if (!match) return;
  const start = match.index + match[0].length;
  if (!header.startsWith(name + match[1], start)) return;
  const rest = header.slice(start + name.length + match[1].length);
  if (!/^[ \t]*(?:#[^\r\n]*)?(?:\r?\n|$)/.test(rest)) return;
  return {start, end: start + name.length, after};
}

export function nameIssue(name: string) {
  if (Array.from(name).length > 64) return "名称最多 64 个字符，请缩短名称。";
  if (name !== name.toLowerCase() || !/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(name)) {
    return "用小写字母、数字和单个短横线分隔单词。首尾不要加短横线。";
  }
  return "";
}

/** Deliberately omit the document, draft text and directory path. */
export function batchChecklist(files: readonly {name: string}[], states: readonly DocumentState[], drafts: ReadonlyMap<number, string>) {
  return files.map(({name}, index) => ({
    number: index + 1, file: name, result: states[index] ?? "idle", unsaved: drafts.has(index),
  }));
}
