---
name: add-content-module
description: 'Add a kind of content (blog, events, projects, officers, announcements, settings) or add, rename or remove a field. Use when the user says new module, add field, "we need a page for", or wants editors to manage something new. Covers fields, checks, queries, sample content, pages, tests and docs.'
---

# Add a content module or field

**Read first:** `docs/engineering/content-model.md`, `docs/engineering/architecture.md`.

## 1. Agree on the fields

Look in the content model first. Ask the user about anything it does not settle: which fields are required, their longest length, the order entries appear in, and what a visitor sees when there are none.

## 2. Build in this order

1. **Fields:** add the schema to `src/lib/schemas.ts`. Reuse `day`, `time`, `link`, `image` and `status`. Give every text field a maximum length. Use `z.strictObject`, so a misspelled field is refused.
2. **Sample content:** two or three clearly fake entries in `src/content/<module>/`, including one draft.
3. **Query:** a named function in `src/lib/content.ts`, such as `getUpcomingEvents()`. Create the file if this is the first module. It reads with `readFolder` and filters with the rules in `content-rules.ts` and `dates.ts`.
4. **Pages:** `src/app/<module>/page.tsx`, and `[slug]/page.tsx` if entries have their own page. An unknown or draft address calls `notFound()`. Use `build-ui` for the look.
5. **Navigation:** add the link once the page exists.

The first module also needs these, once:

- A Markdown renderer for body text. Ask before adding the package.
- `export const revalidate = 3600` in `src/app/layout.tsx`, so dates move on without a new release.
- `outputFileTracingIncludes: { '/**': ['./src/content/**'] }` in `next.config.ts`, so the hosted site can read the files.
- A fixed `SITE_TODAY` under `webServer.env` in `playwright.config.ts`, so sample events never go out of date.

## 3. Test and document

- Use `write-tests`: drafts hidden, order, a wrong field refused, and the list opening an entry on phone and desktop.
- Add the new addresses to `pages` in `tests/e2e/every-page.spec.ts`.
- Update the table in the content model.

## Renaming or removing a field

Change the schema, every content file, the query, the pages, the tests and the docs together. Search for the old name before finishing.

## Do not

- Read files or import content anywhere except `src/lib/content.ts`.
- Use real names or photos in sample content.

## Report

The fields and their limits, the pages added, the tests, and anything the user still needs to supply.
