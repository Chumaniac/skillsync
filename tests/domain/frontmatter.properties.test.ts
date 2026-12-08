// Seeded random checks of rules the frontmatter parser relies on but states nowhere else.
import { describe, expect, it } from "vitest";
import { parseSkillDocument } from "../../src/domain/frontmatter.js";

// mulberry32: small, deterministic, good enough to spread cases.
function prng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// Written as code points so no editor or tool can turn them into real line breaks in this file.
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
const fragments = [
  "---", "---\n", "--- \n", "----\n", "name: a\n", "description: 核对库存\n", "tags: [a, b]\n", "nested:\n  key: 1\n",
  "text: |\n  line one\n  line two\n", "name: a\nname: b\n", "key: [unclosed\n", "\t- bad indent\n", ": no key\n", "__proto__: polluted\n",
  "constructor: 1\n", "a: &x 1\nb: *x\n", "b: *missing\n", "emoji: 😀\n", "\n", " ", "正文第一段。\n", "# 标题\n", "- item\n", "\r\n", LS, "\0",
  "quote: \"unterminated\n", "? complex\n: value\n", "- top\n- level\n", "42\n", "null\n",
];

function randomDocument(random: () => number): string {
  const pick = () => fragments[Math.floor(random() * fragments.length)]!;
  const yaml = () => Array.from({ length: Math.floor(random() * 4) }, pick).join("");
  const shape = random();
  if (shape < .55) return "---\n" + yaml() + "---\n" + Array.from({ length: Math.floor(random() * 3) }, pick).join("");
  if (shape < .7) return "---\n" + yaml();
  return Array.from({ length: Math.floor(random() * 8) }, pick).join("");
}

describe("parseSkillDocument properties", () => {
  it("answers for any text, and every reported position lies inside the text", () => {
    const random = prng(20261208);
    let accepted = 0, located = 0;
    for (let round = 0; round < 4000; round++) {
      const content = randomDocument(random);
      const result = parseSkillDocument(content);
      if (result.ok) {
        accepted++;
        const { frontmatter, body, sourceRange } = result.value;
        expect(Object.getPrototypeOf(frontmatter)).toBe(Object.prototype);
        expect(Array.isArray(frontmatter)).toBe(false);
        expect(sourceRange.start).toBe(0);
        expect(content.slice(sourceRange.end)).toBe(body);
        expect(({} as Record<string, unknown>).polluted).toBeUndefined();
      } else {
        expect(result.error.length).toBeGreaterThan(0);
        const at = result.location;
        if (at) {
          located++;
          expect(at.start).toBeGreaterThanOrEqual(0);
          expect(at.end).toBeGreaterThanOrEqual(at.start);
          expect(at.end).toBeLessThanOrEqual(content.length);
          expect(at.line).toBe(content.slice(0, at.start).split("\n").length);
          expect(at.column).toBeGreaterThanOrEqual(1);
        }
      }
    }
    expect(accepted).toBeGreaterThan(300);
    expect(located).toBeGreaterThan(300);
  });

  it("reads the same fields whatever follows the closing delimiter", () => {
    const random = prng(20261209);
    const appended = "另一段正文\n---\nname: not-frontmatter\n";
    for (let round = 0; round < 1500; round++) {
      const content = randomDocument(random);
      const first = parseSkillDocument(content);
      if (!first.ok) continue;
      // A delimiter at the very end of the text needs its line break before more text can follow.
      const end = first.value.sourceRange.end;
      const head = content.slice(0, end) + (content.slice(0, end).endsWith("\n") ? "" : "\n");
      const other = parseSkillDocument(head + appended);
      expect(other.ok && other.value.frontmatter, JSON.stringify(content)).toEqual(first.value.frontmatter);
      expect(other.ok && other.value.body).toBe(appended);
    }
  });

  it("treats only LF and CRLF as the end of a delimiter line", () => {
    // Found by the check above: the closing delimiter used to match after U+2028, U+2029 or a bare CR,
    // so a field written after such a character was silently moved into the body.
    for (const separator of [LS, PS, "\r"]) {
      const hidden = parseSkillDocument("---\ndescription: a" + separator + "---\nname: x\n---\nbody");
      expect(hidden.ok && hidden.value.body, JSON.stringify(separator)).toBe("body");
      expect(hidden.ok && "name" in hidden.value.frontmatter).toBe(true);
      const glued = parseSkillDocument("---\nname: a\n---" + separator + "tail\n");
      expect(glued.ok, JSON.stringify(separator)).toBe(false);
    }
    // Everything accepted before on ordinary line endings still reads the same.
    expect(parseSkillDocument("---\nname: a\n---")).toMatchObject({ ok: true, value: { body: "", sourceRange: { end: 15 } } });
    expect(parseSkillDocument("---\nname: a\n---\r")).toMatchObject({ ok: true, value: { body: "\r", sourceRange: { end: 15 } } });
    expect(parseSkillDocument("---\r\nname: a\r\n--- \t\r\nbody")).toMatchObject({ ok: true, value: { frontmatter: { name: "a" }, body: "body" } });
    expect(parseSkillDocument("---\n---\n")).toMatchObject({ ok: true, value: { frontmatter: {}, body: "" } });
    expect(parseSkillDocument("---\nname: a\n ---\n----\n---x\n")).toMatchObject({ ok: false });
  });

  it("reads the same fields from a file saved with Windows line endings", () => {
    const random = prng(20261210);
    let compared = 0;
    for (let round = 0; round < 3000; round++) {
      const content = randomDocument(random);
      if (["\r", LS, "\0"].some((mark) => content.includes(mark))) continue;
      const unix = parseSkillDocument(content), windows = parseSkillDocument(content.replaceAll("\n", "\r\n"));
      expect(windows.ok, JSON.stringify(content)).toBe(unix.ok);
      if (unix.ok && windows.ok) {
        compared++;
        expect(windows.value.frontmatter, JSON.stringify(content)).toEqual(unix.value.frontmatter);
        expect(windows.value.body).toBe(unix.value.body.replaceAll("\n", "\r\n"));
      } else if (!unix.ok && !windows.ok) {
        expect(windows.location?.line, JSON.stringify(content)).toBe(unix.location?.line);
      }
    }
    expect(compared).toBeGreaterThan(200);
  });
});
