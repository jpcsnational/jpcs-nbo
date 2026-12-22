---
name: browser-qa
description: 'Write a copy-paste prompt so a separate browser agent can check a visible change with fresh eyes. Use after any change to a page, layout, menu, motion or theme, when the user says QA, check in the browser, test on phone, and when build-ui or fix-bug reaches its browser step. Also covers what to do with the findings.'
---

# Browser QA

The agent that built a page tends to see what it meant to build. A fresh agent checks it. You write the prompt, and the user pastes it.

## 1. Before

`npm run ci` passes and you have looked at your own screenshots.

## 2. Write the prompt

Print one code block that stands alone. The other agent knows nothing about this conversation.

| Part   | Say                                                              |
| ------ | ---------------------------------------------------------------- |
| Goal   | What changed, and what must now be true                          |
| Start  | `npm run dev`, then the address                                  |
| Pages  | Every page changed, plus one that should look the same           |
| Sizes  | 360x800, 390x844, 768x1024, 1024x768, 1440x900                   |
| States | Menu open and closed, long title, empty list, reduced motion     |
| Checks | Pass or fail, each with how to measure it                        |
| Report | Page, size, result, measured numbers, screenshot of each failure |
| Limits | Look only. No edits, commits or settings                         |

Useful measurements:

| Check                  | In the page                                                    |
| ---------------------- | -------------------------------------------------------------- |
| No sideways scroll     | `document.documentElement.scrollWidth <= innerWidth`           |
| Easy to tap on a phone | Buttons and menu links: `getBoundingClientRect().height >= 44` |
| No errors              | The console is empty                                           |
| Reduced motion         | `getComputedStyle(element).animationDuration` is `0s`          |
| Keyboard               | Tab through: the focus is always visible and in order          |

## 3. When findings come back

Reproduce each one before fixing it. Use `fix-bug` for faults and `build-ui` for looks. Then print a short prompt that repeats only the failed checks.

## Report

The prompt, then each result and what was fixed.
