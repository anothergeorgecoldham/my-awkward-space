import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

// A median reduces the effect of CPU and network contention on shared runners.
const scores = [];
for (let run = 1; run <= 3; run++) {
  const file = `node_modules/.cache/lighthouse-${run}.json`;
  execFileSync('node_modules/.bin/lighthouse', [
    'http://127.0.0.1:4173/', '--only-categories=performance', '--quiet',
    '--chrome-flags=--headless --disable-dev-shm-usage', '--output=json', '--output-path=' + file
  ], { stdio: 'inherit' });
  const report = JSON.parse(readFileSync(file, 'utf8'));
  const performance = report.categories.performance;
  assert(Number.isFinite(performance.score), 'Missing Lighthouse score');
  scores.push(performance.score);
  console.log('Mobile performance', performance.score);
  for (const {id, weight} of performance.auditRefs) {
    if (weight) console.log(id, report.audits[id].displayValue);
  }
}
const median = scores.sort((a, b) => a - b)[1];
assert(median >= 0.8, 'Median mobile performance below 80 (' + median + ')');
