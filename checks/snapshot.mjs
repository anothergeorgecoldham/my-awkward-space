import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sessions = JSON.parse(readFileSync('src/data/sessions.json', 'utf8'));
const page = readFileSync('dist/speaker/index.html', 'utf8');
const talks = page.split('id="talks"')[1]?.split('</section>')[0];
assert(sessions.length > 0 && talks, 'Missing snapshot or talk catalogue');
assert.equal(talks.match(/<details\b/g)?.length, sessions.length);
assert.equal(talks.match(/class="abstract"/g)?.length, sessions.length);
