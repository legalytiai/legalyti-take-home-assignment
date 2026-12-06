import fs from "node:fs";
import path from "node:path";

/**
 * A small file store. There is no database.
 *
 * - Seed data is in data/<name>.json. Do not edit those files.
 * - The first write copies a collection to .data/<name>.json (not in git).
 * - Reads use .data/ when the file exists, and data/ when it does not.
 * - "npm run reset" deletes .data/.
 *
 * Use it from server code only (server components, server actions, route handlers).
 * You can replace this store if your challenge needs more. Say why in SUBMISSION.md.
 */

const SEED_DIR = path.join(process.cwd(), "data");
const LOCAL_DIR = path.join(process.cwd(), ".data");

function fileFor(dir: string, name: string) {
  return path.join(dir, `${name}.json`);
}

/** Read a collection, for example readCollection<Matter>("matters"). */
export function readCollection<T>(name: string): T[] {
  const local = fileFor(LOCAL_DIR, name);
  const file = fs.existsSync(local) ? local : fileFor(SEED_DIR, name);
  return JSON.parse(fs.readFileSync(file, "utf8")) as T[];
}

/** Read a file that holds one object, for example readOne<EditorDocument>("ai-editor/document"). */
export function readOne<T>(name: string): T {
  const local = fileFor(LOCAL_DIR, name);
  const file = fs.existsSync(local) ? local : fileFor(SEED_DIR, name);
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

/** Replace a collection (or a single object) in .data/. */
export function writeCollection<T>(name: string, value: T[] | T): void {
  const file = fileFor(LOCAL_DIR, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(value, null, 2));
}

/** Add one row to a collection and return it. */
export function appendToCollection<T>(name: string, row: T): T {
  const rows = readCollection<T>(name);
  rows.push(row);
  writeCollection(name, rows);
  return row;
}
