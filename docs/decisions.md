# Decisions

Why things are the way they are. Add a row when a choice is made or changed.

| Date       | Decision                                                                                     | Reason                                                                                             |
| ---------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 2026-12-22 | Next.js with `.tsx`                                                                          | Familiar to the team and easy to hand over. The future `/admin` can live in the same project.      |
| 2026-12-22 | Build the public site first                                                                  | The content manager needs accounts shared by the whole team, and their owners are not decided yet. |
| 2026-12-22 | Content in files, read only through `src/lib/content.ts`                                     | The content manager can replace the files later without changing pages.                            |
| 2026-12-22 | Our own content manager later: Google sign-in, one-time invite codes, Admin and Editor roles | Officers should not need GitHub accounts or shared passwords.                                      |
| 2026-12-22 | A normal responsive website, not an app-style phone layout                                   | The site is for reading and finding things, not a daily-use app.                                   |
| 2026-12-22 | Our own design using the logo's colours                                                      | The Philippine Computer Society site is a source for content only, not for looks.                  |
| 2026-12-22 | The JPCS logo, redrawn as a vector                                                           | Only small image files were available. Replace it if JPCS has the original design file.            |
| 2026-12-22 | Set up the repository before the design                                                      | The design is still being decided, so mockups stay out of the repository.                          |
| 2026-12-22 | Work branches go to `testing`, then `main`                                                   | Changes are checked together before the public sees them.                                          |
| 2026-12-22 | The repository belongs to the `jpcsnational` organization                                    | It stays with JPCS when a maintainer leaves.                                                       |

## Still open

| Question                     | What we know                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fonts                        | The logo's lettering is closest to Lemon Milk, but not an exact match. Its author allows free non-profit use, and the terms do not mention websites. Fontshare fonts such as Excon may be used on the site, but their licence limits passing the font files on, so do not commit them to a public repository. Fonts under the Open Font License, such as Hind, have no such limit. |
| Who owns the shared accounts | See [handover](guides/handover.md).                                                                                                                                                                                                                                                                                                                                                |
| Database and hosting         | Decided together with the content manager.                                                                                                                                                                                                                                                                                                                                         |
