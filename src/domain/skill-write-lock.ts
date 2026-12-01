import { lstat, mkdir, rmdir } from 'node:fs/promises';
import { userInfo } from 'node:os';
import { join } from 'node:path';

/** All cooperating processes under this user share a lock for the real directory identity. */
export async function withSkillWriteLock<T>(root: string, operation: () => Promise<T>): Promise<T> {
  const rootInfo = await lstat(root);
  if (!rootInfo.isDirectory() || rootInfo.isSymbolicLink()) throw new Error('Skill directory changed before acquiring the write lock.');
  const { homedir, uid } = userInfo();
  // A graphical child may have a stripped environment. Use the OS account
  // home instead of HOME or TMPDIR so CLI and desktop share the same lock.
  const appState = join(homedir, '.skillsync');
  const locks = join(appState, 'write-locks');
  for (const path of [appState, locks]) {
    await mkdir(path, { recursive: true, mode: 0o700 });
    const info = await lstat(path);
    if (!info.isDirectory() || info.isSymbolicLink() ||
        (uid >= 0 && (info.uid !== uid || (info.mode & 0o022) !== 0))) {
      throw new Error('SkillSync write lock storage is unavailable.');
    }
  }
  const slot = join(locks, `${rootInfo.dev}-${rootInfo.ino}`);
  try {
    await mkdir(slot, { mode: 0o700 });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
      throw new Error('Skill directory has a write lock. Check for an active repair or interrupted process before retrying.');
    }
    throw error;
  }
  const lease = await lstat(slot);
  try {
    const current = await lstat(root);
    if (!current.isDirectory() || current.dev !== rootInfo.dev || current.ino !== rootInfo.ino) {
      throw new Error('Skill directory changed while acquiring the write lock.');
    }
    return await operation();
  } finally {
    const current = await lstat(slot).catch(() => undefined);
    if (current?.isDirectory() && current.dev === lease.dev && current.ino === lease.ino) {
      // Cleanup failure leaves a conservative lock. Preserve the original apply receipt or error.
      await rmdir(slot).catch(() => undefined);
    }
  }
}
