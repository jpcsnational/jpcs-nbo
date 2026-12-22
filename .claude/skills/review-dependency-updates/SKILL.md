---
name: review-dependency-updates
description: 'Review Dependabot pull requests and the health of our packages. Use when the user says dependabot, can I merge this update, outdated, upgrade, audit, vulnerability, or a dependency PR is failing.'
---

# Review package updates

## 1. List them

```bash
gh pr list --base testing --search "author:app/dependabot" --json number,title,mergeable,statusCheckRollup
npm outdated
npm audit
```

## 2. For each one

- Name the packages **we** use that changed, with old and new versions.
- **Patch:** green checks are enough. **Minor:** read the release notes. **Major:** read the upgrade guide and search our code for everything it changes.
- For minor and major, run it here: `gh pr checkout <number>`, `npm ci`, `npm run ci`, then look at the site.
- These move together: `next` with `eslint-config-next`, `react` with `react-dom` and their types, `tailwindcss` with `@tailwindcss/postcss`.
- After a Playwright update, run `npx playwright install chromium webkit`.

## 3. Recommend

| Package | From, to | Affects us? | Checks | Do  |
| ------- | -------- | ----------- | ------ | --- |

**Merge** when it is green and nothing we use changed. **Hold** when our code must change: name the files. **Close** when it is replaced by another update.

Flag packages with no release in a year, or that we no longer use. Never merge, and never run `npm audit fix --force`.

## Report

The table, unhealthy packages, and suggested next steps.
