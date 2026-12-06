import { ChallengeStart } from "@/components/ChallengeStart";
import { readCollection, readOne } from "@/lib/store";
import type { DocVersion, EditorDocument, Suggestion } from "@/lib/types";

export default function EditorPage() {
  const document = readOne<EditorDocument>("ai-editor/document");
  const suggestions = readCollection<Suggestion>("ai-editor/suggestions");
  const versions = readCollection<DocVersion>("ai-editor/versions");

  return (
    <ChallengeStart
      title="AI editor"
      subtitle={document.title}
      briefPath="challenges/01-ai-editor/BRIEF.md"
      references={[
        {
          src: "/reference/01-ai-editor/01-inline-edits.png",
          caption: "Suggested edits inside the document, with removed and added words.",
        },
        {
          src: "/reference/01-ai-editor/02-version-history.png",
          caption: "An earlier version compared with the current document.",
        },
      ]}
      seed={[
        { label: "Paragraphs", value: String(document.paragraphs.length) },
        { label: "Prepared suggestions", value: String(suggestions.length) },
        { label: "Saved versions", value: String(versions.length) },
      ]}
    />
  );
}
