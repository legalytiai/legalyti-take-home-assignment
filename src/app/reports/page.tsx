import { ChallengeStart } from "@/components/ChallengeStart";
import { readCollection } from "@/lib/store";
import type { Deadline, Lead, Matter, Payment } from "@/lib/types";

export default function ReportsPage() {
  // These counts cover BOTH firms. Your reports must show one firm only.
  const matters = readCollection<Matter>("matters");
  const leads = readCollection<Lead>("leads");
  const payments = readCollection<Payment>("payments");
  const deadlines = readCollection<Deadline>("deadlines");

  return (
    <ChallengeStart
      title="Analytics and reports"
      subtitle="Reports for the admins of one firm."
      slug="03-analytics-reports"
      pageFile="src/app/reports/page.tsx"
      startAs="In the top bar, set “Test as” to an admin of one firm."
      seed={[
        { label: "Matters", value: matters.length.toLocaleString("en-US") },
        { label: "Leads", value: leads.length.toLocaleString("en-US") },
        { label: "Payments", value: payments.length.toLocaleString("en-US") },
        { label: "Deadlines", value: deadlines.length.toLocaleString("en-US") },
      ]}
      seedNote="These counts cover both firms in the seed data. A report must show one firm only."
    />
  );
}
