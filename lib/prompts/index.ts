import { loadPrompt } from "./loader";

export type SkillId =
  | "deep-inquiry"
  | "socratic-dialogue"
  | "philosophical-writing"
  | "knowledge-synthesis"
  | "argument-mapping";

export interface SkillPrompt {
  id: SkillId;
  label: string;
  description: string;
  systemPrompt: string;
}

const META: Omit<SkillPrompt, "systemPrompt">[] = [
  { id: "deep-inquiry",          label: "Deep Inquiry",          description: "Investigate a philosophical question rigorously." },
  { id: "socratic-dialogue",     label: "Socratic Dialogue",     description: "Stress-test your position through dialectic." },
  { id: "philosophical-writing", label: "Philosophical Writing", description: "Draft an essay with proper argumentation." },
  { id: "knowledge-synthesis",   label: "Knowledge Synthesis",   description: "Persist findings to your session KB." },
  { id: "argument-mapping",      label: "Argument Mapping",      description: "Extract premises, conclusions, hidden assumptions." },
];

export const SKILLS: SkillPrompt[] = META.map((m) => ({
  ...m,
  systemPrompt: loadPrompt(m.id),
}));

export function getSkill(id: SkillId): SkillPrompt | undefined {
  return SKILLS.find((s) => s.id === id);
}
