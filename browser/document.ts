export const byteLimit = 24 * 1024;

export async function readMarkdown(file: Pick<File,"name"|"size"|"arrayBuffer">) {
  if (!/\.md$/i.test(file.name)) throw Error("请选择 .md 文件。");
  if (file.size > byteLimit) throw Error("文件超过 24 KiB。");
  const bytes = await file.arrayBuffer();
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw Error("请将文档另存为 UTF-8 后重试。");
  }
  if (!text.trim() || text.includes("\0")) throw Error("请选择非空的 Markdown 文本文件。");
  return text;
}
