import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { runCli } from "../../src/cli/index";

describe("skillsync scan", () => {
  it("emits a JSON inventory for an explicit path", async () => {
    const root = await mkdtemp(join(tmpdir(), "skillsync-scan-"));
    const skillRoot = join(root, "review");
    await mkdir(skillRoot, { recursive: true });
    await writeFile(join(skillRoot, "SKILL.md"), "---\nname: review\n---\n");

    const result = await runCli(["scan", "--path", root, "--format", "json"]);

    expect(result.exitCode).toBe(0);
    const report = JSON.parse(result.stdout) as {
      skills: Array<{ name: string; digest: string }>;
    };
    expect(report.skills).toHaveLength(1);
    expect(report.skills[0]?.name).toBe("review");
    expect(report.skills[0]?.digest).toMatch(/^sha256:/);
    expect(result.stdout).not.toContain(root);
    expect(report.skills[0]).toHaveProperty("rootPath", "<local-path>");
    expect(report.skills[0]).toHaveProperty("skillMdPath", "<local-path>");
  });
});

it("lets CI gate drift with consistent process and report status", async () => {
  const paths = ["fixtures/provenance/duplicate-a/skills", "fixtures/provenance/duplicate-b/skills"];
  const scan = (...args: string[]) => runCli(["scan", "--path", ...paths, ...args]);
  const gated = await scan("--fail-on-drift", "--format", "json");
  expect(gated.exitCode).toBe(1);
  expect(JSON.parse(gated.stdout).exitCode).toBe(1);
  expect((await scan("--fail-on-drift", "--format", "junit")).stdout).toContain('failures="1"');
  expect((await scan("--format", "json")).exitCode).toBe(0);
  const same = await runCli(["scan", "--path", paths[0]!, paths[0]!, "--fail-on-drift", "--format", "json"]);
  expect(same.exitCode).toBe(0);
  expect(JSON.parse(same.stdout).exitCode).toBe(0);
});

it("shows the scope, documented priority and drift without exposing local paths", async () => {
  const { scanInventory } = await import("../../src/domain/inventory");
  const { renderScan, toScanReport } = await import("../../src/cli/commands/scan");
  const inventory = await scanInventory([
    { name: "claude-code:project", path: "fixtures/provenance/duplicate-a/skills", profileId: "claude-code", scope: "project" },
    { name: "claude-code:user", path: "fixtures/provenance/duplicate-b/skills", profileId: "claude-code", scope: "user" },
  ]);
  const summary = renderScan(toScanReport(inventory), "text");
  expect(summary).toContain("review · different content · runtime selection unverified");
  expect(summary).toContain("claude-code · project");
  expect(summary).toContain("claude-code · user");
  expect(summary).toContain("user before project");
  expect(summary).not.toContain(process.cwd());
});
