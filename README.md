# Legalyti take-home challenge

Thank you for your interest in Legalyti. We build software that law firms use to run their matters.

This repository has three challenges. Build one, two or all three in this starter app. Each
feature is one we plan to build ourselves, so the problems are real.

## The three challenges

| Challenge | What you build | Brief |
|---|---|---|
| 1. AI editor | Review edits that an AI suggests in a contract. Accept or reject each edit. Go back to an earlier version. | [challenges/01-ai-editor/BRIEF.md](challenges/01-ai-editor/BRIEF.md) |
| 2. Firm onboarding | Set up a new law firm. Invite its staff with a role. Bring a client to their first sign-in. | [challenges/02-firm-onboarding/BRIEF.md](challenges/02-firm-onboarding/BRIEF.md) |
| 3. Analytics and reports | Show a firm admin how the firm is doing. Let them build a custom report and download it. | [challenges/03-analytics-reports/BRIEF.md](challenges/03-analytics-reports/BRIEF.md) |

One challenge that you take far is a complete submission. Two or three show us more of how you
work. We do not rank the challenges. Start with the one that shows your strengths.

Each brief ends with ideas to build on. They are there to start your thinking. The best additions
are the ones we did not think of.

You can read the three briefs in your browser before you install anything:
https://legalytiai.github.io/legalyti-take-home-assignment/

That page is a read-only copy of the starter. You build on your own computer.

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
| `challenges/` | The three briefs. |
| `public/reference/` | The reference images. Each brief shows its two images. |
| `src/app/` | The pages. `/editor`, `/onboarding` and `/reports` are placeholders for you to replace. |
| `src/components/ui/` | Base components: Button, Field, Input, Select, Card, Badge, Table, Dialog, Page. |
| `src/components/shell/` | The side nav and the top bar. |
| `src/lib/store.ts` | A small file store. It reads `data/` and writes to `.data/`. |
| `data/` | Seed data: two law firms with a year of matters, leads, payments and deadlines, and one contract. |
| `DESIGN.md` | The design rules. Use them as your default. |
| `SUBMISSION.md` | Your written answer. Fill it in before you submit. |
| `CLAUDE.md` | The rules for an AI coding agent in this repo. They apply to you too. |

## The rules

- **Use any tools you like.** That includes AI coding agents. We use them every day. You are
  responsible for every line you submit, and we will ask you to explain it.
- **Start with the must-haves in a brief.** They are the minimum, and they are only the start. A
  feature that works is better than a larger feature that half works.
- **Then make it yours.** Add the features you think the product needs. Change the flow. Solve the
  problem a different way from the brief. We want to see what you invent and your sense of what the
  person who uses this needs. The briefs leave things open on purpose.
- **Go as far as you want.** Take one challenge deep, or build two, or build all three.
- **The reference images show the look, not the answer.** They show one or two screens. The steps
  between them, the empty states and the error states are your decisions.
- **`DESIGN.md` and the writing rules in `CLAUDE.md` are the starting point.** Use them as the
  default. If you go a different way, tell us why.
- **The tech stack is your choice.** The starter uses Next.js, React and Tailwind. You can add
  libraries and tools, or replace parts of the starter. Tell us what you chose and why.
- **Do not change the files in `data/`.** Every candidate uses the same seed data, and that lets us
  compare results fairly.
- **The starter has no sign-in.** The seed data has people with roles in two firms. How your feature
  knows who is using it is your decision. We must be able to try each kind of person without a
  password or an outside account.
- **Quality tooling is yours to add.** The starter has a type check, one sample test and a workflow
  that runs them on each pull request. It has no linting, no formatting and no test coverage report.
  Add what you think a real project needs.
- **The app must run with `npm install` and `npm run dev`** on a clean copy, with no API key.

## How to submit

1. **Make your own private copy.** Click **Use this template** on GitHub, then **Create a new
   repository**. Put it in your own account and set it to **Private**. Do not fork this repository,
   because a fork is public.

   Example name: `legalyti-take-home-maya-okafor`

2. **Clone your copy and create a branch.**

   ```bash
   git clone git@github.com:your-username/legalyti-take-home-maya-okafor.git
   cd legalyti-take-home-maya-okafor
   git checkout -b ai-editor
   ```

3. **Build.** Commit as you go. We read the history. If you build more than one challenge, keep
   them in the same repository and the same pull request.

4. **Fill in [SUBMISSION.md](SUBMISSION.md).** This is your written answer. We read it first.

5. **Push your branch and open a pull request into `main` in your own repository.**

   ```bash
   git push -u origin ai-editor
   ```

   Example title: `AI editor: review suggested edits and version history`

6. **Give us access.** In your repository, open **Settings**, then **Collaborators**, then **Add
   people**. Add the GitHub user named in your invitation email.

7. **Record a demo video.** Make a video walkthrough of your demo. Keep it under 1 minute. Show the
   app running and the features you built. Upload it as an unlisted YouTube video or a Google Drive
   file. Make sure that a person who has the link can open it.

8. **Send us the links.** Reply to your invitation email with two links: the pull request and the
   video.

   Example: `https://github.com/your-username/legalyti-take-home-maya-okafor/pull/1`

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
6. **Your engineering habits.** Tests and how much of the code they cover, linting, formatting, and
   checks that run on every pull request. These earn extra points.
7. **How you use AI.** Which models you used for which tasks, and how you kept the cost and the
   token use down. A person who picks the right model for each task does better here than a person
   who uses the largest model for everything.

After you submit, we invite some candidates to a call. On the call you show us your work, explain
your code and make one small change with us.

## Questions

Email jd@legalyti.ai, or reply to your invitation email. A question does not count against you.
