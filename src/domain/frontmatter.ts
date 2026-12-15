import { parse, YAMLParseError } from "yaml";

export type ParsedSkillDocument = {
  frontmatter: Record<string, unknown>;
  body: string;
  sourceRange: { start: number; end: number };
};

type DocumentLocation = { start: number; end: number; line: number; column: number };
type DocumentFailure = {
  ok: false;
  kind: "opening" | "closing" | "mapping" | "yaml";
  yamlCode?: YAMLParseError["code"];
  error: string;
  location?: DocumentLocation;
};

export function documentLocation(text: string, start: number, end = start): DocumentLocation {
  // The editor and diagnostics count Unicode code points, not UTF-16 units.
  let line = 1, lineStart = 0;
  for (let i = 0; i < start; i++) {
    if (text.charCodeAt(i) === 10) { line++; lineStart = i + 1; }
  }
  let column = 1;
  for (const _char of text.slice(lineStart, start)) column++;
  return {start, end, line, column};
}

export function describeDocumentError(failure: DocumentFailure): string {
  const at = failure.location;
  return at ? failure.error + " (line " + at.line + ", column " + at.column + ")" : failure.error;
}

export type ParseSkillDocumentResult =
  | { ok: true; value: ParsedSkillDocument }
  | DocumentFailure;

function parserError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return message.split("\n", 1)[0] ?? "Unknown YAML parse error";
}

export function parseSkillDocument(content: string): ParseSkillDocumentResult {
  const opening = /^---[ \t]*(?:\r?\n|$)/.exec(content);
  if (!opening) {
    return {
      ok: false,
      kind: "opening",
      location: documentLocation(content, 0),
      error: "Skill document must start with a YAML frontmatter delimiter.",
    };
  }

  const openingEnd = opening[0].length;
  // Only LF and CRLF end a line here, as for the opening delimiter. The multiline flag would
  // also break lines at U+2028, U+2029 and a bare CR, and cut the frontmatter short inside a value.
  const closingLine = /(^|\n)---[ \t]*(?:\r?\n|$|(?=\r$))/.exec(content.slice(openingEnd));
  const closing = closingLine && {
    index: closingLine.index + closingLine[1]!.length,
    0: closingLine[0].slice(closingLine[1]!.length),
  };
  if (!closing) {
    return {
      ok: false,
      kind: "closing",
      location: documentLocation(content, content.length),
      error: "Skill frontmatter closing delimiter is missing.",
    };
  }

  const yamlEnd = openingEnd + closing.index;
  const frontmatterText = content.slice(openingEnd, yamlEnd);
  const sourceEnd = yamlEnd + closing[0].length;

  let parsed: unknown;
  try {
    parsed = parse(frontmatterText, { uniqueKeys: true, prettyErrors: false });
  } catch (error: unknown) {
    const location = error instanceof YAMLParseError
      ? documentLocation(content, Math.min(yamlEnd, openingEnd + error.pos[0]), Math.min(yamlEnd, openingEnd + error.pos[1]))
      : undefined;
    return {
      ...(location && { location }),
      ok: false,
      kind: "yaml",
      ...(error instanceof YAMLParseError && { yamlCode: error.code }),
      error: `Invalid YAML frontmatter: ${parserError(error)}`,
    };
  }

  if (parsed === null || parsed === undefined) {
    parsed = {};
  }

  if (typeof parsed !== "object" || Array.isArray(parsed)) {
    return {
      ok: false,
      kind: "mapping",
      error: "Skill frontmatter must be a YAML mapping.",
      location: documentLocation(content, openingEnd, yamlEnd),
    };
  }

  return {
    ok: true,
    value: {
      frontmatter: parsed as Record<string, unknown>,
      body: content.slice(sourceEnd),
      sourceRange: { start: 0, end: sourceEnd },
    },
  };
}
