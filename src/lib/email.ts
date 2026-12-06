import { appendToCollection } from "./store";
import type { OutboxEmail } from "./types";

/**
 * A fake email sender. It sends nothing.
 * It prints the email in the terminal and saves it in the "outbox" collection.
 * Open /outbox in the app to read the saved emails and click their links.
 */
export function sendEmail(input: { to: string; subject: string; body: string }): OutboxEmail {
  const email: OutboxEmail = {
    id: `email_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    sentAt: new Date().toISOString(),
    ...input,
  };
  console.log(`\n[email] To: ${email.to}\n[email] Subject: ${email.subject}\n${email.body}\n`);
  return appendToCollection<OutboxEmail>("outbox", email);
}
