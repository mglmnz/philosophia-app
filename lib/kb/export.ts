import JSZip from "jszip";
import type { KbEntry } from "./db";

function slugify(s: string): string {
  return s.toLowerCase().normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim().replace(/\s+/g, "-").slice(0, 80) || "untitled";
}

export async function buildZip(entries: KbEntry[]): Promise<Blob> {
  const zip = new JSZip();
  const index: string[] = ["# Philosophia KB", "", `Exported ${new Date().toISOString()}`, ""];

  for (const e of entries) {
    const path = `${e.kind}/${slugify(e.title)}.md`;
    const front = [
      "---",
      `title: ${JSON.stringify(e.title)}`,
      `kind: ${e.kind}`,
      `skill: ${e.skill}`,
      `tags: [${e.tags.map((t) => JSON.stringify(t)).join(", ")}]`,
      `createdAt: ${new Date(e.createdAt).toISOString()}`,
      "---",
      "",
      e.markdown,
    ].join("\n");
    zip.file(path, front);
    index.push(`- [${e.title}](${path})`);
  }
  zip.file("index.md", index.join("\n"));

  return zip.generateAsync({ type: "blob" });
}
