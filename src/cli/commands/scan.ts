import { homedir } from "node:os";
import { resolve } from "node:path";

import {
  scanInventory,
  type Inventory,
  type InventoryOptions,
  type ScanTarget,
} from "../../domain/inventory.js";
import type { Finding } from "../../domain/result.js";
import { formatOutput, parseOutputFormat, type OutputFormat } from "../output.js";
import { renderJUnit } from "../../reporters/junit.js";
import { loadCapabilityProfiles } from "../../profiles/loader.js";

export type ScanOptions = InventoryOptions & {
  paths: string[];
  installed?: boolean;
};

export type ScanReport = {
  exitCode?: 0 | 1;
  schema_version: 1;
  targets: ScanTarget[];
  skills: Array<{
    name: string;
    rootPath: string;
    skillMdPath: string;
    source: Inventory["skills"][number]["source"];
    digest: string;
    files: Array<Pick<Inventory["skills"][number]["files"][number], "relativePath" | "mode" | "isSymlink">>;
  }>;
  findings: Finding[];
};

function targetForPath(path: string, index: number): ScanTarget {
  return {
    name: `explicit-${index + 1}`,
    path: resolve(path),
    scope: "explicit",
  };
}

export function toScanReport(inventory: Inventory): ScanReport {
  return {
    schema_version: 1,
    targets: inventory.targets,
    skills: inventory.skills.map((skill) => ({
      name: skill.name,
      rootPath: skill.rootPath,
      skillMdPath: skill.skillMdPath,
      source: skill.source,
      digest: skill.digest,
      files: skill.files.map(({ relativePath, mode, isSymlink }) => ({
        relativePath,
        mode,
        isSymlink,
      })),
    })),
    findings: inventory.findings,
  };
}

export async function installedTargets(project = process.cwd(), home = homedir()): Promise<ScanTarget[]> {
  const profiles = await loadCapabilityProfiles();
  return profiles.flatMap(profile => [
    { name: profile.id + ":project", path: resolve(project, profile.projectPath), scope: "project", profileId: profile.id },
    { name: profile.id + ":user", path: resolve(home, profile.userPath.replace(/^~\//, "")), scope: "user", profileId: profile.id },
  ]);
}

export async function runScan(options: ScanOptions): Promise<ScanReport> {
  if (options.installed && options.paths.length) throw new Error("--installed and --path select different scan roots. Choose one.");
  const paths = options.paths.length > 0 ? options.paths : [".agents/skills", ".claude/skills", ".cursor/skills"];
  const targets = options.installed ? await installedTargets() : paths.map(targetForPath);
  const inventory = await scanInventory(targets, options);
  return toScanReport(inventory);
}

export function renderScan(report: ScanReport, format: string | undefined): string {
  if (format === "junit") return renderJUnit(report, "scan");
  const outputFormat: OutputFormat = parseOutputFormat(format);
  if (outputFormat === "text" && report.targets.some(target => target.profileId)) {
    const targetByName = new Map(report.targets.map(target => [target.name, target]));
    const lines = ["SkillSync installed sources", "Scope: current project and user roots from the built-in profiles."];
    const findings = report.findings.filter(item => item.code.startsWith("inventory.duplicate-"));
    for (const item of findings) {
      const outcome = item.code === "inventory.duplicate-identical" ? "same content" : "different content";
      lines.push(`${item.skill} · ${outcome} · runtime selection unverified`);
      const claudeScopes = new Set<string>();
      for (const copy of item.evidence) {
        const target = targetByName.get(copy.target ?? "");
        if (target?.profileId === "claude-code") claudeScopes.add(target.scope);
        if (target) lines.push(`  ${target.profileId} · ${target.scope} · ${copy.digest ?? ""}`);
      }
      if (claudeScopes.has("user") && claudeScopes.has("project")) {
        lines.push("  Claude Code documented priority: user before project. Verify the active copy in /skills.");
      }
    }
    if (!findings.length) lines.push("No duplicate Skill names in the scanned roots.");
    const other = report.findings.filter(item => !item.code.startsWith("inventory.duplicate-"));
    for (const item of other) lines.push(`${item.code} · ${item.target ?? ""} · ${item.message}`);
    return formatOutput(lines.join("\n"), outputFormat);
  }
  return formatOutput(report, outputFormat);
}
