import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Page } from "@/components/ui/Page";
import { IS_STATIC_COPY, REPO_URL } from "@/lib/site";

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
];

const STEPS = [
  "Read the three briefs and pick one challenge.",
  "Make your own private copy of the repository and run the app on your computer.",
  "Build your challenge. Start with the must-haves, then add your own ideas.",
  "Fill in SUBMISSION.md. It is your written answer.",
  "Open a pull request in your own repository and send us the link.",
];

export default function HomePage() {
  return (
    <Page
      title="Legalyti take-home challenge"
      subtitle="You pick one of three features and build it in this starter app."
    >
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Pick one challenge</h2>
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
          <dt className="font-medium">Test users</dt>
          <dd className="text-secondary">
            The app has no sign-in page and no passwords.{" "}
            {IS_STATIC_COPY
              ? "When you run it, a “Test as” menu in the top bar"
              : "The “Test as” menu in the top bar"}{" "}
            lets you see the app as any seeded person: an admin, an attorney, a paralegal or a
            client of either firm, or a signed-out visitor. Use it to check that each person sees
            only what they should.
          </dd>
          <dt className="font-medium">Seed data</dt>
          <dd className="text-secondary">
            Two fictional law firms with a year of matters, leads, payments and deadlines, and one
            contract with suggested edits. It is in data/. A small file store in src/lib/store.ts
            reads and writes it. There is no database.
          </dd>
          <dt className="font-medium">A fake AI</dt>
          <dd className="text-secondary">
            For the AI editor challenge, src/lib/fake-ai.ts returns prepared suggestions. You need
            no API key.
          </dd>
          <dt className="font-medium">Design</dt>
          <dd className="text-secondary">
            This shell, base components in src/components/ui, and the design rules in DESIGN.md.
            Each brief has two reference images.
          </dd>
        </dl>
      </Card>
    </Page>
  );
}
