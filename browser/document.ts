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
