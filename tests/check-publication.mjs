// Run in CI or locally. Temporary fixtures exercise the actual Astro route and indexes.
import { writeFileSync, unlinkSync, existsSync, readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const files = [];
try {
  for (const [slug, draft, date] of [
    ['test-unreleased-draft', true, '2020-01-01'],
    ['test-unreleased-future', false, '2999-01-01'],
    ['test-published-control', false, '2020-01-01'],
  ]) {
    const file = 'src/content/blog/' + slug + '.md';
    writeFileSync(file, `---\ntitle: ${slug}\ndraft: ${draft}\ndate: ${date}\n---\nTest\n`, { flag: 'wx' });
    files.push(file);
  }
  execFileSync('npm', ['run', 'build'], {stdio:'inherit'});
  assert(existsSync('dist/blog/test-published-control/index.html'));
  for (const path of readdirSync('dist', {recursive:true})) {
    if (/\.(html|xml)$/.test(path)) {
      assert(!path.includes('test-unreleased'));
      assert(!readFileSync('dist/' + path, 'utf8').includes('test-unreleased'), path);
    }
  }
} finally {
  for (const file of files) unlinkSync(file);
}
