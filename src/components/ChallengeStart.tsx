import { Brief } from "@/components/Brief";
import { Card } from "@/components/ui/Card";
import { Page } from "@/components/ui/Page";

/**
 * The placeholder shown on each challenge page: where to start, the seed data and the brief.
 * Replace the page that uses it when you start your challenge.
 */
export function ChallengeStart({
  title,
  subtitle,
  slug,
  pageFile,
  startAs,
  seed,
  seedNote,
}: {
  title: string;
  subtitle: string;
  /** The folder in challenges/. */
  slug: string;
  /** The file to replace. */
  pageFile: string;
  /** Which test user to pick first. */
  startAs: string;
  seed: { label: string; value: string }[];
  seedNote?: string;
}) {
  return (
    <Page title={title} subtitle={subtitle}>
      <Card className="flex flex-col gap-3 p-4">
        <h2 className="text-lg font-semibold">Nothing is built here yet</h2>
        <p className="text-secondary">This page is a placeholder. To start this challenge:</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Read the brief below.</li>
          <li>{startAs}</li>
          <li>
            Replace <code className="rounded-sm bg-nav px-1">{pageFile}</code> with your work.
          </li>
        </ol>
      </Card>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Seed data for this challenge</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {seed.map((item) => (
            <Card key={item.label} className="flex flex-col gap-1 p-4">
              <span className="text-support text-secondary">{item.label}</span>
              <span className="text-2xl font-semibold">{item.value}</span>
            </Card>
          ))}
        </div>
        {seedNote ? <p className="text-support text-secondary">{seedNote}</p> : null}
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold">The brief</h2>
          <p className="text-support text-secondary">
            The same text is in challenges/{slug}/BRIEF.md.
          </p>
        </div>
        <Brief slug={slug} />
      </section>
    </Page>
  );
}
