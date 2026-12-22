# Git and pull requests

```
feat/event-page --squash--> testing --release PR, merge commit--> main
```

- **`main`** is what the public sees. It only receives release pull requests from `testing`.
- **`testing`** is the default branch. Finished work collects here and is checked together.
- **Work branches** start from `testing`, one task each.

## Make a change

```bash
git switch testing
git pull --ff-only
git switch -c feat/event-page
```

1. Make the change with its tests and docs.
2. Run `npm run ci`.
3. Commit, push, and open a pull request into `testing`.
4. Wait for green checks. A person presses **Squash and merge**. Agents never merge.

## Names

Branches are `<type>/<short-name>`. Commits and pull request titles are `type(scope): what it does`, in lower case, 72 characters at most, with no full stop. The scope is optional.

| Type                  | For                                            |
| --------------------- | ---------------------------------------------- |
| `feat`                | Something new for visitors or editors          |
| `fix`                 | Something broken                               |
| `ui`                  | Looks only                                     |
| `content`             | Text and images only                           |
| `refactor`            | Same behaviour, better code                    |
| `test`, `docs`        | Tests or docs only                             |
| `chore`, `ci`, `deps` | Tools, checks, packages                        |
| `release`             | Only the pull request from `testing` to `main` |

Good: `feat(events): show the poster beside the details`. Bad: `Updated stuff`.

- 1 to 5 commits per branch. Docs and tests go in the commit they belong to.
- No `Co-Authored-By` or "Generated with" lines. The person who opens the pull request owns the change.
- Stage files by name, never `git add .`.

## Release

1. Do the by-hand cases in [test cases](../engineering/test-cases.md).
2. Open a pull request from `testing` into `main`, titled `release: <what ships>`.
3. Merge it with **Create a merge commit**, so both branches keep the same history. Never delete `testing`.

An urgent fix takes the same path, just smaller.

## Checks

| Check on GitHub | Commands                                                               |
| --------------- | ---------------------------------------------------------------------- |
| Code            | `npm run format`, `npm run lint`, `npm run types`, `npm run test:unit` |
| Browser tests   | `npm run test:e2e`                                                     |

`npm run ci` runs all of them. Dependabot opens package updates every week, into `testing`.

Git hooks, installed by `npm run setup`, refuse commits and pushes on `main` and `testing`, secret files, unformatted files and badly named commits.

## GitHub settings

| Setting                       | Value                                                              |
| ----------------------------- | ------------------------------------------------------------------ |
| Default branch                | `testing`                                                          |
| Merging                       | Squash and merge commits on, rebase off                            |
| Squash message                | Pull request title and description                                 |
| Delete branches after merging | Off, so `testing` is never deleted                                 |
| Branch rules                  | Ready in `.github/rulesets/protect-branches.json`, not switched on |

GitHub's free plan has no branch rules for private repositories. When the repository is public, an admin switches them on under Settings, Rules, Rulesets, Import a ruleset.
