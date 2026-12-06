import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { asset } from "@/lib/site";

/** Shows a challenge's BRIEF.md on the page. The file in challenges/ is the source. */
export function Brief({ slug }: { slug: string }) {
  const file = path.join(process.cwd(), "challenges", slug, "BRIEF.md");
  const markdown = fs
    .readFileSync(file, "utf8")
    // The page already has a title.
    .replace(/^# .*\n/, "")
    // Image paths in the file are relative to the file. Point them at public/.
    .replaceAll("../../public/reference/", asset("/reference/"));

  return (
    <article
      className="brief rounded-lg border border-hairline bg-card px-6 py-2"
      dangerouslySetInnerHTML={{ __html: marked.parse(markdown, { async: false }) }}
    />
  );
}
