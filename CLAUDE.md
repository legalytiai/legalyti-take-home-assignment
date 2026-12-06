# Legalyti take-home: repo instructions

A starter app for a take-home challenge. Next.js 15 App Router, React 19, Tailwind v4 (CSS-first,
no `tailwind.config`), TypeScript. Node 20 or later. There is no database and no API key.

The candidate builds one, two or all three briefs in `challenges/`. Read the brief and `DESIGN.md`
before you write code.

## How to run and check

- `npm run dev` runs the app at http://localhost:3000.
- `npm run typecheck`, `npm test` and `npm run build` must pass before you finish.
- Check your work in the running app, not only in the diff.
- `npm run reset` deletes local data changes in `.data/`.

## Where things are

- Pages: `src/app/`. The placeholders at `/editor`, `/onboarding` and `/reports` are yours to replace.
- Base components: `src/components/ui/`. Use them before you write a new one.
- Data: `src/lib/store.ts` reads `data/` and writes to `.data/`. Use it from server code only.
- Sign-in: there is none. `data/users.json` has people with roles. How the app knows the current
  user is the candidate's decision. A reviewer must be able to try each role with no password.
- AI: there is no model and no helper. `data/ai-editor/suggestions.json` has prepared suggestions.
  How the app gets suggestions is the candidate's decision. The app must work with no API key.

## Hard rules

- **Do not edit the files in `data/`.** Every candidate uses the same seed data.
- **No secrets.** Do not add a `.env` file to git. Do not make a feature that needs a key to run.
- **A firm's data is private to that firm.** A user must never see another firm's data. Check this
  on the server, not only in the interface.
- **When you add a dependency or a tool,** write the reason and the trade-offs in `SUBMISSION.md`.

## Working principles

1. **Think before you code.** State your assumptions. If a brief can mean two things, pick one and
   write the choice in `SUBMISSION.md`. If a simpler way exists, use it.
2. **Simplicity first, in the code.** A new feature that helps the person who uses the product is
   welcome. Build each feature with the minimum code that solves it. No abstraction for code that is
   used one time. No options that nobody asked for.
3. **Surgical changes.** Touch only what the task needs. Match the style of the code around you.
4. **Work toward a goal you can check.** For logic, write a test that fails, then make it pass. For
   an interface, open it in the browser and use it.

## Writing: for every word a user reads

This applies to page text, button labels, error messages, empty states and emails.

- **Write short sentences.** About 20 words at most. One instruction in each sentence.
- **Use active voice.** "We sent the invite", not "The invite has been sent".
- **Use the simplest word.** "Use", not "leverage". "Help", not "facilitate". "Start", not "commence".
- **No buzzwords.** Not "seamless", "unlock", "supercharge", "AI-powered" or "next-generation". Name
  what the thing does.
- **Do not describe abstract things as physical things.** Data does not "flow". The AI does not
  "think" or "understand". Say what happens: "We save the report in your firm's account."
- **No "it's not X, it's Y" contrasts.** Say what it is.
- **Use one word for one thing.** If it is a "matter" in one sentence, it is a "matter" in the next.
- **Explain a legal term the first time a client sees it.**
- **Say what went wrong and what to do next** in an error message. "We could not save the report.
  Try again." Not "Error 500".

## Design

Read [DESIGN.md](DESIGN.md) before any interface work. It has the colors, the type sizes and the
component rules. Do not write hex colors in components. Do not add a second accent color.

## Git

- Work on a branch. Open a pull request into `main` in your own private repository.
- Write commit messages that say what changed and why.
