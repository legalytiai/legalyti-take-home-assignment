# Design rules

These rules are a short version of the design system that the Legalyti product uses. The tokens are
in [src/app/globals.css](src/app/globals.css). The base components are in
[src/components/ui](src/components/ui).

The look is calm and plain. A lawyer uses this product all day. Most of the screen is ink on white,
with thin grey lines. Color appears only when it has a meaning.

## Color

Use the utility classes. Do not write a hex value in a component.

| Use | Class | Value |
|---|---|---|
| Main text | `text-ink` | `#1b1b1b` |
| Secondary text (metadata, captions, hints) | `text-secondary` | `#646464` |
| Borders and dividers | `border-hairline` | `#e3e3e3` |
| Page background | `bg-canvas` | `#fafafa` |
| Cards and panels | `bg-card` | `#ffffff` |
| Side nav, quiet fills | `bg-nav` | `#f1f1f1` |
| Row or button hover | `bg-muted` | `#f7f7f7` |
| Primary button | `bg-charcoal`, hover `bg-charcoal-hover` | `#333333`, `#404040` |
| Brand accent | `text-teal`, `bg-teal` | `#13808a` |
| Accent tints | `bg-teal-tint`, `bg-teal-tint-strong`, `bg-teal-row` | `#e3eef0`, `#cfe4e7`, `#f4f9fa` |

**Teal is the one brand accent.** Use it for the active choice (a tab, a filter), for counts, for
links, for selected marks and to fill charts. Do not add a second accent color.

**Status colors carry meaning only.**

| Meaning | Text | Background |
|---|---|---|
| Error, removed, failed | `text-danger` | `bg-danger-tint` |
| Success, added, done | `text-success` | `bg-success-tint` |
| Warning, waiting, unsaved | `text-warning` | `bg-warning-tint` |

If a color is there for decoration, remove it. A chart with more than one series uses teal and its
tints, then greys.

## Type

The face is Inter. There are two reading sizes and two heading sizes.

| Class | Size | Use |
|---|---|---|
| `text-base` | 14px | Everything a user reads or clicks: body text, rows, inputs, buttons, labels. |
| `text-support` | 12px | Annotations only: metadata, counts, timestamps, table column headers, pill text. |
| `text-lg font-semibold` | 16px | A section heading inside a page. |
| `text-2xl font-semibold` | 22px | The page title. One on each page. |

- Do not use `text-sm` or `text-xs`.
- Make hierarchy with weight (`font-semibold` for titles, `font-medium` for labels) and with the two
  text colors. Do not make it with smaller type.
- A subtitle under a page title is `text-base text-secondary`.

## Shape and depth

- Controls and small elements: `rounded-md` (5px). Cards, panels and dialogs: `rounded-lg` (6px).
  Pills: `rounded-full`. Do not use larger corners.
- Use a hairline border, not a shadow. A shadow is only for a true overlay: a menu, a dialog or a
  popover.
- Motion is rare. Use a short fade or ease. No bounce.

## Layout

- The shell is fixed: a grey side nav on the left, a white top bar, and the page on the canvas.
- Wrap each page in `<Page>` ([src/components/ui/Page.tsx](src/components/ui/Page.tsx)). It gives
  the title, the subtitle and the actions the same place on every page.
- Put content in white cards on the canvas. Use an 8px rhythm for spacing (`gap-2`, `gap-4`, `p-4`).
- The page must work at a width of 1280px and at a width of 390px.

## Components

Use the base components before you write a new one.

| Component | Rules |
|---|---|
| `Button` | One `primary` button for the main action in a view. Other actions are `secondary` or `ghost`. `danger` is for an action that removes something. The label is a verb: "Save report", not "OK". |
| `Field`, `Input`, `Select` | Every control has a visible label. Put the error under the control, in words. |
| `Card` | A white surface with a hairline border. |
| `Badge` | A status pill. Use a status tone only when the color has a meaning. |
| `Table`, `Th`, `Td` | Column headers are `text-support`. Numbers align right. |
| `Dialog` | For a short task or a confirmation. Not for a long form. |

A new component follows the same rules: tokens only, hairline borders, the two type sizes.

## Progressive disclosure

Show the minimum at rest. Show details when the user asks for them, on hover or on click. Do not
fill a screen with helper text.

## States

Every view needs these, and we check them:

- **Empty:** say what will appear here and how to add the first item.
- **Loading:** show that work is in progress when a step takes more than a moment.
- **Error:** say what went wrong and what to do next.
- **Not allowed:** a user with no access gets a clear message, not a broken page.

## Access

- Every control works with the keyboard and shows a focus ring.
- An icon button has an `aria-label`.
- Do not use color as the only signal. Add text or an icon.

## Before you finish

- No hex values in components. No `text-sm` or `text-xs`. No second accent color.
- One page title. One primary button in each view.
- Empty, loading, error and not-allowed states exist.
- The words follow the writing rules in `CLAUDE.md`.
- You opened the page in the browser at both widths.
