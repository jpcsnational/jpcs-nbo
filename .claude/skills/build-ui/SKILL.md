---
name: build-ui
description: 'Build or change how the site looks: pages, layout, components, colours, fonts, spacing, motion, phone design, seasonal themes. Use when the user says design, redesign, restyle, make it look, mobile, responsive, animation, or rejects a look ("I do not like this", "remove that").'
---

# Build a screen

**Read first:** `docs/engineering/design-rules.md`, `docs/engineering/coding-principles.md`.

## 1. Decide before building

- Write the page's job in one sentence, and its one main button.
- Write what each section does on a phone, then what changes at `md` and `lg`. A phone layout is designed, not shrunk.
- If the look is new, build **one** page, show the user phone and desktop screenshots, and wait for a yes before using it elsewhere.

## 2. Build

- Search `src/components/` first. Extend a piece rather than copy it.
- Use only the names in `src/app/globals.css`. A new colour, font or corner goes there first.
- Phone styles come first, then `md:` and `lg:`.
- Server component by default. Ask what the browser can do alone (`popover`, `<dialog>`, `<details>`) before `'use client'`.
- Handle an empty list, a very long title and a missing optional field.

## 3. Check

- Take screenshots at 390 and 1440px and look at them critically. Fix what looks off before showing them.
- Go through the review checklist in the design rules.
- Run `npm run ci`, then finish with `browser-qa`.

## When the user rejects something

Delete what you added for it in the same turn: component, styles, images, packages and tests. If the reason is a general rule, add it to the design rules.

## Report

What changed at each size, pieces reused or added, new names in `globals.css`, and what was removed.
