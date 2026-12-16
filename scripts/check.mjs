import assert from 'node:assert/strict';
import { readFile, realpath, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const online = process.argv.includes('--online');
const catalog = JSON.parse(await readFile('.claude-plugin/marketplace.json', 'utf8'));
assert.equal(catalog.name, 'somnia-plugins-official');
const names = new Set();
const local = new Set();

function relative(path) {
  assert.equal(typeof path, 'string');
  const value = path.replace(/^\.\//, '');
  assert(value.split('/').every(part => /^[\w.-]+$/.test(part) && !part.endsWith('.')), path);
  return value;
}

async function read(base, file) {
  const target = base + '/' + relative(file);
  if (base.startsWith('https://')) {
    const url = target.replace(/^https:\/\/raw\.githubusercontent\.com\/([^/]+\/[^/]+)\/([a-f0-9]{40})\/(.+)$/, 'https://api.github.com/repos/$1/contents/$3?ref=$2');
    const response = await fetch(url, { headers: { Accept: 'application/vnd.github.raw+json' },
      redirect: 'error', signal: AbortSignal.timeout(20000) });
    assert(response.ok, target + ' HTTP ' + response.status);
    return Buffer.from(await response.arrayBuffer());
  }
  assert.equal(await realpath(target), resolve(target));
  return readFile(target);
}

for (const { name, version, source, logo, description } of catalog.plugins) {
  assert(/^[a-z0-9][a-z0-9-]*$/.test(name) && !name.startsWith('builtin-') && !names.has(name), name);
  names.add(name);
  assert(description?.trim(), name);
  let base;
  const official = typeof source === 'string';
  if (official) {
    assert.equal(source, './plugins/' + name);
    local.add(name);
    base = relative(source);
    assert.match(version, /^\d+\.\d+\.\d+$/);
  } else {
    assert(['git-subdir', 'github', 'url'].includes(source.source));
    const repo = source.source === 'github' ? source.repo :
      /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\.git$/.exec(source.url)?.[1];
    assert(repo && /^[\w-]+\/[\w.-]+$/.test(repo) && !repo.endsWith('.'), name);
    assert.match(source.sha, /^[0-9a-f]{40}$/);
    if (source.source === 'git-subdir') assert(source.path);
    base = 'https://raw.githubusercontent.com/' + repo + '/' + source.sha +
      (source.path ? '/' + relative(source.path) : '');
  }
  if (official || online) {
    const manifest = JSON.parse(await read(base, '.claude-plugin/plugin.json'));
    assert.equal(manifest.name, name);
    if (version) assert.equal(manifest.version, version);
  }
  if (logo) {
    assert(Object.keys(logo).length === 1 && (logo.plugin || logo.marketplace), name);
    const file = relative(logo.plugin || logo.marketplace);
    assert(file.endsWith('.png'));
    if (logo.marketplace) assert(file.startsWith('logos/'));
    if (official || online || logo.marketplace) {
      const png = await read(logo.marketplace ? '.' : base, file);
      assert(png.length <= 5242880 && png.subarray(0, 8).toString('hex') === '89504e470d0a1a0a', file);
    }
  }
  console.log(name, official ? 'official' : source.sha);
}
for (const entry of await readdir('plugins', { withFileTypes: true })) {
  if (entry.isDirectory()) assert(local.has(entry.name), 'Unlisted plugin: ' + entry.name);
}
console.log('Catalog OK (' + names.size + ')');
