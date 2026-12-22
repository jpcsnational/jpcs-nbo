# Design rules

**The look is not decided yet.** These are the rules any design must follow. Fonts, layout and artwork are added here once they are approved.

## Look

- Modern, bold and our own. Not plain, and not white pages with small text.
- Colours come from the JPCS logo: maroon, orange, and the navy and yellow of its seal.
- Colours, fonts and corners are named in `src/app/globals.css`. Never write a colour code in a component.
- Orange text on a light background is too faint to read. Use orange as a background with dark text.
- No gradients, glass effects or stock-looking filler.

## Logo

- Use `public/images/jpcs-logo.svg`. Do not recolour, stretch or crop it.
- Keep it on white or a very light background. Its background is transparent, and the maroon letters are hard to see on dark colours.
- The browser tab icon is the seal, in `src/app/icon.svg`.

## Content

- One job per page, with one main button.
- Buttons say what they do: "Register Now", "View Events".
- Say less. No filler introductions and no small labels above headings.
- Every list has a message for when it is empty.

## Phone, tablet and desktop

It is a normal website on every size. It scrolls as one page, and nothing is fixed to the bottom of the phone. No app-style bars, sheets or swipe rows.

A phone layout is **designed, not shrunk**. Decide how each section works on a phone first, then what changes at `md` (768px) and `lg` (1024px). Write both in the plan before building.

- Buttons and menu links are at least 44px tall on a phone.
- Body text is at least 16px. Article lines are about 65 characters.
- No information is removed on a phone, and nothing depends on hover.
- Nothing scrolls sideways at 360px.

## Images and motion

- Covers are 16:9, posters 4:5, portraits 1:1, so pages do not jump while loading.
- Use `next/image`, so phones download small files. Videos load only when played.
- Motion is short and stops when the visitor asks for reduced motion.

## Review checklist

- [ ] Checked at 360, 390, 768, 1024 and 1440px
- [ ] Works with only a keyboard, and the focus is visible
- [ ] Text is readable on every background (4.5:1)
- [ ] Long titles and empty lists look right
- [ ] Only named colours are used
- [ ] The user has seen screenshots and agreed
