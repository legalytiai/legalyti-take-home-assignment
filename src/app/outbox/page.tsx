import { Card } from "@/components/ui/Card";
import { Page } from "@/components/ui/Page";
import { formatDate } from "@/lib/format";
import { readCollection } from "@/lib/store";
import type { OutboxEmail } from "@/lib/types";

export const dynamic = "force-dynamic";

const URL_PATTERN = /(https?:\/\/[^\s]+|\/[a-z0-9\-_/?=&%.]+)/gi;

/** Shows every email that sendEmail() saved. Links in the body are clickable. */
export default function OutboxPage() {
  const emails = readCollection<OutboxEmail>("outbox").slice().reverse();

  return (
    <Page
      title="Email outbox"
      subtitle="The app sends no real email. Every email from sendEmail() is listed here."
    >
      {emails.length === 0 ? (
        <Card className="p-4 text-secondary">
          No emails yet. Call sendEmail() in src/lib/email.ts to add one.
        </Card>
      ) : (
        emails.map((email) => (
          <Card key={email.id} className="flex flex-col gap-2 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold">{email.subject}</h2>
              <span className="text-support text-secondary">{formatDate(email.sentAt)}</span>
            </div>
            <span className="text-support text-secondary">To: {email.to}</span>
            <p className="whitespace-pre-wrap">
              {email.body.split(URL_PATTERN).map((part, index) =>
                index % 2 === 1 ? (
                  <a key={index} href={part} className="text-teal underline">
                    {part}
                  </a>
                ) : (
                  part
                ),
              )}
            </p>
          </Card>
        ))
      )}
    </Page>
  );
}
