# Challenge 1: AI editor

## The problem

An attorney opens a contract and asks the AI to improve it. The AI suggests edits. The attorney is
responsible for every word in the final document, so nothing changes until the attorney reviews it.

Build the editor where the attorney reviews those edits, and where they can see and go back to
earlier versions of the document.

## Who uses it

An attorney at a law firm. They read contracts all day. They want to see exactly what changes, decide
quickly, and never lose work.

## Must-haves

These are the minimum. You can add more features, and you can solve the problem a different way if
you think it is better for the person who uses it.

1. **Show the document.** Render the contract in `data/ai-editor/document.json` as a readable page.
2. **Ask for suggestions.** The attorney asks the AI for edits and sees that work is in progress.
   The starter has no AI model. `data/ai-editor/suggestions.json` has prepared suggestions. How your
   editor gets its suggestions is your decision. The app must run with no API key.
3. **Show each suggested edit inside the document.** The attorney sees which words go and which words
   come, at the place where they change.
4. **Accept or reject each edit.** One edit at a time, and all at once. An accepted edit becomes part
   of the document. A rejected edit leaves the text as it was.
5. **Save a version.** Saving makes a new version with the accepted edits. Edits that are not
   reviewed stay out of the saved version.
6. **Version history.** List the saved versions in `data/ai-editor/versions.json` and the ones the
   attorney saves. The attorney can open an earlier version, see how it differs from the current
   document, and restore it.

## The seed data

| File | What it holds |
|---|---|
| `data/ai-editor/document.json` | The contract, as a list of paragraphs. Each has an `id`, a `kind` (`h1`, `h2`, `p`, `li`) and `text`. |
| `data/ai-editor/suggestions.json` | Twelve prepared suggestions for three instructions. Each has the paragraph it changes, the `original` text, the `suggested` text and a `reason`. |
| `data/ai-editor/versions.json` | Three saved versions. Version 3 is the current document. |

The suggestions include difficult cases on purpose. Find them and decide what to do:

- A small change of one or two words, and a rewrite of most of a paragraph.
- A suggestion that adds a new paragraph (`kind: "insert"`).
- Two suggestions for the same paragraph that change the same words.
- Two suggestions for the same paragraph that change different words.
- A suggestion whose `original` text does not match the document.
- A version in which a paragraph did not exist yet.

## Decisions that are yours

- How do you compute the difference between two texts: by character, by word or by sentence?
- How does a large rewrite look, compared with a small change?
- What happens when two suggestions are for the same paragraph?
- What happens to a suggestion when the attorney edits that paragraph by hand?
- What does "restore" do to unsaved work and to edits that are not reviewed?
- Does the history show who made each change: a person or the AI?

## Not required

You do not need these. You can build them if you want to.

- Real `.docx` import or export. The document is the JSON file.
- Rich text formatting (bold, tables, footnotes).
- More than one person editing at the same time.
- A real AI model.

## Ideas to build on

The must-haves are the start. These ideas are here to start your thinking. Build some of them, or
build something better that is not on this list. We want to see what you think this feature needs.

- Let the attorney change a suggestion before they accept it.
- Explain each edit: why the AI suggests it and what risk it removes.
- Review with the keyboard only, for a long contract.
- Check the contract against the firm's standard positions and flag the clauses that differ.
- Compare any two versions, not only an old version with the current one.
- Write a short summary of what changed, which the attorney can send to the client.
- Use a real AI model. The app must still run with no key for a reviewer who has none.

## Reference images

The two images below show the look of two states. They are a reference for style,
not a specification. They do not show the full feature. The names and numbers in them are examples and
do not match the seed data.

**Suggested edits inside the document, with removed and added words**

![Suggested edits inside the document, with removed and added words.](../../public/reference/01-ai-editor/01-inline-edits.png)

**An earlier version compared with the current document**

![An earlier version compared with the current document.](../../public/reference/01-ai-editor/02-version-history.png)

## Where to start

- The page: `src/app/editor/page.tsx` (http://localhost:3000/editor).
- Save your data with `src/lib/store.ts`, or with a store of your own.

## Who is using the app

The starter has no sign-in, and this challenge does not need one. Treat the person at the screen as
the attorney “Sohaj Patel”, who saved versions 2 and 3.

## What a strong submission shows

- The difference logic is correct, and tests prove it on the difficult cases.
- The attorney always knows what is saved, what is accepted and what is still waiting.
- No action loses work without a warning.
