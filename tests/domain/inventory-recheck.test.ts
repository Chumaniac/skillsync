import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test, vi } from "vitest";
import { scanInventory } from "../../src/domain/inventory";

const stats = vi.hoisted(() => ({ active: 0, peak: 0, change: false }));
vi.mock("node:fs/promises", async (importOriginal) => {
  const fs = await importOriginal<typeof import("node:fs/promises")>();
  return { ...fs, lstat: async (path: string) => {
    stats.peak = Math.max(stats.peak, ++stats.active);
    try {
      const metadata = await fs.lstat(path);
      if (stats.change && stats.active > 1) metadata.size++;
      return metadata;
    } finally { stats.active--; }
  } };
});

test("the second pass is bounded, drains on drift and returns no partial inventory", async () => {
  const root = await mkdtemp(join(tmpdir(), "recheck-"));
  try {
    await writeFile(join(root, "SKILL.md"), "---\nname: sample\ndescription: synthetic\n---\n");
    for (let i = 0; i < 19; i++) await writeFile(join(root, String(i)), "sample");
    const target = { name: "test", scope: "explicit" as const, path: root };
    expect((await scanInventory([target])).skills).toHaveLength(1);
    expect(stats.peak).toBeGreaterThan(1);
    expect(stats.peak).toBeLessThanOrEqual(4);
    stats.change = true;
    await expect(scanInventory([target])).rejects.toMatchObject({code: "inventory.changed"});
    expect(stats.active).toBe(0);
  } finally {
    stats.change = false;
    await rm(root, { recursive: true, force: true });
  }
});
