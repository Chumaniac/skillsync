import { randomUUID } from "node:crypto";
import { lstat, realpath } from "node:fs/promises";
import { homedir } from "node:os";
import { isAbsolute, join, relative, resolve } from "node:path";

import { installedTargets } from "../cli/commands/scan.js";
import { planDigest, type ActionPlan } from "../domain/action-plan.js";
import { scanInventory } from "../domain/inventory.js";
import { applyActionPlan } from "../domain/patch-application.js";
import type { SkillFile } from "../domain/skill.js";
import { WorkbenchStateError, type Selection } from "./history.js";

type Copy = { id: string; name: string; profile: string; scope: string; path: string; digest: string };
const within = (root: string, target: string) => {
  const rest = relative(root, target);
  return !rest || (!rest.startsWith("..") && !isAbsolute(rest));
};

export class InstalledSkills {
  private project?: string;
  private copies: Copy[] = [];
  private previewed?: { id: string; source: Copy; target: Copy; plan: ActionPlan };

  private lastBackup?: { id: string; backup: string; scope: Selection; expected: string };
  constructor(private readonly stateDir: string, private readonly home = homedir()) {}

  async scan(path: unknown) {
    this.previewed = undefined;
    this.project = undefined;
    this.copies = [];
    if (typeof path !== "string" || !isAbsolute(path) || path.length > 4096) {
      throw new WorkbenchStateError("请输入项目的完整目录路径。");
    }
    const project = resolve(path);
    if (project === this.home || project === "/" || within(this.stateDir, project)
        || within(project, this.stateDir) || await realpath(project) !== project
        || !(await lstat(project)).isDirectory()) {
      throw new WorkbenchStateError("请选择独立的项目目录。");
    }
    const targets = await installedTargets(project, this.home);
    const inventory = await scanInventory(targets);
    const groups = inventory.findings.filter(row => row.code === "inventory.duplicate-drift"
      || row.code === "inventory.duplicate-identical").map(row => ({
      name: row.skill,
      differs: row.code === "inventory.duplicate-drift",
      copies: row.evidence.flatMap(record => {
        const target = targets.find(item => item.name === record.target);
        return target && record.root_path && record.digest ? [{
          id: randomUUID(), name: row.skill, profile: target.profileId ?? "", scope: target.scope,
          path: record.root_path, digest: record.digest,
        }] : [];
      }),
    }));
    this.project = project;
    this.copies = groups.flatMap(group => group.copies);
    return {groups, unresolved: inventory.findings.length - groups.length};
  }

  private async verified(copy: Copy) {
    if (await realpath(copy.path) !== copy.path || within(this.stateDir, copy.path)) {
      throw new WorkbenchStateError("副本路径已变化，请重新扫描。");
    }
    const meta = await lstat(copy.path);
    const inventory = await scanInventory([{ name: copy.profile, path: copy.path, scope: "explicit" }]);
    const skill = inventory.skills[0];
    if (!meta.isDirectory() || inventory.skills.length !== 1 || skill?.name !== copy.name
        || skill.digest !== copy.digest) {
      throw new WorkbenchStateError("副本内容已变化，请重新扫描。");
    }
    return {skill, identity: `${meta.dev}:${meta.ino}`};
  }

  async preview(sourceId: unknown, targetId: unknown) {
    this.previewed = undefined;
    const source = this.copies.find(copy => copy.id === sourceId);
    const target = this.copies.find(copy => copy.id === targetId);
    if (!source || !target || source.path === target.path || source.name !== target.name || source.digest === target.digest) {
      throw new WorkbenchStateError("请选择同名且内容不同的两个副本。");
    }
    const [keep, change] = await Promise.all([this.verified(source), this.verified(target)]);
    const members = (files: SkillFile[]) => new Map(files.filter(file => file.relativePath !== "SKILL.md")
      .map(file => [file.relativePath, file]));
    const a = members(keep.skill.files), b = members(change.skill.files);
    const differences = [...new Set([...a.keys(), ...b.keys()])].sort().flatMap(path => {
      const left = a.get(path), right = b.get(path);
      if (left?.isSymlink || right?.isSymlink) return [{path,kind:"link"}];
      if (!left) return [{path,kind:"target_only"}];
      if (!right) return [{path,kind:"source_only"}];
      if (left.mode !== right.mode || !left.content.equals(right.content)) return [{path,kind:"changed"}];
      return [];
    });
    if (differences.length) {
      return {id:null, canApply:false, differences:differences.slice(0,64), totalDifferences:differences.length};
    }
    const original = change.skill.files.find(file => file.relativePath === "SKILL.md");
    const replacement = keep.skill.files.find(file => file.relativePath === "SKILL.md");
    function text(file: SkillFile | undefined) {
      if (!file || file.isSymlink || file.content.length > 32 * 1024) {
        throw new WorkbenchStateError("只可预览不超过 32 KiB 的普通 SKILL.md 文本。");
      }
      return new TextDecoder("utf-8", {fatal:true,ignoreBOM:true}).decode(file.content);
    }
    const before = text(original), after = text(replacement);
    if (before === after || original!.mode !== replacement!.mode) {
      throw new WorkbenchStateError("当前差异超出正文替换范围，请人工处理。");
    }
    const changes: ActionPlan["changes"] = [{path:"SKILL.md", before, after, safety:"safe"}];
    const input = {schema_version:1 as const, rootPath:target.path, rootIdentity:change.identity,
      issueIds:[], changes, manualSteps:[]};
    const plan = {...input, generatedAt:new Date().toISOString(), planDigest:planDigest(input)};
    const id = randomUUID();
    this.previewed = {id, source, target, plan};
    return {id, canApply:true, file:"SKILL.md", before, after, source:source.profile, target:target.profile};
  }

  async apply(id: unknown, confirm: unknown, beginWrite: () => void) {
    const pending = this.previewed, project = this.project;
    this.previewed = undefined;
    if (!pending || pending.id !== id || confirm !== true || !project) {
      throw new WorkbenchStateError("请先核对计划并明确确认。");
    }
    await Promise.all([this.verified(pending.source), this.verified(pending.target)]);
    beginWrite();
    const backupRoot = join(this.stateDir,"repair-backups");
    const receipt = await applyActionPlan(pending.plan, {yes:true, backup:true, backupDirectory:backupRoot});
    const recoveryId = receipt.backupPath ? randomUUID() : undefined;
    if (receipt.backupPath && recoveryId && pending.plan.rootIdentity) {
      this.lastBackup = {id:recoveryId, backup:relative(backupRoot,receipt.backupPath).replaceAll("\\","/"),
        scope:{path:pending.target.path,identity:pending.plan.rootIdentity,kind:"skill",delivery:false},
        expected:pending.target.digest};
    }
    try {
      const updated = await this.scan(project);
      const group = updated.groups.find(item => item.name === pending.source.name);
      const source = group?.copies.find(copy => copy.path === pending.source.path);
      const target = group?.copies.find(copy => copy.path === pending.target.path);
      return {applied:true, recoveryId, changedPaths:receipt.changedPaths,
        rechecked:Boolean(source && target && source.digest === target.digest), ...updated};
    } catch {
      return {applied:true, recoveryId, changedPaths:receipt.changedPaths, rechecked:false, groups:[]};
    }
  }
  backup(id: unknown) {
    const record = this.lastBackup;
    if (!record || id !== record.id) throw new WorkbenchStateError("本次备份入口已失效，请按原目录查询修复备份。");
    return record;
  }

}
