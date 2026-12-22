// The rules for what is shown and in what order. Kept apart from content.ts so they can be tested.

export const isPublished = (entry: { status: 'draft' | 'published' }) =>
  entry.status === 'published';

export const newestFirst = (a: { date: string }, b: { date: string }) =>
  b.date.localeCompare(a.date);

export const soonestFirst = (a: { date: string }, b: { date: string }) =>
  a.date.localeCompare(b.date);
