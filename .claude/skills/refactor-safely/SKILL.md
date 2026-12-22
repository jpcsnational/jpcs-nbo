---
name: refactor-safely
description: 'Simplify, dedupe, rename or move code without changing what it does. Use when the user says refactor, clean up, simplify, duplicate, extract, rename, "are we overengineering", or remove unused code.'
---

# Refactor safely

**Read first:** `docs/engineering/coding-principles.md`.

1. **Find every copy and every use.** Search for the name, and for text that builds it. Two pieces that follow different rules are not duplicates.
2. **Pin today's behaviour.** The tests that cover it must pass before you start. Add one if nothing does.
3. **Make it one.** Fewer files, layers and options. Delete the old copy in the same change.
4. **Prove nothing changed.** `npm run ci` passes and the pages look the same.

Keep a refactor apart from features and fixes. A bug found on the way gets its own commit and test. Stay inside what the user agreed to.

## Report

What was merged or deleted, the tests that pinned it, and anything that looks unused but could not be proven.
