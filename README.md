# Legalyti take-home challenge

Thank you for your interest in Legalyti. We build software that law firms use to run their matters.

This repository has five challenges. Build one or more in this starter app. Each feature is one
we plan to build ourselves, so the problems are real.

## The five challenges

| Challenge | What you build | Brief |
|---|---|---|
| 1. AI editor | Review edits that an AI suggests in a contract. Accept or reject each edit. Go back to an earlier version. | [challenges/01-ai-editor/BRIEF.md](challenges/01-ai-editor/BRIEF.md) |
| 2. Firm onboarding | Set up a new law firm. Invite its staff with a role. Bring a client to their first sign-in. | [challenges/02-firm-onboarding/BRIEF.md](challenges/02-firm-onboarding/BRIEF.md) |
| 3. Analytics and reports | Show a firm admin how the firm is doing. Let them build a custom report and download it. | [challenges/03-analytics-reports/BRIEF.md](challenges/03-analytics-reports/BRIEF.md) |
| 4. Leads | Show the people who asked a firm for help. Take each one from the first message to a signed client. | [challenges/04-leads/BRIEF.md](challenges/04-leads/BRIEF.md) |
| 5. Retainers and receipts | Make the agreement a client signs before the work starts, and the receipt for each payment. | [challenges/05-retainers-receipts/BRIEF.md](challenges/05-retainers-receipts/BRIEF.md) |

One challenge that you take far is a complete submission. More than one shows us more of how you
work. We do not rank the challenges. Start with the one that shows your strengths.

Each brief ends with ideas to build on. They are there to start your thinking. The best additions
are the ones we did not think of.

You can read the five briefs in your browser before you install anything:
https://legalytiai.github.io/legalyti-take-home-assignment/

That page is a read-only copy of the starter. You build on your own computer.

## What you must send

These five things are required. Everything else in this file is guidance.

- The app runs with `npm install` and `npm run dev` on a clean copy, with no API key.
- The files in `data/` are unchanged.
- `SUBMISSION.md` is filled in.
- We have access to your private repository.
- A demo video that is under 1 minute.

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
| `challenges/` | The five briefs. |
| `public/reference/` | The reference images. Briefs 1 to 3 show two images each. |
| `src/app/` | The pages. `/editor`, `/onboarding`, `/reports`, `/leads` and `/billing` are placeholders for you to replace. |
| `src/components/ui/` | Base components: Button, Field, Input, Select, Card, Badge, Table, Dialog, Page. |
| `src/components/shell/` | The side nav and the top bar. |
| `src/lib/store.ts` | A small file store. It reads `data/` and writes to `.data/`. |
| `data/` | Seed data: two law firms with a year of matters, leads, payments and deadlines, one contract and one retainer template. |
| `DESIGN.md` | The design rules. Use them as your default. |
| `SUBMISSION.md` | Your written answer. Fill it in before you submit. |
| `CLAUDE.md` | The rules for an AI coding agent in this repo. They apply to you too. |

## The rules

- **Use any tools you like.** That includes AI coding agents. We use them every day. You are
  responsible for every line you submit, and we will ask you to explain it.
- **Start with the must-haves in a brief, then make it yours.** A feature that works is better than
  a larger feature that half works. After that, add the features you think the product needs, change
  the flow, or solve the problem a different way. The briefs leave things open on purpose.
- **The reference images show the look, not the answer.** Briefs 1 to 3 have them. They show one
  or two screens. The steps between them, the empty states and the error states are your
  decisions.
- **`DESIGN.md` and the writing rules in `CLAUDE.md` are the starting point.** Use them as the
  default. If you go a different way, tell us why.
- **The tech stack is your choice.** The starter uses Next.js, React and Tailwind. You can add
  libraries and tools, or replace parts of the starter. Tell us what you chose and why.
- **Do not change the files in `data/`.** Every candidate uses the same seed data, and that lets us
  compare results fairly.
- **The starter has no sign-in.** The seed data has people with roles in two firms. How your feature
  knows who is using it is your decision. We must be able to try each kind of person without a
  password or an outside account.

## How to submit

1. **Make your own private copy.** Click **Use this template** on GitHub, then **Create a new
   repository**. Put it in your own account and set it to **Private**. Do not fork this repository,
   because a fork is public.

   Example name: `legalyti-take-home-maya-okafor`

2. **Build.** Clone your copy and commit as you go. We read the history. If you build more than one
   challenge, keep them in the same repository.

3. **Fill in [SUBMISSION.md](SUBMISSION.md).** This is your written answer. We read it first.

4. **Give us access.** Push your work. In your repository, open **Settings**, then
   **Collaborators**, then **Add people**. Add the GitHub user named in your invitation email.

5. **Record a demo video and send us two links.** Make a video walkthrough of your demo. Keep it
   under 1 minute. Show the app running and the features you built. Upload it as an unlisted YouTube
   video or a Google Drive file that a person with the link can open. Then reply to your invitation
   email with the link to your repository and the link to the video.

   Example: `https://github.com/your-username/legalyti-take-home-maya-okafor`

The deadline is the date in your invitation email. Tell us early if you need more time.

## What we look at

There is no single correct answer. We look at these things together.

1. **It works.** We run it and use it.
2. **Your sense of the product.** Does it feel right for the person who uses it? Did you see what
   they need before they ask?
3. **Your ideas.** What did you add, change or invent that we did not ask for? How far did you take
   it?
4. **Your reasoning.** `SUBMISSION.md` tells us what you decided, what you chose and what you gave
   up for it.
5. **Your care.** The details are finished: the words, the empty states and the error states.
6. **Your engineering habits.** Tests, linting, formatting and automatic checks. The starter has a
   type check and one sample test. Add what you think a real project needs. These earn extra
   points.
7. **How you use AI.** Which models you used for which tasks, and why.

## Questions

Email jd@legalyti.ai, or reply to your invitation email. A question does not count against you.
