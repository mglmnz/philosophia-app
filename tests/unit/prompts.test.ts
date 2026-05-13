import { describe, it, expect } from "vitest";
import { SKILLS, getSkill } from "@/lib/prompts";

describe("skill registry", () => {
  it("exposes all five skills", () => {
    expect(SKILLS.map((s) => s.id).sort()).toEqual([
      "argument-mapping",
      "deep-inquiry",
      "knowledge-synthesis",
      "philosophical-writing",
      "socratic-dialogue",
    ]);
  });

  it("each skill has non-empty system prompt", () => {
    for (const s of SKILLS) {
      expect(s.systemPrompt.length).toBeGreaterThan(100);
    }
  });

  it("getSkill returns by id", () => {
    expect(getSkill("deep-inquiry")?.id).toBe("deep-inquiry");
    expect(getSkill("nope" as never)).toBeUndefined();
  });
});
