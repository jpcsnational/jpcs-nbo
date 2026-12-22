# Content model

The planned modules and their fields. `src/lib/schemas.ts` is what the code checks, so change both together.

| Module        | Fields                                                                                           | In `schemas.ts` |
| ------------- | ------------------------------------------------------------------------------------------------ | --------------- |
| Blog          | Title, Date, Author, Cover Image and its description, Summary, Body, optional Video Link, Status | Yes             |
| Events        | Title, Date, Time, Venue, Description, optional Registration Link, Status. Poster to be added    | Partly          |
| Announcements | Message, optional Link, Start Date, End Date                                                     | Yes             |
| Projects      | Title, Date, Description, Photo Gallery, Status                                                  | Not yet         |
| Officers      | Full Name, Position, Photo, Academic Year, Display Order                                         | Not yet         |
| Site Settings | Headline, tagline, mission, commitments, contact email, social links                             | Yes             |

## Rules

- A missing, wrong or misspelled field stops the build and names the file.
- **Status** is `draft` or `published`. Drafts never appear on the site.
- **Dates** are written `2027-03-14` and mean that day in Manila. **Times** are written `'13:30'`, in quotes.
- An event is upcoming until its day ends. An announcement shows from its first to its last day.
- **Links** start with `https://`. Video links are YouTube or Facebook.
- **Images** go in `public/images/<module>/` and always have a description.
- A title with a colon needs quotes: `title: 'Tech Summit: Day One'`.

The file name becomes the address: `src/content/blog/tech-summit.md` is `/blog/tech-summit`.
