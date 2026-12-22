# Public website

- **Date:** 22-12-26
- **Status:** active
- **Scope:** the public pages. The content manager, accounts, hosting and analytics get their own plan.

## Goal

A site like a university website: blog, events, projects, officers and announcements. Easy to edit, and easy for a new student developer to take over.

## Steps

- [x] Set up the project, docs, skills, checks and logo
- [ ] Agree on fonts and the design of Home and Blog, on phone and desktop
- [ ] Build Blog end to end, as the pattern for the other modules
- [ ] Build Events, Announcements, Projects, Officers, Home and About
- [ ] Add seasonal themes
- [ ] First release to `main`

## Seasonal themes

Christmas, Valentine's, Labor Day and the JPCS Anniversary, from subtle to medium.

- A theme may change the accent colours, the header and home decoration, one falling effect (snow, hearts, confetti) and one mascot. It never changes layout, fonts, or the readability of text.
- Each theme is a small content file: name, start and end date, repeats every year, colours, effect, mascot, greeting, status.
- Colours are ready-made palettes checked for contrast, not a free colour picker.
- Effects are CSS only, can be paused, and stay off under reduced motion.
- If two themes overlap, the one that started last wins.

## Later

The content manager: `/admin` in this project, Google sign-in, one-time invite codes and an authorized list. Admins can do everything editors can, plus manage access, themes and settings. First decide who owns the shared accounts, the database and the hosting.
