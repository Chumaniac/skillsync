/** Check the actual npm file list before either source CI or release publication. */
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import process from 'node:process';
import console from 'node:console';
import {URL} from 'node:url';
const [pack] = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const version = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
if (pack?.name !== '@chumanic/skillsync' || pack.version !== version || pack.filename !== `chumanic-skillsync-${version}.tgz`) throw Error('Package identity mismatch');
const allowed = /^(dist\/|runner\/|profiles\/|templates\/|fixtures\/(behavior|product|runner|policy)\/|config\/|docs\/[^/]+[.]md$|README(?:[.]en)?[.]md$|LICENSE$|CHANGELOG[.]md$|package[.]json$)/;
if (!Array.isArray(pack.files) || !pack.files.length || pack.files.length > 5000) throw Error('Package file capacity invalid');
const names = new Set(); let total = 0;
for (const file of pack.files) {
  if (typeof file.path !== 'string' || file.path.length > 1024 || file.path.includes('\\') || !allowed.test(file.path) || names.has(file.path) || file.path.split('/').some(part => !part || part === '..' || part.startsWith('.') && part !== '.skillsync') || !Number.isSafeInteger(file.size) || file.size < 0 || file.size > 8*1024**2) throw Error('Unexpected public package file');
  names.add(file.path); total += file.size;
}
if (total > 64*1024**2) throw Error('Package byte capacity invalid');
// Use the same offline contract in source CI, release packaging and the optional SkillTape checkout.
const fixture = 'fixtures/product/tenant-reconciliation';
const contract = fixture + '/contract.json';
const cli = 'dist/cli/index.js';
for (const file of [cli, contract, ...['allocations.csv', 'expected.csv', 'summary.json'].map(name => fixture + '/artifacts/' + name)]) {
  if (!names.has(file)) throw Error('Package is missing a required artifact-check file: ' + file);
}
const root = fileURLToPath(new URL('../', import.meta.url));
const offline = process.argv.includes('--offline-pack');
if (process.argv[3] && process.argv[3] !== '--offline-pack') {
  const partner = fs.lstatSync(process.argv[3]);
  const canonical = fs.readFileSync(new URL('../' + contract, import.meta.url));
  if (!partner.isFile() || partner.size !== canonical.length || !fs.readFileSync(process.argv[3]).equals(canonical)) {
    throw Error('SkillTape contract differs from the packaged v1 fixture');
  }
}
function verifyRuntime(directory) {
  const report = JSON.parse(execFileSync(process.execPath, [cli, 'artifacts', '--contract', contract,
    '--path', fixture + '/artifacts', '--format', 'json'], {cwd: directory, encoding: 'utf8', timeout: 15000}));
  const [check] = report.reconciliations ?? [];
  if (report.schema !== 'skillsync.artifacts-report/v1' || report.exitCode !== 0 ||
      report.execution !== 'not-run' || report.provenance !== 'not-authenticated' ||
      report.receipt_binding !== 'not-provided' || check?.status !== 'passed' ||
      check.sourceKeys !== 2 || check.targetKeys !== 2 || check.valueMismatches !== 0) {
    throw Error('CLI artifact reconciliation capability check failed');
  }
}

if (offline) {
  // Only unpack an archive generated here. The caller's inventory never selects an executable.
  const stage = fs.mkdtempSync(join(tmpdir(), 'skillsync-offline-'));
  try {
    const [actual] = JSON.parse(execFileSync('npm', ['pack', '--ignore-scripts', '--json',
      '--pack-destination', stage], {cwd: root, encoding: 'utf8', timeout: 60000}));
    if (actual.filename !== pack.filename || JSON.stringify(actual.files) !== JSON.stringify(pack.files) ||
        (pack.integrity && actual.integrity !== pack.integrity)) throw Error('Packed files differ from the reviewed inventory');
    execFileSync('tar', ['-xzf', join(stage, pack.filename)], {cwd: stage, timeout: 30000});
    const directory = join(stage, 'package');
    fs.copyFileSync(join(root, 'package-lock.json'), join(directory, 'package-lock.json'));
    execFileSync('npm', ['ci', '--offline', '--ignore-scripts', '--omit=dev', '--no-audit', '--no-fund'],
      {cwd: directory, timeout: 60000});
    verifyRuntime(directory);
  } finally {
    fs.rmSync(stage, {recursive: true, force: true});
  }
} else {
  verifyRuntime(root);
}
console.log(`Validated ${pack.files.length} public files for ${pack.name}@${version}`);
