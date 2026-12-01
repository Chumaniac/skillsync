import { lstat, realpath } from 'node:fs/promises';
import { isAbsolute, join, relative, sep } from 'node:path';
import { runVerification } from '../cli/commands/verify.js';
import { scanStagedWorkspace } from '../sandbox/workspace-tree.js';
import { WorkbenchStateError } from './history.js';

const limits = { maxFiles: 512, maxFileBytes: 2 * 1024 * 1024, maxTotalBytes: 8 * 1024 * 1024 };
type Inspection = { summary: Awaited<ReturnType<typeof runVerification>>['summary']; exitCode: number };

function contains(parent: string, child: string): boolean {
  const path = relative(parent, child);
  return path === '' || (path !== '..' && !path.startsWith('..' + sep) && !isAbsolute(path));
}

export class ParallelInspector {
  private readonly running = new Map<string, Promise<Inspection>>();

  constructor(private readonly stateDir: string, private readonly home: string) {}

  async inspect(value: unknown): Promise<Inspection | undefined> {
    if (typeof value !== 'string' || !isAbsolute(value) || value.length > 4096 || /[\p{Cc}]/u.test(value)) {
      throw new WorkbenchStateError('请输入 Skill 目录的完整路径。');
    }
    const path = await realpath(value);
    if (contains(path, this.home) || contains(path, this.stateDir) || contains(this.stateDir, path)) {
      throw new WorkbenchStateError('请选择单个 Skill 目录，避开主目录和私有历史。');
    }
    const root = await lstat(path);
    if (!root.isDirectory() || root.isSymbolicLink()) throw new WorkbenchStateError('请选择 Skill 目录。');
    const identity = `${root.dev}:${root.ino}`;
    const current = this.running.get(identity);
    if (current) return this.resultFor(value, path, current);
    if (this.running.size >= 2) return undefined;
    const operation = this.verify(path, identity);
    this.running.set(identity, operation);
    try {
      return await this.resultFor(value, path, operation);
    } finally {
      this.running.delete(identity);
    }
  }

  private async resultFor(original: string, path: string, operation: Promise<Inspection>): Promise<Inspection> {
    const result = await operation;
    if (await realpath(original) !== path) throw new WorkbenchStateError('目录路径在核验期间发生变化，请重新核验。');
    return result;
  }

  private async verify(path: string, identity: string): Promise<Inspection> {
    const manifest = await lstat(join(path, 'SKILL.md')).catch(() => undefined);
    if (!manifest?.isFile() || manifest.isSymbolicLink()) throw new WorkbenchStateError('目录中需要有普通 SKILL.md 文件。');
    const before = await scanStagedWorkspace(path, { limits });
    const report = await runVerification({ paths: [path], targets: ['codex'] });
    const after = await scanStagedWorkspace(path, { limits });
    const root = await lstat(path);
    if (before.digest !== after.digest || `${root.dev}:${root.ino}` !== identity) {
      throw new WorkbenchStateError('核验期间目录或文件发生了变化，请重新核验。');
    }
    return { summary: report.summary, exitCode: report.exitCode };
  }
}
