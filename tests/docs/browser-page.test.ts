// Structural checks for the browser page: colours are tokens with a dark value each.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (name: string) => readFileSync(new URL("../../browser/" + name, import.meta.url), "utf8");
const html = read("index.html"), script = read("main.ts"), style = read("style.css");
const hex = /#[0-9a-fA-F]{3,8}\b/g;
const tokenBlock = /:root(?::not\(\[data-theme=light\]\)|\[data-theme=dark\])?\{[^}]*\}/g;

describe("browser page", () => {
  it("keeps every colour in the token blocks and both dark blocks identical", () => {
    const blocks = style.match(tokenBlock) ?? [];
    expect(blocks).toHaveLength(3);
    expect(style.replace(tokenBlock, "").match(hex)).toBeNull();
    expect(script.match(hex)).toBeNull();
    expect(html.match(/(?:fill|stroke|color)="#[0-9a-fA-F]+"/g)).toBeNull();
    const [light, systemDark, chosenDark] = blocks.map(block => block.slice(block.indexOf("{") + 1, -1));
    expect(systemDark).toBe(chosenDark);
    const coloured = (text: string) => [...text.matchAll(/(--[\w-]+):([^;}]+)/g)].filter(match => /#[0-9a-fA-F]{3,8}/.test(match[2]!)).map(match => match[1]);
    expect(coloured(systemDark!)).toEqual(coloured(light!));
    for (const use of style.replace(tokenBlock, "").match(/var\((--[\w-]+)\)/g) ?? []) {
      expect(light, use).toContain(use.slice(4, -1) + ":");
    }
    expect(style).toMatch(/@media screen\{:root\[data-theme=dark\]/);
  });

  it("looks up only elements that exist and loads nothing remote", () => {
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    expect(new Set(ids).size).toBe(ids.length);
    const lookups = [...script.matchAll(/(?:querySelector(?:<[^>]+>)?\("#|getElementById\(")([\w-]+)"\)/g)].map(match => match[1]);
    expect(lookups.length).toBeGreaterThan(8);
    for (const id of lookups) expect(ids, id).toContain(id);
    expect(html).toContain("connect-src 'none'");
    expect(script.match(/\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon/g)).toBeNull();
  });
});
