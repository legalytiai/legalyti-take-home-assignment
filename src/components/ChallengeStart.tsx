import Image from "next/image";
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
  references,
  children,
}: {
  title: string;
  subtitle: string;
  briefPath: string;
  seed: { label: string; value: string }[];
  /** Images in public/reference/. */
  references: { src: string; caption: string }[];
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

      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold">Reference images</h2>
          <p className="text-secondary">
            These show the look of two states. They are a reference for style, not a
            specification. Click an image to open it at full size.
          </p>
        </div>
        {references.map((reference) => (
          <figure key={reference.src} className="flex flex-col gap-2">
            <a href={reference.src} target="_blank" rel="noreferrer">
              <Image
                src={reference.src}
                alt={reference.caption}
                width={2880}
                height={1800}
                className="h-auto w-full rounded-lg border border-hairline"
              />
            </a>
            <figcaption className="text-support text-secondary">{reference.caption}</figcaption>
          </figure>
        ))}
      </section>
    </Page>
  );
}
