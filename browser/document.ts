import { missingFields, suggestions } from "../src/domain/document-fields.js";
import { parseSkillDocument } from "../src/domain/frontmatter.js";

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

// Use the same bounded, index-based review on import and before checklist export.
export function reviewBatch(files: readonly {text: string}[], drafts: ReadonlyMap<number, string>) {
  return files.map(({text}, index): {state: DocumentState; line?: number} => {
    const current = (drafts.get(index) ?? text).replace(/\r\n?/g, "\n");
    if (current.length > byteLimit || encoder.encode(current).length > byteLimit) return {state: "error"};
    const result = parseSkillDocument(current);
    if (!result.ok) return {state: "error", line: result.location?.line};
    const fields = result.value.frontmatter;
    if (missingFields(fields).length) return {state: "error"};
    return {state: suggestions(fields).length ? "advice" : "valid"};
  });
}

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

export { nameIssue } from "../src/domain/document-fields.js";

/** Deliberately omit the document, draft text and directory path. */
export function batchChecklist(files: readonly {name: string}[], states: readonly DocumentState[], drafts: ReadonlyMap<number, string>) {
  return files.map(({name}, index) => ({
    number: index + 1, file: name, result: states[index] ?? "idle", unsaved: drafts.has(index),
  }));
}

type DocumentCopy = {name:string; text:string};
const backupFormat = "skillsync.local-drafts/v1";
const encoder = new TextEncoder();

function validateBackup(value: unknown) {
  const invalid = () => new Error("请打开由 SkillSync 导出的有效草稿备份。");
  if (!value || typeof value !== "object") throw invalid();
  const {format,files,selected} = value as Record<string,unknown>;
  if (format !== backupFormat || !Array.isArray(files) || !files.length || files.length > 8 ||
      typeof selected !== "number" || !Number.isInteger(selected) || selected < 0 || selected >= files.length) throw invalid();
  const drafts = new Map<number,string>();
  let total = 0;
  const docs = files.map((file: unknown, i) => {
    if (!file || typeof file !== "object") throw invalid();
    const {name,text,draft} = file as Record<string,unknown>;
    if (typeof name !== "string" || !/\.md$/i.test(name) || name.length > 255 || /[\\/]/.test(name) ||
        Array.from(name).some(char=>char.charCodeAt(0)<32) || typeof text !== "string" ||
        // A new document has no original. A nonempty single draft is still recoverable.
        (!text.trim() && !(files.length === 1 && text === "" && typeof draft === "string" && draft.length > 0)) ||
        text.includes("\0")) throw invalid();
    const size = encoder.encode(text).length;
    total += size;
    if (size > byteLimit || total > 96 * 1024) throw invalid();
    if (draft !== undefined) {
      if (typeof draft !== "string" || draft.includes("\0") || draft.includes("\r")) throw invalid();
      if (encoder.encode(draft).length > byteLimit) throw new Error("第 "+(i+1)+" 份草稿超过 24 KiB，请先精简。");
      drafts.set(i,draft);
    }
    return {name,text};
  });
  return {docs,drafts,selected};
}

export function writeBackup(docs: DocumentCopy[], drafts: ReadonlyMap<number,string>, selected:number) {
  const saved = {format:backupFormat,selected,files:docs.map(({name,text},i)=>({name,text,draft:drafts.get(i)}))};
  validateBackup(saved);
  return JSON.stringify(saved);
}

export async function readBackup(file: MarkdownFile, signal?:AbortSignal) {
  // Cap the JSON before decoding, including escaped control characters and draft copies.
  if (file.size > 2 * 1024 * 1024) throw new Error("草稿备份超过 2 MiB。");
  const text = await decode(file,signal);
  let data:unknown;
  try { data = JSON.parse(text); }
  catch { throw new Error("无法读取草稿备份，请检查文件。"); }
  return validateBackup(data);
}

// Compare the same in-memory batch only. Several files may all be named SKILL.md.
export function compareReviews(before: readonly DocumentState[], current: readonly DocumentState[]) {
  if (before.length !== current.length) throw Error("只能对比同一批文档。");
  const rank = { valid:0, advice:1, error:2, idle:3 };
  return current.map((after, index) => {
    const previous = before[index]!;
    const change = previous === "idle" || after === "idle" ? "pending" :
      previous === after ? "unchanged" : rank[after] < rank[previous] ? "improved" : "regressed";
    return {number:index + 1, before:previous, after, change} as const;
  });
}
