# Challenge 3: Analytics and reports

## The problem

The admin of a law firm wants to know how the firm is doing. Are new clients coming in? Is the firm
paid on time? Which matters are late, and who is overloaded? Today they export data and build a
spreadsheet by hand.

Build the reports area for a firm admin: a few ready-made reports, a way to build a custom report,
and a way to download the result.

## Who uses it

A firm admin: a managing partner or an office manager. They look at reports once a week, and before
a partner meeting. They are not a data analyst. They want an answer, then the numbers behind it.

## Must-haves

These are the minimum. You can add more features, and you can solve the problem a different way if
you think it is better for the person who uses it.

1. **Three ready-made reports.** Choose the three that help an admin most. For example: new matters
   and their outcomes, money collected and money outstanding, deadlines met and missed, leads and
   how many became matters. Each report has a chart and a table.
2. **A date range.** Every report can be limited to a period, and the admin can change the period.
3. **A custom report.** The admin picks what to count or sum, how to group it and which period to
   cover, and sees the result. For example: "fees collected, by case type, in the last quarter".
4. **Save a custom report.** The admin gives a custom report a name and finds it again later.
5. **Download.** The admin downloads any report as a CSV file. The file matches what is on screen.
6. **One firm only.** An admin sees the data of their own firm and nothing from another firm. A user
   who is not an admin cannot open the reports. The server checks both.

## The seed data

Two firms, with data from December 1, 2025 to November 30, 2026. Treat November 30, 2026 as "today".

| File | Rows | What it holds |
|---|---|---|
| `data/firms.json` | 2 | The firms. |
| `data/users.json` | 29 | Staff and clients. `role` and `firmId` matter here. |
| `data/matters.json` | 330 | Case type, stage, status, outcome, attorney, paralegal, fee, opened and closed dates. |
| `data/leads.json` | 600 | Source, case type, status, and the matter that a retained lead became. |
| `data/payments.json` | 660 | Amount, status (`PAID`, `PENDING`, `FAILED`, `REFUNDED`), due and paid dates. |
| `data/deadlines.json` | 1,312 | The matter, the person assigned, the due date and the date it was done. |

The types are in `src/lib/types.ts`. The two firms are different on purpose: one grows through the
year and the other does not, and they collect their fees at different rates. A good report makes
that difference easy to see.

Every row has a `firmId`. The placeholder page counts the rows of both firms together. Your reports
must not.

## Decisions that are yours

- Which three reports, and why those?
- What does the admin see first: a number, a chart or a table?
- Which measures and which groupings does the custom report offer? More choices are not better.
- How do you handle a period with no data, and a grouping with a very large number of groups?
- Where is the report computed: on the server or in the browser? Why?
- What is in the CSV file: the summary on screen, the rows behind it, or both?
- Do you draw the charts yourself or add a chart library? Say why in `SUBMISSION.md`.

## Not required

You do not need these. You can build them if you want to.

- PDF export, scheduled reports and reports by email.
- Sharing a saved report with another person.
- Data that changes live while the page is open.
- A report that compares one firm with another.

## Ideas to build on

The must-haves are the start. These ideas are here to start your thinking. Build some of them, or
build something better that is not on this list. We want to see what you think this feature needs.

- Compare a period with the one before it.
- Let the admin click a bar or a number and see the rows behind it.
- Let the admin ask a question in plain words and get a report.
- Find what changed and say it: "Failed payments doubled in October."
- Show how much work each person has, and who has too much.
- Set a goal for the firm and show progress toward it.
- Export a report that is ready to share at a partner meeting.

## Reference images

The two images below show the look of two states. They are a reference for style,
not a specification. They do not show the full feature. The names and numbers in them are examples and
do not match the seed data.

**A ready-made report with a chart and a table**

![A ready-made report with a chart and a table.](../../public/reference/03-analytics-reports/01-report.png)

**The custom report builder**

![The custom report builder.](../../public/reference/03-analytics-reports/02-custom-report.png)

## Where to start

- The page: `src/app/reports/page.tsx` (http://localhost:3000/reports).
- Save your data with `src/lib/store.ts`, or with a store of your own.

## Who is using the app

The starter has no sign-in. `data/users.json` has the people of both firms, with a `role` and a
`firmId`. How your reports know who is looking is your decision. We must be able to see the reports as
an admin of each firm, and to see what a person who is not an admin gets, with no password.

## What a strong submission shows

- The numbers are correct, and tests prove it on the seed data.
- An admin of one firm cannot get another firm's numbers by changing a URL or a request.
- Each report answers a question that an admin has. The page says the answer in words, not only in a
  chart.
- Charts follow `DESIGN.md`: teal and its tints, then greys. Color is not the only signal.
