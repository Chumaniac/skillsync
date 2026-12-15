import { it, expect, vi } from "vitest";
import { readMarkdown, byteLimit } from "../../browser/document";

it("uses the byte limit before reading and handles multibyte text without running it", async () => {
  const text = "鱼".repeat(byteLimit / 3);
  const file = {name:"SKILL.md", size:byteLimit, arrayBuffer:vi.fn(async () => new TextEncoder().encode(text).buffer)};
  await expect(readMarkdown({...file, size:byteLimit+1})).rejects.toThrow("24 KiB");
  await expect(readMarkdown({...file, name:"skill.md.js"})).rejects.toThrow(".md");
  expect(file.arrayBuffer).not.toHaveBeenCalled();
  await expect(readMarkdown(file)).resolves.toBe(text);
  file.arrayBuffer.mockResolvedValue(new Uint8Array([255]).buffer);
  await expect(readMarkdown(file)).rejects.toThrow("UTF-8");
  file.arrayBuffer.mockResolvedValue(new Uint8Array([0]).buffer);
  await expect(readMarkdown(file)).rejects.toThrow("文本");
});
