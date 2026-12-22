# Architecture

One Next.js app. Pages run on the server and send ready HTML to the browser.

## Folders

Folders marked "first use" are made by the first feature that needs them. No empty folders.

| Folder                                | Holds                                                                                  |
| ------------------------------------- | -------------------------------------------------------------------------------------- |
| `src/app/`                            | One folder per address, such as `events/page.tsx`. Also `layout.tsx` and `globals.css` |
| `src/lib/`                            | Logic without any markup: dates, videos, content fields and checks                     |
| `src/components/ui/` (first use)      | Small general pieces, such as a button                                                 |
| `src/components/layout/` (first use)  | Header, footer and menu                                                                |
| `src/components/content/` (first use) | Pieces for one module, such as an event card                                           |
| `src/content/<module>/` (first use)   | Content files, one per entry                                                           |
| `public/images/<module>/`             | Photos and artwork. The logo sits in `public/images/`                                  |
| `tests/unit/`, `tests/e2e/`           | Logic tests and browser tests                                                          |
| `docs/`, `.claude/skills/`            | Rules, and steps for agents                                                            |

## What is in `src/lib`

| File               | Does                                                      |
| ------------------ | --------------------------------------------------------- |
| `schemas.ts`       | The fields of every kind of content, and their limits     |
| `content-files.ts` | Reads content files and checks them against a schema      |
| `content-rules.ts` | What is shown and in what order                           |
| `dates.ts`         | Today in Manila, past and current days, dates for readers |
| `video.ts`         | Turns a YouTube or Facebook link into its player          |

These are tested but not used by a page yet. The first content module connects them.

## Names

| Thing                               | Style                       | Example                                       |
| ----------------------------------- | --------------------------- | --------------------------------------------- |
| Components                          | `PascalCase.tsx`            | `EventCard.tsx`                               |
| Other files, folders, content files | `kebab-case`                | `content-rules.ts`                            |
| Fields and functions                | `camelCase`                 | `startDate`                                   |
| Modules                             | Plural, same as the address | `events`, `/events` (`blog` is the exception) |

No folders called `utils`, `helpers` or `misc`. Name the folder after what it holds.

## How content reaches a page

```
content file -> content-files.ts (checks fields) -> content.ts (queries) -> page -> component
```

The first content module creates `src/lib/content.ts`. It is the only file pages may use to get content, through functions such as `getUpcomingEvents()`. When the content manager replaces the files with a database, only that file changes.
