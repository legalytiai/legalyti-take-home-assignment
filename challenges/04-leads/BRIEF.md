# Challenge 4: Leads

## The problem

A lead is a person who asked the firm for help and is not a client yet. Leads come from the firm's
website, from referrals, from the mobile app and by phone. Today the firm keeps them in a
spreadsheet. Some people get two calls. Some get none, and they hire a different firm.

Build the leads page for one firm: a list of the leads, a view of one lead, and the steps that take
a lead from the first message to a signed client.

## Who uses it

- **Intake staff:** a paralegal or an office manager. They open this page many times a day. They
  call people back, book consultations and write down what was said.
- **Attorney:** holds the consultation and decides if the firm takes the case.
- **Admin:** wants to know that no lead was missed.

## Must-haves

These are the minimum. You can add more features, and you can solve the problem a different way if
you think it is better for the person who uses it.

1. **The list.** Show the leads of one firm. A staff member can search by name, and can filter by
   status and by source. The list makes it clear which leads need attention now.
2. **One lead.** Show the person's contact details, their message, their case type, who owns the
   lead and what has happened so far.
3. **Move a lead forward.** A lead goes from new, to contacted, to consultation booked, and ends as
   retained or lost. A staff member moves it one step, and can mark it lost at any step with a
   reason.
4. **Notes.** A staff member adds a note to a lead, for example after a call. Each note shows who
   wrote it and when. The notes and the status changes make the history of the lead.
5. **An owner.** A staff member takes a lead or gives it to a colleague. A staff member can
   limit the list to their own leads.
6. **Add a lead.** A staff member adds a lead by hand, for example after a phone call. The page
   tells them if this person is already a lead.
7. **Retain a lead.** When a lead is retained, it becomes a matter. The new matter has the client's
   name, the case type and an attorney.
8. **One firm only.** A staff member sees the leads of their own firm and nothing from another
   firm. A client cannot open the leads page. The server checks both.

## The seed data

Two firms, with leads from November 2025 to November 30, 2026. Treat November 30, 2026 as "today".

| File | Rows | What it holds |
|---|---|---|
| `data/leads.json` | 600 | Name, source, case type, status, the date the lead arrived, and the matter that a retained lead became. |
| `data/leads/details.json` | 600 | One row for each lead: email, phone, language, the person's message, the owner and the date of the last contact. |
| `data/leads/notes.json` | 0 | Empty. The shape of a note is yours to design. |
| `data/users.json` | 29 | Staff and clients. `role` and `firmId` matter here. |
| `data/matters.json` | 330 | The firms' matters. A retained lead points to one. |

The types are in `src/lib/types.ts`. The data is not clean, on purpose:

- 46 leads have no email, and 130 have no phone number. Every lead has one of the two.
- 54 email addresses are on more than one lead of the same firm. The same person wrote to the firm
  more than once.
- New leads have no owner and no last contact. Some of them arrived more than a week ago.

## Decisions that are yours

- What does "needs attention now" mean, and how does the list show it?
- Is the list a table, a board with a column for each status, or both?
- Which moves are allowed? Can a lost lead come back? Can a retained lead go back a step?
- What do you do with two leads that have the same email address?
- What is the smallest set of fields to add a lead by hand?
- What does a staff member see when a lead has no email, or no phone number?
- Which fields of the new matter do you fill in, and which do you ask for?

## Not required

You do not need these. You can build them if you want to.

- Sending real email or text messages.
- A public form that creates a lead.
- A calendar for the consultation. A date and a time are enough.
- Payment for the consultation.

## Ideas to build on

The must-haves are the start. These ideas are here to start your thinking. Build some of them, or
build something better that is not on this list. We want to see what you think this feature needs.

- Show how long each lead has waited for a first answer.
- Merge two leads that are the same person.
- Suggest the next step for a lead, with a reason.
- Draft a first reply in the person's language for the staff member to check.
- Score a lead from its message, and say why it has that score.
- Show the admin where leads are lost: which step, which source.
- Remind the owner about a lead that has had no contact for some days.
- Change many leads in one action.

## Reference images

The two images below show the look of two states. They are a reference for style,
not a specification. They do not show the full feature. The names and numbers in them are examples and
do not match the seed data.

**The list of leads**

![The list of leads, with the leads that need attention at the top.](../../public/reference/04-leads/01-leads-list.png)

**One lead**

![One lead, with its steps, its history and its contact details.](../../public/reference/04-leads/02-one-lead.png)

## Where to start

- The page: `src/app/leads/page.tsx` (http://localhost:3000/leads).
- Save your data with `src/lib/store.ts`, or with a store of your own.

## Who is using the app

The starter has no sign-in. `data/users.json` has the people of both firms, with a `role` and a
`firmId`. How your page knows who is looking is your decision. We must be able to use the page as a
staff member of each firm, and to see what a client gets, with no password.

## What a strong submission shows

- A staff member of one firm cannot read or change another firm's leads by changing a URL or a
  request.
- A move that is not allowed is refused on the server, with a clear message.
- The page handles the unclean data: no email, no phone number, the same person twice.
- Two staff members who change the same lead at the same time do not lose each other's work.
- A staff member with thirty leads can find the five that need a call today.
