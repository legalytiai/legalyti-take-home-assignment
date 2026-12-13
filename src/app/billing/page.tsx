import { ChallengeStart } from "@/components/ChallengeStart";
import { readCollection, readOne } from "@/lib/store";
import type { Matter, Payment, RetainerTemplate } from "@/lib/types";

export default function BillingPage() {
  // These counts cover BOTH firms. Your pages must show one firm only.
  const matters = readCollection<Matter>("matters");
  const payments = readCollection<Payment>("payments");
  const template = readOne<RetainerTemplate>("billing/retainer-template");
  const placeholders = new Set(
    template.paragraphs.flatMap((paragraph) => paragraph.text.match(/\{\{[^}]+\}\}/g) ?? []),
  );

  return (
    <ChallengeStart
      title="Retainers and receipts"
      subtitle="The agreement a client signs before the work starts, and the receipt for each payment."
      slug="05-retainers-receipts"
      pageFile="src/app/billing/page.tsx"
      seed={[
        { label: "Matters", value: matters.length.toLocaleString("en-US") },
        { label: "Paid payments", value: String(payments.filter((p) => p.status === "PAID").length) },
        { label: "Template paragraphs", value: String(template.paragraphs.length) },
        { label: "Placeholders", value: String(placeholders.size) },
      ]}
      seedNote="These counts cover both firms in the seed data. Each agreement and each receipt belongs to one firm."
    />
  );
}
