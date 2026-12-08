import { describe, expect, it } from "vitest";

import { parseSkillDocument } from "../../src/domain/frontmatter";

describe("parseSkillDocument", () => {
  it("parses YAML frontmatter and preserves the body", () => {
    const content = "---\nname: review\ndescription: Review a change\n---\n# Review\n";
    const result = parseSkillDocument(content);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }

    expect(result.value.frontmatter).toEqual({
      name: "review",
      description: "Review a change",
    });
    expect(result.value.body).toBe("# Review\n");
    expect(result.value.sourceRange).toEqual({
      start: 0,
      end: content.indexOf("# Review"),
    });
  });

  it("locates a duplicate key in the original document including CRLF and Unicode", () => {
    const text = "---\r\nname: 鱼🐟\r\nname: b\r\n---\r\nbody";
    const result = parseSkillDocument(text);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.location?.start).toBe(text.lastIndexOf("name:"));
      expect(result.location?.line).toBe(3);
      expect(result.location?.column).toBe(1);
    }
  });

  it("rejects a document without an opening or closing delimiter", () => {
    const missingOpening = parseSkillDocument("name: review\n---\nbody");
    const missingClosing = parseSkillDocument("---\nname: review\nbody");

    expect(missingOpening).toMatchObject({ ok: false, kind: "opening", location: { line: 1, column: 1 } });
    expect(missingClosing).toMatchObject({ ok: false, kind: "closing", location: { line: 3, column: 5 } });
  });

  it("rejects invalid YAML, duplicate keys, and non-mapping frontmatter", () => {
    const invalidYaml = parseSkillDocument("---\nname: [review\n---\nbody");
    const duplicateKeys = parseSkillDocument("---\nname: review\nname: other\n---\nbody");
    const nonMapping = parseSkillDocument("---\n- review\n---\nbody");

    expect(invalidYaml.ok).toBe(false);
    expect(duplicateKeys).toMatchObject({ ok: false, kind: "yaml", yamlCode: "DUPLICATE_KEY", location: { line: 3, column: 1 } });
    expect(nonMapping).toMatchObject({ ok: false, kind: "mapping" });
  });
});
