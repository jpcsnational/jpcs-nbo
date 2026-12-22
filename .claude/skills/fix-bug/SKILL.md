---
name: fix-bug
description: 'Fix anything broken: an error, a blank or wrong page, a layout that breaks, wrong dates, a failing test, build or GitHub check, or "it used to work". Use before editing any code to fix a defect. Reproduce first, name the cause, write a failing test, then make the smallest fix.'
---

# Fix a bug

## 1. Reproduce it

Get the address, device and steps. Then read the real evidence: the terminal, the browser console, the failing check's log (`gh run view --log-failed`), and `git log -p -5 -- <file>`.

| Symptom                              | Look at first                                                       |
| ------------------------------------ | ------------------------------------------------------------------- |
| Build stops and names a content file | The field in that file, then `src/lib/schemas.ts`                   |
| Entry does not show                  | Its status and date, then the query                                 |
| Off by one day                       | Dates must stay `YYYY-MM-DD` text and use `today()`                 |
| Fails only on GitHub                 | Node version, letter case in file names, `npm ci`                   |
| Fails only on iPhone                 | Run the `phone` project, which uses Safari's engine                 |
| Hydration error                      | Something that differs between server and browser, such as the time |

## 2. Name four things

The **symptom**, the **cause**, the **exact line** and the **fix**. If you cannot name the cause, keep looking. Never patch the symptom.

## 3. Write a failing test

Add a case with `write-tests` and watch it fail for the right reason. For a purely visual bug, take a measurement or screenshot instead.

## 4. Make the smallest fix

No refactoring or cleanup in the same change. Suggest it afterwards.

## 5. Check

The new test and `npm run ci` pass. Repeat the original steps.

## Report

Symptom, cause with `file:line`, fix, and the test that guards it.
