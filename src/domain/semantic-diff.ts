import { normalizeRelativePath } from "./digest.js";
import type { Skill } from "./skill.js";

export type SemanticChangeKind =
  | "routing-change"
  | "capability-change"
  | "compatibility-loss"
  | "provenance-change"
  | "resource-change"
  | "policy-change";

export type SemanticChange = {
  kind: SemanticChangeKind;
  skill: string;
  summary: string;
  evidence: Array<Record<string, string>>;
};

function stableValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stableValue);
  }
  if (value && typeof value === "object" && !Buffer.isBuffer(value)) {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, entry]) => [key, stableValue(entry)]),
    );
  }
  if (Buffer.isBuffer(value)) {
    return value.toString("base64");
  }
  return value;
}

function evidenceValue(value: unknown): string {
  return JSON.stringify(stableValue(value)) ?? "undefined";
}

function change(
  skill: Skill,
  kind: SemanticChangeKind,
  summary: string,
  evidence: Array<Record<string, string>>,
): SemanticChange {
  return { kind, skill: skill.name, summary, evidence };
}

function fileGroups(skill: Skill) {
  const scripts: string[] = [], resources: string[] = [];
  for (const {relativePath} of skill.files) {
    let path = relativePath;
    try { path = normalizeRelativePath(relativePath); }
    catch { /* Keep the original path in the evidence. */ }
    if (path.startsWith("scripts/")) scripts.push(path);
    else if (path !== "SKILL.md") resources.push(path);
  }
  return {scripts, resources};
}

function setDifference(left: string[], right: string[]): { added: string[]; removed: string[] } {
  const rightSet = new Set(right);
  const leftSet = new Set(left);
  return {
    added: left.filter((path) => !rightSet.has(path)).sort(),
    removed: right.filter((path) => !leftSet.has(path)).sort(),
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function compatibilityLosses(before: unknown, after: unknown): Array<[string, unknown, unknown]> {
  if (!isObject(before) || !isObject(after)) {
    return [];
  }
  const targets = new Set([...Object.keys(before), ...Object.keys(after)]);
  return [...targets]
    .sort()
    .filter((target) => {
      const beforeStatus = before[target];
      const afterStatus = after[target];
      return (
        (beforeStatus === "pass" || beforeStatus === "warn") &&
        (afterStatus === "fail" || afterStatus === "unknown")
      );
    })
    .map((target) => [target, before[target], after[target]]);
}

export function compareSkills(before: Skill, after: Skill): SemanticChange[] {
  const changes: SemanticChange[] = [];

  for (const field of ["name", "description", "allowed-tools", "hooks", "context"] as const) {
    const from = evidenceValue(before.frontmatter[field]);
    const to = evidenceValue(after.frontmatter[field]);
    if (from === to) continue;
    const routing = field === "name" || field === "description";
    changes.push(change(after, routing ? "routing-change" : "capability-change",
      routing ? `Frontmatter ${field} changed and may alter Skill routing.`
              : `Frontmatter ${field} changed the Skill capability surface.`,
      [{ field, before: from, after: to }]));
  }

  const oldFiles = fileGroups(before), newFiles = fileGroups(after);
  // Report v1 exposes opposite directions for scripts and resources. Do not silently invert either.
  for (const [kind, summary, diff] of [
    ["capability-change", "Bundled script capability changed.", setDifference(oldFiles.scripts,newFiles.scripts)],
    ["resource-change", "Bundled resource inventory changed.", setDifference(newFiles.resources,oldFiles.resources)],
  ] as const) {
    if (diff.added.length || diff.removed.length)
      changes.push(change(after, kind, summary, [{ added: diff.added.join(","), removed: diff.removed.join(",") }]));
  }

  const from = evidenceValue(before.source), to = evidenceValue(after.source);
  if (from !== to || before.digest !== after.digest) {
    changes.push(change(after, "provenance-change", "Skill source identity or content digest changed.", [
      { before_source: from, after_source: to, before_digest: before.digest, after_digest: after.digest },
    ]));
  }

  for (const [target, beforeStatus, afterStatus] of compatibilityLosses(
    before.frontmatter.compatibility,
    after.frontmatter.compatibility,
  )) {
    changes.push(
      change(after, "compatibility-loss", `Compatibility for ${target} regressed.`, [
        { target, before: String(beforeStatus), after: String(afterStatus) },
      ]),
    );
  }

  const oldPolicy = evidenceValue(before.frontmatter.policy), newPolicy = evidenceValue(after.frontmatter.policy);
  if (oldPolicy !== newPolicy) {
    changes.push(
      change(after, "policy-change", "Skill policy metadata changed.", [
        { before: oldPolicy, after: newPolicy },
      ]),
    );
  }

  return changes;
}
