# JPCS NBO website

Public website of the Junior Philippine Computer Society, National Board of Officers. Next.js (App Router), React, TypeScript, Tailwind CSS.

Student developers take turns maintaining this. Write code the next one understands in one read. Rules live in `docs/`, step-by-step procedures in `.claude/skills/`.

## Start every session

1. Run `git branch --show-current`. On `main` or `testing`, make a branch first: `git switch testing && git pull --ff-only && git switch -c <type>/<name>`.
2. Split the request into parts, match each part to a skill below, and load it before starting that part.
3. Read the doc for the area you will touch. `docs/README.md` lists them.

## Golden rules

1. **Never assume.** If the request, the code or the docs disagree or are unclear, ask. Ask before adding a package, a content module or a top-level folder.
2. **Keep it simple.** The shortest clear code wins. No layers, options or checks for problems that do not exist yet.
3. **Server first.** Components run on the server. `'use client'` goes on the smallest piece that needs the browser. No `useEffect` to load data or work out values. See `docs/engineering/coding-principles.md`.
4. **One home for each fact.** Colours in `src/app/globals.css`, field rules in `src/lib/schemas.ts`, dates in `src/lib/dates.ts`. Reuse before writing.
5. **Removal rule.** When something is rejected, delete everything added for it in the same turn.
6. **Test what is risky.** Every automated test carries the ID of a case in `docs/engineering/test-cases.md`.
7. **Git.** Conventional Commits, 1 to 5 per branch. No `Co-Authored-By` or "Generated with" lines. Commit only when the task is done or the user says so. Never force-push, skip hooks or merge.
8. **Design needs approval.** Show screenshots before copying a new look to more pages. Follow `docs/engineering/design-rules.md`.

## Skills

| Task                                | Trigger words                                       | Skill                       |
| ----------------------------------- | --------------------------------------------------- | --------------------------- |
| Add a kind of content or a field    | blog, events, officers, new module, add field       | `add-content-module`        |
| Build or change how something looks | page, design, layout, mobile, phone, "I don't like" | `build-ui`                  |
| Something is broken                 | error, broken, wrong, "used to work", failing check | `fix-bug`                   |
| Clean up without changing behaviour | refactor, simplify, duplicate, rename               | `refactor-safely`           |
| Tests and test cases                | test, test case, coverage                           | `write-tests`               |
| Check a visible change in a browser | QA, check on phone, browser test                    | `browser-qa`                |
| Commit, push, open a PR             | commit, push, PR, ship, release                     | `commit-and-pr`             |
| Dependabot PRs and old packages     | dependabot, outdated, audit, upgrade                | `review-dependency-updates` |
| Record a plan or a decision         | plan, document, decision                            | `plan-documentation`        |

## Commands

| Command              | Does                                       |
| -------------------- | ------------------------------------------ |
| `npm run setup`      | First install, test browsers and git hooks |
| `npm run dev`        | Run the site locally                       |
| `npm run ci`         | Every check that GitHub runs               |
| `npm run format:fix` | Format every file                          |

## Done means

- `npm run ci` passes, and docs changed with the behaviour they describe.
- The final report lists what changed, what is not done or not verified, and what the user confirmed.
