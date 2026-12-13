# Challenge 5: Retainers and receipts

## The problem

Before a law firm starts work for a client, the client signs a retainer agreement. It is a
contract that says what the firm will do, what the fee is and when the client pays. After each
payment, the client gets a receipt.

Today a paralegal copies a Word file, types the client's name and the fee by hand, and saves a PDF.
The receipt is a second Word file. Mistakes happen: a wrong fee, the name of the last client, a
receipt number that is used twice.

Build the system that makes both documents from the firm's data.

## Who uses it

- **Paralegal or admin:** prepares the retainer agreement for a new matter and sends it to the
  client. Makes a receipt when a payment arrives.
- **Attorney:** checks the agreement before it goes out, and sometimes changes the fee or adds a
  term.
- **Client:** reads the agreement, often on a phone, and accepts it. Keeps the receipt for their
  records.

## Must-haves

These are the minimum. You can add more features, and you can solve the problem a different way if
you think it is better for the person who uses it.

1. **Make a retainer agreement.** A staff member picks a matter. The system fills the firm's
   template with the firm, the client, the matter, the attorney, the fee and the payment dates, and
   shows the result.
2. **Missing data.** The template asks for one thing that the seed data does not have. The staff
   member sees what is missing and can type it in. An agreement never goes to a client with an
   empty space or a raw `{{placeholder}}` in it.
3. **Change it before it goes out.** A staff member can change the fee and the payment dates, and
   can add a term. The amounts in the agreement always add up to the fee.
4. **Issue it.** A staff member issues the agreement. An issued agreement does not change. A later
   change makes a new version, and the old version stays on record.
5. **The client accepts.** The client opens the agreement, reads it and accepts it by typing their
   name. The agreement records who accepted, and when. A client sees only their own agreement.
6. **Make a receipt.** A staff member makes a receipt for a payment that is paid. The receipt shows
   the firm, the client, the matter, the amount, the date paid, and what the client still owes on
   that matter.
7. **Receipt numbers.** Each firm's receipts have numbers that go up by one, with no number missing
   and no number used twice. A payment has one receipt at most.
8. **Print.** Both documents print well on paper, and a person can save them as a PDF from the
   browser's print window.

## The seed data

Two firms. Treat November 30, 2026 as "today".

| File | Rows | What it holds |
|---|---|---|
| `data/billing/retainer-template.json` | 1 | The retainer template: its paragraphs, with placeholders such as `{{client.name}}`, and extra terms for some case types. |
| `data/billing/firm-billing.json` | 2 | For each firm: the address, the billing contact, the letters that start a receipt number, and the last receipt number the firm used on paper. |
| `data/billing/retainers.json` | 0 | Empty. The shape of an agreement is yours to design. |
| `data/billing/receipts.json` | 0 | Empty. The shape of a receipt is yours to design. |
| `data/matters.json` | 330 | Client name, case type, attorney and fee. |
| `data/payments.json` | 660 | Two payments for each matter. `status` is `PAID`, `PENDING`, `FAILED` or `REFUNDED`. |
| `data/firms.json` | 2 | The firms. |
| `data/users.json` | 29 | Staff and clients. A client's `matterIds` lists the matters they can see. |

The types are in `src/lib/types.ts`. Things to know about the data:

- Each matter has two payments, and each is half of the fee.
- 430 payments are paid, 152 are pending, 67 failed and 11 were refunded.
- The template has the placeholder `{{client.address}}`. No file has a client's address.
- The first receipt you make for a firm continues from the firm's last paper receipt number.

## Decisions that are yours

- How does a staff member find the matters that need an agreement, and the payments that need a
  receipt?
- What can a staff member change in an agreement, and what is fixed by the template?
- What happens to a payment schedule when the fee changes?
- What does the client see before they accept, and after?
- What happens when a client asks for a change after the agreement is issued?
- Do you make a receipt for a refunded payment? What does it say?
- How do you make sure that two staff members who make a receipt at the same moment do not get
  the same number?
- How do you write money and dates, so that a client in any country reads them the same way?

## Not required

You do not need these. You can build them if you want to.

- A real e-signature service. A typed name is enough.
- Taking a payment by card.
- Sending real email.
- A PDF file made on the server. A page that prints well is enough.
- An editor for the template itself.

## Ideas to build on

The must-haves are the start. These ideas are here to start your thinking. Build some of them, or
build something better that is not on this list. We want to see what you think this feature needs.

- Show the staff member what changed between two versions of an agreement.
- Let the firm edit its own template, with a list of the placeholders it can use.
- Make the agreement in the client's language, next to the English text.
- Check an agreement before it is issued: a fee far from the usual fee for that case type, a
  payment date in the past.
- Make one statement for a matter: every payment, every receipt and what is still owed.
- Make the receipts for many payments in one action.
- Void a receipt that was made by mistake, and keep its number on record.
- Remind the client about an agreement they have not accepted.

## Reference images

The two images below show the look of two states. They are a reference for style,
not a specification. They do not show the full feature. The names and numbers in them are examples and
do not match the seed data.

**A retainer agreement before it is issued**

![A draft retainer agreement, with the missing client address marked.](../../public/reference/05-retainers-receipts/01-retainer-agreement.png)

**The payments of a matter, and a receipt**

![The payments of one matter, and the receipt for the paid one.](../../public/reference/05-retainers-receipts/02-receipt.png)

A printed document can look different from the app: it is a letter from a law firm.

## Where to start

- The page: `src/app/billing/page.tsx` (http://localhost:3000/billing).
- Save your data with `src/lib/store.ts`, or with a store of your own.

## Who is using the app

The starter has no sign-in. `data/users.json` has the people of both firms, with a `role` and a
`firmId`. How your pages know who is looking is your decision. We must be able to use the system as
a staff member of each firm and as a client, with no password. Each firm has four clients who can
sign in.

## What a strong submission shows

- The numbers are right: the payments add up to the fee, and what the client owes is correct after
  a failed or a refunded payment. Tests prove it on the seed data.
- No agreement or receipt of one firm can be opened by another firm, or by a different client, by
  changing a URL or a request.
- An issued agreement cannot be changed, by the page or by a direct request.
- Receipt numbers stay correct when two requests arrive at the same time.
- The printed page looks like a document that a law firm would send.
