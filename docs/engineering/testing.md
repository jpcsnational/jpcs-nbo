# Testing

| Kind    | Tool                                                       | Where                       | Covers                         |
| ------- | ---------------------------------------------------------- | --------------------------- | ------------------------------ |
| Logic   | Node's own test runner                                     | `tests/unit/`               | Dates, fields, ordering, links |
| Browser | Playwright, phone (Safari's engine) and desktop (Chromium) | `tests/e2e/`                | Pages, menus, accessibility    |
| By hand | A person                                                   | [test-cases](test-cases.md) | Look and feel on a real phone  |

## What gets a test

| Test it                             | Do not test it                  |
| ----------------------------------- | ------------------------------- |
| Rules about dates, drafts and order | Exact wording                   |
| Refused input                       | Colours and spacing             |
| Things a visitor must be able to do | Every variation of a component  |
| Every bug that gets fixed           | What Next.js already guarantees |

Write the case in [test-cases](test-cases.md) first, then the test with the same ID in its name. A test only counts if it fails when the rule is broken, so break it once to check.

## Run

| Command                          | Runs                                       |
| -------------------------------- | ------------------------------------------ |
| `npm run test:unit`              | Logic tests, about a second                |
| `npm run test:e2e`               | Builds the site and runs the browser tests |
| `npm run test:e2e -- -g PAGE-01` | One case                                   |
| `npm run ci`                     | Everything                                 |

Browser tests find things the way a visitor does: by role, label or text, never by class name. Set `SITE_TODAY=2027-01-15` to test date rules on a fixed day.
