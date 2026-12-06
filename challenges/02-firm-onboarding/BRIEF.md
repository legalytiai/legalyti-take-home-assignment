# Challenge 2: Firm onboarding

## The problem

A law firm has decided to use Legalyti. Today a member of our team sets up each firm by hand. We want
a firm to do this without us.

Three kinds of people start for the first time, and each needs something different:

- The **firm admin** creates the firm's account and invites the team.
- A **staff member** (attorney or paralegal) accepts an invite and gets to work.
- A **client** of the firm accepts an invite and sees their own matter.

Build the first-time flow for all three.

## Who uses it

- **Admin:** often a managing partner or an office manager. Busy. Sets the firm up once.
- **Attorney and paralegal:** did not choose the product. They need to know what they can do here.
- **Client:** a person with a legal problem, often worried, often on a phone, sometimes new to
  English. They need plain words and very few steps.

## Must-haves

These are the minimum. You can add more features, and you can solve the problem a different way if
you think it is better for the person who uses it.

1. **Create a firm.** A signed-out visitor creates a new firm and becomes its admin. Collect only
   what you need: for example the firm's name, its location and its practice areas.
2. **Invite staff.** The admin invites people by email address and gives each a role (admin,
   attorney or paralegal). Each invite has a link. The starter has no email sender. How the link
   reaches the invited person is your decision, and the app must still run with no email account
   and no API key.
3. **Accept a staff invite.** The invited person opens the link, confirms their details and reaches
   a first screen that fits their role.
4. **Invite a client.** An admin or an attorney invites a client to one matter. The client opens the
   link and reaches a first screen that shows that matter and nothing from another client.
5. **Continue later.** A person who stops in the middle can come back and continue from where they
   stopped. This applies to the admin's setup.
6. **See the invites.** The admin sees who is invited, who has joined and who has not answered, and
   can send an invite again or cancel it.

## The seed data

| File | What it holds |
|---|---|
| `data/firms.json` | Two firms that are already set up. A new firm is a new row. |
| `data/users.json` | The people in those firms. `status` is `ACTIVE`, `INVITED` or `ARCHIVED`. |
| `data/matters.json` | The firms' matters. A client's `matterIds` lists the matters they can see. |
| `data/onboarding/roles.json` | The four roles and the permissions of each. |
| `data/onboarding/invites.json` | Empty. The shape of an invite is yours to design. |

## Decisions that are yours

- How many steps does the admin's setup have, and which of them can the admin skip?
- How does the invite link reach the person, in an app that sends no real email?
- What is in an invite: how does the link identify it, when does it expire, can it be used twice?
- What happens when the admin invites an email that is already a user, or is already invited?
- What happens when a person opens an invite for a different firm than the one they are in?
- What does each role see first? What is the smallest useful first screen for a client?
- How does the admin know that setup is complete?
- Which permissions in `roles.json` do you check, and where?

## Not required

You do not need these. You can build them if you want to.

- Real authentication and passwords.
- Real email delivery to a real inbox.
- Billing and payment.
- The screens that come after onboarding. A simple first screen for each role is enough.
- Importing data from another product.

## Ideas to build on

The must-haves are the start. These ideas are here to start your thinking. Build some of them, or
build something better that is not on this list. We want to see what you think this feature needs.

- Invite many people at once from a list or a file.
- Show the admin what each role can and cannot do before they send an invite.
- Give a new firm a sample matter, so the first screen is not empty.
- Remind people who have not answered, and show the admin how setup is going.
- Let a client go through their first steps in their own language.
- Bring the firm's existing clients and matters in from a spreadsheet.
- Show each new person the one thing they should do first.

## Reference images

The two images below show the look of two states. They are a reference for style,
not a specification. They do not show the full flow. The names and numbers in them are examples and do
not match the seed data.

**One step of the admin's firm setup**

![One step of the admin's firm setup.](../../public/reference/02-firm-onboarding/01-firm-setup.png)

**The admin inviting the team, with the state of each invite**

![The admin inviting the team, with the state of each invite.](../../public/reference/02-firm-onboarding/02-invite-team.png)

## Where to start

- The page: `src/app/onboarding/page.tsx` (http://localhost:3000/onboarding).
- Save your data with `src/lib/store.ts`, or with a store of your own.

## Who is using the app

The starter has no sign-in. `data/users.json` has the people who exist already. How your flow knows
who is using it is your decision: a new visitor, an admin, an invited staff member or an invited client.
We must be able to go through the flow as each of them with no password and no outside account.

## What a strong submission shows

- A person can never see another firm's data or another client's matter. The server checks this.
- Every dead end is handled: an expired link, a used link, a wrong email, a cancelled invite.
- The client's flow uses plain words and very few steps, and works on a phone.
- Tests cover the invite rules.
