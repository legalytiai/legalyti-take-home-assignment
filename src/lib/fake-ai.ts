import { readCollection } from "./store";
import type { Suggestion } from "./types";

/**
 * A fake AI for the AI editor challenge. It needs no API key.
 *
 * It returns the prepared suggestions in data/ai-editor/suggestions.json
 * after a short wait, like a real model call.
 *
 * - With no arguments it returns every prepared suggestion.
 * - With an instruction it returns the suggestions made for that instruction.
 * - With paragraph ids it returns only the suggestions for those paragraphs.
 *
 * The prepared instructions are in data/ai-editor/suggestions.json ("instruction").
 * You can change this file, or use a real model with your own key.
 * The app must still work with no key.
 */
export async function suggestEdits(options?: {
  instruction?: string;
  paragraphIds?: string[];
  delayMs?: number;
}): Promise<Suggestion[]> {
  const { instruction, paragraphIds, delayMs = 900 } = options ?? {};
  await new Promise((resolve) => setTimeout(resolve, delayMs));

  let suggestions = readCollection<Suggestion>("ai-editor/suggestions");
  if (instruction) {
    const wanted = instruction.trim().toLowerCase();
    suggestions = suggestions.filter((s) => s.instruction.toLowerCase() === wanted);
  }
  if (paragraphIds?.length) {
    suggestions = suggestions.filter((s) => paragraphIds.includes(s.paragraphId));
  }
  return suggestions;
}
