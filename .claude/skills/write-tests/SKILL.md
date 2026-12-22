---
name: write-tests
description: 'Decide whether a change needs a test, write the test case, then the automated test with the same ID. Use when the user says test, test case, coverage, or why is this test failing, when adding or fixing risky behaviour, and before a refactor.'
---

# Write tests

**Read first:** `docs/engineering/testing.md`.

## 1. Should it be tested?

Check "What gets a test". Extend a test before adding a file.

## 2. Write the case

Add a row to `docs/engineering/test-cases.md`: the next free ID in its area, and one sentence a non-developer understands. New area, new prefix, such as `EVENT-01`.

## 3. Write the test

| Testing                     | Where                                                        |
| --------------------------- | ------------------------------------------------------------ |
| Dates, order, fields, links | `tests/unit/<file>.test.ts`                                  |
| What a visitor sees or does | `tests/e2e/<module>.spec.ts`                                 |
| A new kind of page          | Add its address to `pages` in `tests/e2e/every-page.spec.ts` |

- Start the name with the ID: `test('DATE-02 an event is upcoming on its own day', ...)`.
- Test edges: the first and last day, the day before and after.
- Pair every refusal with something similar that is accepted.
- Pass the day in, or set `SITE_TODAY`. Never depend on the real date or a real website.
- In the browser, find things by role, label or text. Let Playwright wait. No fixed pauses.

## 4. Prove it works

Break the rule on purpose, see the test fail, then put it back. Run `npm run ci`.

## Report

Cases added, the result, and which rule you broke to prove each one.
