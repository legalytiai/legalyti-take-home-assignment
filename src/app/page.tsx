import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Page } from "@/components/ui/Page";

const CHALLENGES = [
  {
    href: "/editor",
    title: "AI editor",
    body: "Review edits that an AI suggests in a contract. Accept or reject each edit. Go back to an earlier version.",
    brief: "challenges/01-ai-editor/BRIEF.md",
  },
  {
    href: "/onboarding",
    title: "Firm onboarding",
    body: "Set up a new law firm. Invite its staff with a role. Bring a client to their first sign-in.",
    brief: "challenges/02-firm-onboarding/BRIEF.md",
  },
  {
    href: "/reports",
    title: "Analytics and reports",
    body: "Show a firm admin how the firm is doing. Let them build a custom report and download it.",
    brief: "challenges/03-analytics-reports/BRIEF.md",
  },
];

export default function HomePage() {
  return (
    <Page
      title="Legalyti take-home"
      subtitle="Pick one challenge and build it in this app. The README has the rules and how to submit."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {CHALLENGES.map((challenge) => (
          <Card key={challenge.href} className="flex flex-col gap-3 p-4">
            <h2 className="text-lg font-semibold">{challenge.title}</h2>
            <p className="flex-1 text-secondary">{challenge.body}</p>
            <code className="text-support text-secondary">{challenge.brief}</code>
            <Link
              href={challenge.href}
              className="inline-flex items-center gap-1 font-medium text-teal hover:text-teal-hover"
            >
              Open the page <ArrowRight size={14} aria-hidden />
            </Link>
          </Card>
        ))}
      </div>

      <Card className="flex flex-col gap-2 p-4">
        <h2 className="text-lg font-semibold">What this starter gives you</h2>
        <ul className="list-disc space-y-1 pl-5 text-secondary">
          <li>This shell, with a side nav and a top bar.</li>
          <li>
            A user switcher in the top bar. Use it to act as an admin, an attorney, a paralegal, a
            client or a signed-out visitor. There are no passwords.
          </li>
          <li>Base components in src/components/ui and design rules in DESIGN.md.</li>
          <li>Fake data for two law firms in data/, and a small file store in src/lib/store.ts.</li>
          <li>A fake email sender. Read what it sent at Email outbox.</li>
          <li>A fake AI for the AI editor challenge. You need no API key.</li>
        </ul>
      </Card>
    </Page>
  );
}
