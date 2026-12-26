import assert from 'node:assert/strict';
const origin = process.argv[2] || 'https://my.awkward.space';
import { readFileSync } from 'node:fs';
if (process.env.EXPECTED_SHA) {
  const revision = await fetch(new URL('/preview-revision.txt', origin), {signal:AbortSignal.timeout(8000)});
  assert.equal((await revision.text()).trim(), process.env.EXPECTED_SHA, 'Waiting for current preview');
  if (!readFileSync('netlify.toml', 'utf8').includes('Content-Security-Policy')) process.exit(0);
}
for (const path of ['/', '/speaker/']) {
  const response = await fetch(new URL(path, origin), {signal: AbortSignal.timeout(12000)});
  assert.equal(response.status, 200);
  const headers = response.headers;
  assert.equal(headers.get('x-content-type-options'), 'nosniff');
  assert.equal(headers.get('x-frame-options'), 'DENY');
  assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  assert.match(headers.get('permissions-policy') || '', /camera=\(\)/);
  assert.match(headers.get('content-security-policy') || '', /frame-ancestors 'none'/);
  assert.match(await response.text(), /http-equiv="content-security-policy"[^>]*script-src[^>]*sha256-/i);
  console.log('Verified response policy for', response.url);
}
