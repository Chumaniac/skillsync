import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, mkdtemp, realpath, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { withSkillWriteLock } from '../../src/domain/skill-write-lock.js';

it('blocks aliases of the same root, allows other roots, and releases on failure', async () => {
  const base = await mkdtemp(join(tmpdir(), 'skillsync-lock-test-'));
  try {
    const first = join(base, 'first');
    const second = join(base, 'second');
    const alias = join(base, 'alias');
    await mkdir(first);
    await mkdir(second);
    await symlink(first, alias, 'junction');
    await expect(withSkillWriteLock(await realpath(first), async () => {
      await expect(withSkillWriteLock(await realpath(alias), async () => 'invalid')).rejects.toThrow('has a write lock');
      await expect(withSkillWriteLock(await realpath(second), async () => 'different')).resolves.toBe('different');
      const modulePath = new URL('../../dist/domain/skill-write-lock.js', import.meta.url).href;
      const code = `import { withSkillWriteLock } from ${JSON.stringify(modulePath)};
        await withSkillWriteLock(${JSON.stringify(await realpath(first))}, async () => 'invalid');`;
      await expect(promisify(execFile)(process.execPath, ['--input-type=module', '-e', code], {
        env: { ...process.env, HOME: base, TMPDIR: base },
      })).rejects.toThrow('has a write lock');
      throw new Error('repair interrupted');
    })).rejects.toThrow('repair interrupted');
    await expect(withSkillWriteLock(await realpath(first), async () => 'recovered')).resolves.toBe('recovered');
  } finally {
    await rm(base, { recursive: true, force: true });
  }
});
