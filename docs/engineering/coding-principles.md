# Coding principles

Before finishing, ask: would a new student developer understand this in one read? Is any of it for a problem we do not have today? If so, delete it.

## Server first

| Need                                    | Use                                                              |
| --------------------------------------- | ---------------------------------------------------------------- |
| Show content                            | A server component that calls `src/lib/content.ts`               |
| Move between pages                      | `Link`                                                           |
| Open a menu, dialog or section          | `popover`, `<dialog>`, `<details>`                               |
| Something the visitor changes on screen | `useState` in the smallest component                             |
| Load data, or work out a value          | Never `useEffect`. Load on the server, calculate while rendering |

`'use client'` needs a short comment saying why the browser is required.

## Reuse

- Extract on the **second** real use, not before.
- Two pieces that look alike but follow different rules are not duplicates.
- Delete the old copy in the same change.
- Prefer what the browser or Next.js already does over a package. Ask before adding one.

## Names and comments

- Names say what they hold: `upcomingEvents`, `isPast`. Not `data`, `temp` or `handle2`.
- Comments say **why**, in one line. No commented-out code.

## Removal

When something is rejected, delete its component, styles, images, tests and packages in the same change. Search for leftovers before finishing.
