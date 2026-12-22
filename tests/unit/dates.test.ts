import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatDate, formatTime, isPast, isWithin, today } from '../../src/lib/dates.ts';

test('DATE-01 the day changes at midnight in Manila, not in UTC', () => {
  assert.equal(today(new Date('2027-03-14T15:59:59Z')), '2027-03-14');
  assert.equal(today(new Date('2027-03-14T16:00:00Z')), '2027-03-15');
});

test('DATE-02 an event is upcoming on its own day and past the day after', () => {
  assert.equal(isPast('2027-03-14', '2027-03-14'), false);
  assert.equal(isPast('2027-03-14', '2027-03-15'), true);
});

test('DATE-03 an announcement shows on its first and last day, and not outside them', () => {
  const shows = (day: string) => isWithin('2027-02-01', '2027-02-28', day);
  assert.deepEqual(['2027-01-31', '2027-02-01', '2027-02-28', '2027-03-01'].map(shows), [
    false,
    true,
    true,
    false,
  ]);
});

test('DATE-04 dates and times are written for readers', () => {
  assert.equal(formatDate('2027-03-14'), '14 March 2027');
  assert.deepEqual(['00:05', '09:00', '12:00', '13:30'].map(formatTime), [
    '12:05 AM',
    '9:00 AM',
    '12:00 PM',
    '1:30 PM',
  ]);
});
