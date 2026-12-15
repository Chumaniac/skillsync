import { it, expect, vi } from "vitest";
import { readMarkdown, readBatch, byteLimit } from "../../browser/document";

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

it("preflights the complete batch before reading and decodes only one file at a time", async () => {
  let active = 0;
  const file = {name:"SKILL.md", size:byteLimit, arrayBuffer:vi.fn(async () => {
    expect(++active).toBe(1);
    await Promise.resolve();
    active--;
    return new TextEncoder().encode("one").buffer;
  })};
  await expect(readBatch(Array(9).fill(file))).rejects.toThrow("8");
  await expect(readBatch(Array(5).fill(file))).rejects.toThrow("96 KiB");
  await expect(readBatch([file,{...file,name:"bad.pdf"}])).rejects.toThrow(".md");
  expect(file.arrayBuffer).not.toHaveBeenCalled();
  await expect(readBatch(Array(4).fill(file))).resolves.toHaveLength(4);
  expect(file.arrayBuffer).toHaveBeenCalledTimes(4);
});

it("stops an interrupted batch before reading another document", async () => {
  const controller = new AbortController();
  const first = { name: "one.md", size: 3, arrayBuffer: async () => {
    controller.abort();
    return new TextEncoder().encode("one").buffer;
  }};
  const next = { ...first, name: "two.md", arrayBuffer: vi.fn(first.arrayBuffer) };
  await expect(readBatch([first, next], controller.signal)).rejects.toMatchObject({ name: "AbortError" });
  expect(next.arrayBuffer).not.toHaveBeenCalled();
});
