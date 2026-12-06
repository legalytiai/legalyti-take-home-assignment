# Legalyti take-home challenge

Thank you for your interest in Legalyti. We build software that law firms use to run their matters.

In this challenge you pick **one** of three features and build it in this starter app. Each feature
is one we plan to build ourselves, so the problems are real.

## The three challenges

| Challenge | What you build | Brief |
|---|---|---|
| 1. AI editor | Review edits that an AI suggests in a contract. Accept or reject each edit. Go back to an earlier version. | [challenges/01-ai-editor/BRIEF.md](challenges/01-ai-editor/BRIEF.md) |
| 2. Firm onboarding | Set up a new law firm. Invite its staff with a role. Bring a client to their first sign-in. | [challenges/02-firm-onboarding/BRIEF.md](challenges/02-firm-onboarding/BRIEF.md) |
| 3. Analytics and reports | Show a firm admin how the firm is doing. Let them build a custom report and download it. | [challenges/03-analytics-reports/BRIEF.md](challenges/03-analytics-reports/BRIEF.md) |

Pick the one that shows your strengths. We do not rank the challenges.

## Run the app

You need Node.js 20 or later. You need no database, no API key and no account.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

Other commands:

| Command | What it does |
|---|---|
| `npm test` | Runs the tests. |
| `npm run typecheck` | Checks the types. |
| `npm run build` | Makes a production build. |
| `npm run reset` | Deletes your local data changes. The app reads the seed data again. |

## What is in the starter

| Path | What it is |
|---|---|
| `challenges/` | The three briefs. Each has reference images in `reference/`. |
| `src/app/` | The pages. `/editor`, `/onboarding` and `/reports` are placeholders for you to replace. |
| `src/components/ui/` | Base components: Button, Field, Input, Select, Card, Badge, Table, Dialog, Page. |
| `src/components/shell/` | The side nav, the top bar and the user switcher. |
| `src/lib/store.ts` | A small file store. It reads `data/` and writes to `.data/`. |
| `src/lib/session.ts` | A fake sign-in. The user switcher in the top bar picks the current user. |
| `src/lib/email.ts` | A fake email sender. Read what it sent at `/outbox`. |
| `src/lib/fake-ai.ts` | A fake AI for challenge 1. It returns prepared suggestions. |
| `data/` | Seed data: two law firms with a year of matters, leads, payments and deadlines, and one contract. |
| `DESIGN.md` | The design rules. Follow them. |
| `CLAUDE.md` | The rules for an AI coding agent in this repo. They apply to you too. |

## The rules

- **Use any tools you like.** That includes AI coding agents. We use them every day. You are
  responsible for every line you submit, and we will ask you to explain it.
- **Build the must-haves in your brief first.** Stop there if you are out of time. A small feature
  that works is better than a large feature that half works.
- **Then show us your ideas.** We want to see how you think about the product. If you see a better
  way to solve the problem than the brief describes, build it and tell us why in `NOTES.md`.
- **The reference images show the look, not the answer.** They show one or two screens. The steps
  between them, the empty states and the error states are your decisions.
- **Follow `DESIGN.md` and the writing rules in `CLAUDE.md`.** We grade this.
- **You can add a dependency** when you need one. Say why in `NOTES.md`.
- **You can change anything in the starter**, except the files in `data/`. Other candidates use the
  same seed data, and that lets us compare results fairly.
- **The app must run with `npm install` and `npm run dev`** on a clean copy, with no API key.

## How to submit

1. Click **Use this template** on GitHub and create a **private** repository in your own account.
   Do not fork this repository, because a fork is public.
2. Create a branch for your work.
3. Fill in [NOTES.md](NOTES.md).
4. Open a pull request from your branch into `main` **in your own repository**.
5. Add the GitHub user named in your invitation email as a collaborator.
6. Reply to your invitation email with the link to the pull request.

The deadline is the date in your invitation email. Tell us early if you need more time.

## What we look at

1. **It works.** We run it and use it as the brief describes.
2. **Your decisions.** Each brief leaves decisions open. We read `NOTES.md` to learn what you
   decided and why.
3. **Your ideas.** Something you added or changed because it makes the feature better for the
   person who uses it.
4. **The rules of the repo.** The interface follows `DESIGN.md`. The words follow the writing rules.
5. **Tests.** They show that the difficult parts work.
6. **A clear, small change.** The code is easy to read and does only what the feature needs.

After you submit, we invite some candidates to a call. On the call you show us your work, explain
your code and make one small change with us.

## Your work stays yours

Your submission belongs to you. We will not use it in our product unless we hire you or agree
something different with you in writing.

## Questions

Reply to your invitation email. A question does not count against you.
