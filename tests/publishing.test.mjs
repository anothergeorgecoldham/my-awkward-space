import test from 'node:test';
import assert from 'node:assert/strict';
import { publishable } from '../src/utils/publishing.mjs';

test('only explicitly released articles with valid dates are public', () => {
  const now = new Date('2026-02-28T16:00:00Z');
  const date = '2026-03-01';
  assert.equal(publishable({draft:false, date:new Date(date)}, now), true);
  assert.equal(publishable({draft:false, date:date+"T00:00:00.000Z"}, now), true);
  for (const draft of [true, 'false', undefined, null]) {
    assert.equal(publishable({draft, date}, now), false);
  }
  for (const invalid of [undefined, '2026-02-30', '2026-03-02', 'invalid']) {
    assert.equal(publishable({draft:false, date:invalid}, now), false);
  }
  assert.equal(publishable({draft:false, date}, now), true);
  assert.equal(publishable({draft:false, date}, new Date(+now - 1)), false);
});
