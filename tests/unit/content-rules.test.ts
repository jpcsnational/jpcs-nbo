import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isPublished, newestFirst, soonestFirst } from '../../src/lib/content-rules.ts';

const days = [{ date: '2026-12-20' }, { date: '2027-03-14' }, { date: '2026-11-05' }];

test('CONTENT-01 drafts are never shown', () => {
  assert.equal(isPublished({ status: 'draft' }), false);
  assert.equal(isPublished({ status: 'published' }), true);
});

test('CONTENT-02 posts run newest first and events soonest first', () => {
  const dates = (sorted: typeof days) => sorted.map(({ date }) => date);
  assert.deepEqual(dates(days.toSorted(newestFirst)), ['2027-03-14', '2026-12-20', '2026-11-05']);
  assert.deepEqual(dates(days.toSorted(soonestFirst)), ['2026-11-05', '2026-12-20', '2027-03-14']);
});
