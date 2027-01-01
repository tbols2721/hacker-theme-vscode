import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, renameSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../.github/scripts/release-eligibility.sh', import.meta.url));
const bootstrapPaths = [
  '.github/workflows/package.yml', '.github/scripts/release-eligibility.sh',
  'tests/release-eligibility.test.mjs', '.vscodeignore',
];

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'electric-release-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore','pipe','pipe'] }).trim();
  git('init', '-q');
  git('config', 'user.name', 'Synthetic test');
  git('config', 'user.email', 'synthetic@example.invalid');
  function put(path, content = 'new content\n') {
    mkdirSync(dirname(join(cwd, path)), { recursive: true });
    writeFileSync(join(cwd, path), content);
  }
  function commit() { git('add', '-A'); git('commit', '-qm', 'fixture'); return git('rev-parse', 'HEAD'); }
  put('themes/theme.json', '{}\n');
  put('README.md', 'readme\n');
  const base = commit();
  function classify(before, after, bootstrap = null) {
    // Test the shell function with a synthetic bootstrap SHA; production
    // entry point hard-codes the real, immutable baseline.
    const args = bootstrap === null ? [script, before, after] :
      ['-c', 'source "$1"; classify_release "$2" "$3" "$4"', '_', script, before, after, bootstrap];
    const res = spawnSync('bash', args, { cwd, encoding: 'utf8' });
    return { status: res.status, out: res.stdout.trim() };
  }
  return { cwd, git, put, commit, base, classify };
}

test('only PIPELINE.md is skipped; other documentation is payload', t => {
  const f = fixture(t);
  f.put('PIPELINE.md'); const docs = f.commit();
  assert.deepEqual(f.classify(f.base, docs), { status: 0, out: 'publish=false' });
  f.put('README.md', 'new readme\n'); const readme = f.commit();
  assert.deepEqual(f.classify(docs, readme), { status: 0, out: 'publish=true' });
});

test('whole push diff detects earlier runtime changes in a multi-commit push', t => {
  const f = fixture(t);
  f.put('themes/theme.json', '{"new":true}\n'); f.commit();
  f.put('PIPELINE.md'); const head = f.commit();
  assert.deepEqual(f.classify(f.base, head), { status: 0, out: 'publish=true' });
});

test('moving a payload file into approved docs path still publishes', t => {
  const f = fixture(t);
  renameSync(join(f.cwd,'themes/theme.json'), join(f.cwd,'PIPELINE.md'));
  const head = f.commit();
  assert.deepEqual(f.classify(f.base, head), { status: 0, out: 'publish=true' });
});

test('arbitrary pathname containing newline does not match docs allowlist', t => {
  const f = fixture(t);
  f.put('PIPELINE.md\n'); const head = f.commit();
  assert.deepEqual(f.classify(f.base, head), { status: 0, out: 'publish=true' });
});

test('only exact bootstrap baseline and four paths are skipped', t => {
  const f = fixture(t);
  for (const p of bootstrapPaths) f.put(p);
  const head = f.commit();
  assert.deepEqual(f.classify(f.base, head, f.base), { status: 0, out: 'publish=false' });
  assert.deepEqual(f.classify(f.base, head), { status: 0, out: 'publish=true' });
  f.put('PIPELINE.md'); const later = f.commit();
  assert.deepEqual(f.classify(f.base, later, f.base), { status: 0, out: 'publish=true' });
  assert.deepEqual(f.classify(head, later, f.base), { status: 0, out: 'publish=false' });
});

test('bootstrap subset or additional runtime change publishes', t => {
  const f = fixture(t);
  f.put(bootstrapPaths[0]); const partial = f.commit();
  assert.deepEqual(f.classify(f.base, partial, f.base), { status: 0, out: 'publish=true' });
  for (const p of bootstrapPaths.slice(1)) f.put(p);
  f.put('themes/theme.json', '{"new":true}\n'); const mixed = f.commit();
  assert.deepEqual(f.classify(f.base, mixed, f.base), { status: 0, out: 'publish=true' });
});

test('unknown, malformed, empty, wrong head and nonancestor diffs fail closed', t => {
  const f = fixture(t);
  f.put('PIPELINE.md'); const head = f.commit();
  f.git('tag', '-a', 'fixture-base', f.base, '-m', 'fixture');
  f.git('tag', '-a', 'fixture-head', head, '-m', 'fixture');
  const baseTag = f.git('rev-parse', 'refs/tags/fixture-base');
  const headTag = f.git('rev-parse', 'refs/tags/fixture-head');
  for (const [before, after] of [
    [baseTag, head], [f.base, headTag],
    ['0'.repeat(40), head], ['not-a-commit', head], [head, head],
    [f.base, f.base], [f.base, '1'.repeat(40)],
  ]) {
    const result = f.classify(before, after);
    assert.notEqual(result.status, 0);
    assert.equal(result.out, '');
  }
  f.git('checkout', '--detach', f.base);
  f.put('other.md'); const sibling = f.commit();
  assert.deepEqual(f.classify(head, sibling), { status: 1, out: '' });
});
