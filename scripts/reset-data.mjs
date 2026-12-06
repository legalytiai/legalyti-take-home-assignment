// Deletes your local changes (.data/) so the app reads the seed data again.
import fs from "node:fs";
import path from "node:path";

fs.rmSync(path.join(process.cwd(), ".data"), { recursive: true, force: true });
console.log("Local data deleted. The app now reads the seed data in data/.");
