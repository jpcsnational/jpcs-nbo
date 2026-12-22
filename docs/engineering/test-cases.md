# Test cases

Each ID appears in the name of its test. Add new cases in the same pull request as the feature.

## Automated

| ID         | Case                                                                    | Test               |
| ---------- | ----------------------------------------------------------------------- | ------------------ |
| DATE-01    | The day changes at midnight in Manila                                   | unit/dates         |
| DATE-02    | An event is upcoming on its own day and past the day after              | unit/dates         |
| DATE-03    | An announcement shows on its first and last day, not outside them       | unit/dates         |
| DATE-04    | Dates and times are written for readers                                 | unit/dates         |
| CONTENT-01 | Drafts are never shown                                                  | unit/content-rules |
| CONTENT-02 | Posts run newest first, events soonest first                            | unit/content-rules |
| CONTENT-03 | A file becomes its fields, address and text                             | unit/content-files |
| CONTENT-04 | A missing, wrong or misspelled field stops the build and names the file | unit/content-files |
| VIDEO-01   | Every kind of YouTube link opens the same player                        | unit/video         |
| VIDEO-02   | Facebook video links are accepted                                       | unit/video         |
| VIDEO-03   | Any other link is refused                                               | unit/video         |
| PAGE-01    | Every page loads without errors                                         | e2e/every-page     |
| PAGE-02    | No page scrolls sideways, at five widths                                | e2e/every-page     |
| PAGE-03    | An unknown address shows the not found page with a way home             | e2e/every-page     |
| A11Y-01    | Every page passes the automatic accessibility check                     | e2e/every-page     |

## By hand, before each release

| ID        | Do this                             | Expect                                                |
| --------- | ----------------------------------- | ----------------------------------------------------- |
| MANUAL-01 | Open every page on a real phone     | Easy to read, nothing cut off                         |
| MANUAL-02 | Use the site with only the keyboard | You always see where you are and can reach everything |
| MANUAL-03 | Read the content once               | No sample text, correct names and dates               |
