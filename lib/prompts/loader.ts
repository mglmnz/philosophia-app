import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "lib/prompts/source");

export function loadPrompt(slug: string): string {
  return fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8");
}
