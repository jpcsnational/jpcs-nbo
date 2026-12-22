---
name: plan-documentation
description: 'Write down a plan, a finished piece of work or a decision. Use before starting anything bigger than one page, when finishing it, and when the user says plan, document, note this, or decides between options.'
---

# Plans and decisions

## Plans

One file per plan: `docs/plans/active/dd-mm-yy-name.md`, using the day it was written. Move it to `docs/plans/archive/` when it is finished. No plan is needed for questions or small edits.

```markdown
# <Title>

- **Date:** dd-mm-yy
- **Status:** active | done
- **Scope:** <what it covers, and what it does not>

## Goal

## Steps

- [ ] <step>

## Checked

- <command or check>: <result>

## Left for later
```

- Tick steps as they happen. Write what was done, not what was meant.
- If something was skipped or failed, say so.
- Commit the plan with the work it describes, not on its own.

## Decisions

Add a row to `docs/decisions.md` with the date, the decision and the reason. When a decision changes, edit its row and say why. Move answered questions out of "Still open".

No secrets or personal details in either.
