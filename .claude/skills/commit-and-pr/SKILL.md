---
name: commit-and-pr
description: 'Commit work, push it and open a pull request, or open a release from testing to main. Use when the user says commit, push, open a PR, ship, release, or start a branch. Named files only, 1 to 5 commits, no AI attribution lines, and never merge.'
---

# Commit and open a pull request

**Read first:** `docs/workflow/git-and-prs.md`.

## 1. Branch

Work never happens on `main` or `testing`. One branch is one task. If the changes hold two tasks, ask which to split out. Before pushing to an existing branch, check its pull request is still open: `gh pr view --json state`.

## 2. Look at everything

Run `git status`, `git diff` and `git diff --cached`. Stop and tell the user about secrets, `.env` files, personal details, large files, leftovers from rejected work, or files you did not expect.

## 3. Check

Run `npm run ci`. Never commit around a failure and never use `--no-verify`.

## 4. Commit

- Stage files by name. Never `git add .` or `-A`.
- Write `type(scope): what it does`. Add a body only when the reason is not obvious.
- No `Co-Authored-By`, "Generated with" or session links.
- Fold a fix-up into the commit it fixes: `--amend` if it is not pushed yet.
- Count with `git log --oneline origin/testing..HEAD`. Above 5, suggest combining them first.

## 5. Open the pull request

1. `git fetch origin`. If the branch is behind, merge `origin/testing` into it.
2. `git push -u origin <branch>`. Never force.
3. Fill in `.github/pull_request_template.md` from the real commits and results. Write "None" where nothing applies.
4. `gh pr create --base testing --title "<type(scope): summary>" --body-file <file>`.
5. Give the user the link and remind them to use **Squash and merge**.

## Release

Only when the user asks. Base `main`, head `testing`, title `release: <what ships>`. List what is included and the by-hand cases from `docs/engineering/test-cases.md` as a checklist. Remind them to use **Create a merge commit**.

**Never merge.** A person does that.

## Report

Branch, commits, check results, link, and anything not verified.
