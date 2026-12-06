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
      subtitle="Review edits that an AI suggests in a contract."
      slug="01-ai-editor"
      pageFile="src/app/editor/page.tsx"
      startAs="In the top bar, set “Test as” to an attorney."
      seed={[
        { label: "Paragraphs in the contract", value: String(document.paragraphs.length) },
        { label: "Prepared suggestions", value: String(suggestions.length) },
        { label: "Saved versions", value: String(versions.length) },
      ]}
      seedNote={`The contract is “${document.title}”.`}
    />
  );
}
