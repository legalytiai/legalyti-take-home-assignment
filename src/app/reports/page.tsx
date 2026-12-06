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
      briefPath="challenges/03-analytics-reports/BRIEF.md"
      seed={[
        { label: "Matters", value: String(matters.length) },
        { label: "Leads", value: String(leads.length) },
        { label: "Payments", value: String(payments.length) },
        { label: "Deadlines", value: String(deadlines.length) },
      ]}
    >
      <p className="text-support text-secondary">
        These counts cover both firms in the seed data. A report must show one firm only.
      </p>
    </ChallengeStart>
  );
}
