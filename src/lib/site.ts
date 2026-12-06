/** True in the read-only copy on GitHub Pages. False when you run the app. */
export const IS_STATIC_COPY = process.env.NEXT_PUBLIC_STATIC_COPY === "1";

export const REPO_URL = "https://github.com/legalytiai/legalyti-take-home-assignment";

/** The path of a file in public/. Use it for <Image src> and <img src>. */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
