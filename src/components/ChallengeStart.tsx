import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { Page } from "@/components/ui/Page";

/**
 * The placeholder shown on each challenge page.
 * Replace the page that uses it when you start your challenge.
 */
export function ChallengeStart({
  title,
  subtitle,
  briefPath,
  seed,
  children,
}: {
  title: string;
  subtitle: string;
  briefPath: string;
  seed: { label: string; value: string }[];
  children?: ReactNode;
}) {
  return (
    <Page title={title} subtitle={subtitle}>
      <Card className="flex flex-col gap-2 p-4">
        <h2 className="text-lg font-semibold">Nothing is built here yet</h2>
        <p className="text-secondary">
          Read the brief in <code className="rounded-sm bg-nav px-1">{briefPath}</code>. Then
          replace this page with your work.
        </p>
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
      </section>

      {children}
    </Page>
  );
}
