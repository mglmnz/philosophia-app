import type { SkillId } from "@/lib/prompts";

const HAIKU = "claude-haiku-4-5-20251001";
const SONNET = "claude-sonnet-4-6";
const OPUS = "claude-opus-4-7";

export function pickModel(skill: SkillId): string {
  switch (skill) {
    case "knowledge-synthesis":
    case "argument-mapping":
      return HAIKU;
    case "philosophical-writing":
      return OPUS;
    case "deep-inquiry":
    case "socratic-dialogue":
    default:
      return SONNET;
  }
}
