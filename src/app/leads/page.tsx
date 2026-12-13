import { ChallengeStart } from "@/components/ChallengeStart";
import { readCollection } from "@/lib/store";
import type { Lead, LeadDetails } from "@/lib/types";

export default function LeadsPage() {
  // These counts cover BOTH firms. Your page must show one firm only.
  const leads = readCollection<Lead>("leads");
  const details = readCollection<LeadDetails>("leads/details");

  return (
    <ChallengeStart
      title="Leads"
      subtitle="The people who asked one firm for help, from the first message to a signed client."
      slug="04-leads"
      pageFile="src/app/leads/page.tsx"
      seed={[
        { label: "Leads", value: leads.length.toLocaleString("en-US") },
        { label: "New, with no owner", value: String(leads.filter((l) => l.status === "NEW").length) },
        { label: "With no email", value: String(details.filter((d) => d.email === null).length) },
        { label: "With no phone number", value: String(details.filter((d) => d.phone === null).length) },
      ]}
      seedNote="These counts cover both firms in the seed data. The leads page must show one firm only."
    />
  );
}
