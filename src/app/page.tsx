import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Page } from "@/components/ui/Page";
import { REPO_URL } from "@/lib/site";

const CHALLENGES = [
  {
    href: "/editor",
    title: "1. AI editor",
    body: "Review edits that an AI suggests in a contract. Accept or reject each edit. Go back to an earlier version.",
  },
  {
    href: "/onboarding",
    title: "2. Firm onboarding",
    body: "Set up a new law firm. Invite its staff with a role. Bring a client to their first sign-in.",
  },
  {
    href: "/reports",
    title: "3. Analytics and reports",
    body: "Show a firm admin how the firm is doing. Let them build a custom report and download it.",
  },
  {
    href: "/leads",
    title: "4. Leads",
    body: "Show the people who asked a firm for help. Take each one from the first message to a signed client.",
  },
  {
    href: "/billing",
    title: "5. Retainers and receipts",
    body: "Make the agreement a client signs before the work starts, and the receipt for each payment.",
  },
];

const STEPS = [
  "Read the five briefs. Build one or more.",
  "Make your own private copy of the repository and run the app on your computer.",
  "Start with the must-haves. Then add the features you think the product needs.",
  "Fill in SUBMISSION.md. It is your written answer.",
  "Give us access to your repository.",
  "Record a demo video that is under 1 minute. Send us the two links.",
];

export default function HomePage() {
  return (
    <Page
      title="Legalyti take-home challenge"
      subtitle="Five features that we plan to build. Build one or more, and make them yours."
    >
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">The five challenges</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {CHALLENGES.map((challenge) => (
            <Card key={challenge.href} className="flex flex-col gap-3 p-4">
              <h3 className="font-semibold">{challenge.title}</h3>
              <p className="flex-1 text-secondary">{challenge.body}</p>
              <Link
                href={challenge.href}
                className="inline-flex items-center gap-1 font-medium text-teal hover:text-teal-hover"
              >
                Read the brief <ArrowRight size={14} aria-hidden />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <Card className="flex flex-col gap-3 p-4">
        <h2 className="text-lg font-semibold">How it works</h2>
        <ol className="list-decimal space-y-1 pl-5">
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="text-secondary">
          The{" "}
          <a href={`${REPO_URL}#readme`} className="font-medium text-teal hover:text-teal-hover">
            README
          </a>{" "}
          has the full rules, the steps to submit and what we look at.
        </p>
      </Card>

      <Card className="flex flex-col gap-3 p-4">
        <h2 className="text-lg font-semibold">What the starter gives you</h2>
        <dl className="grid gap-x-6 gap-y-3 md:grid-cols-[180px_1fr]">
          <dt className="font-medium">Seed data</dt>
          <dd className="text-secondary">
            Two fictional law firms with a year of matters, leads, payments and deadlines, one
            contract with prepared AI suggestions, and one retainer template. It is in data/. A small file store in src/lib/store.ts
            reads and writes it. There is no database and no sign-in.
          </dd>
          <dt className="font-medium">Design</dt>
          <dd className="text-secondary">
            This shell, base components in src/components/ui, and the design rules in DESIGN.md.
            The first three briefs have two reference images each.
          </dd>
        </dl>
      </Card>
    </Page>
  );
}
