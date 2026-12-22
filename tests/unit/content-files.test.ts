import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseEntry } from '../../src/lib/content-files.ts';
import { eventSchema } from '../../src/lib/schemas.ts';

const fields = {
  title: 'Assembly',
  date: '2027-03-14',
  time: "'13:30'",
  venue: 'Hall',
  status: 'published',
};
const file = (changes: Record<string, string | undefined> = {}) =>
  `---\n${Object.entries({ ...fields, ...changes })
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `${name}: ${value}`)
    .join('\n')}\n---\n\nThe text.\n`;

test('CONTENT-03 a file becomes its fields, its address and its text', () => {
  for (const text of [file(), file().replaceAll('\n', '\r\n')]) {
    const event = parseEntry(eventSchema, 'assembly.md', text);
    assert.equal(event.slug, 'assembly');
    assert.equal(event.date, '2027-03-14');
    assert.equal(event.time, '13:30');
    assert.equal(event.body.trim(), 'The text.');
  }
});

test('CONTENT-04 a missing, wrong or misspelled field stops the build and names the file', () => {
  for (const changes of [
    { venue: undefined },
    { date: '2027-02-30' },
    { time: "'1:30 PM'" },
    { status: 'live' },
    { registrationLink: 'http://example.com' },
    { registrationLnk: 'https://example.com' },
  ]) {
    assert.throws(
      () => parseEntry(eventSchema, 'assembly.md', file(changes)),
      /assembly\.md/,
      JSON.stringify(changes),
    );
  }
});
