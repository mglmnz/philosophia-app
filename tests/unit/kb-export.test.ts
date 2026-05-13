import { describe, it, expect } from "vitest";
import { buildZip } from "@/lib/kb/export";
import type { KbEntry } from "@/lib/kb/db";
import JSZip from "jszip";

describe("kb export", () => {
  it("packs entries into per-kind folders with markdown filenames", async () => {
    const entries: KbEntry[] = [
      { id: 1, title: "Free will is illusory", kind: "claim", markdown: "# claim\n\n…", tags: [], createdAt: 1, skill: "deep-inquiry" },
      { id: 2, title: "Frankfurt cases",      kind: "concept", markdown: "# c", tags: ["frankfurt"], createdAt: 2, skill: "argument-mapping" },
    ];
    const blob = await buildZip(entries);
    const z = await JSZip.loadAsync(blob);
    expect(z.file("claim/free-will-is-illusory.md")).not.toBeNull();
    expect(z.file("concept/frankfurt-cases.md")).not.toBeNull();
    expect(z.file("index.md")).not.toBeNull();
  });
});
