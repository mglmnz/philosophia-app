import { describe, it, expect } from "vitest";
import { TOOLS } from "@/lib/agent/tools";

describe("agent tools", () => {
  it("includes hosted web_search", () => {
    expect(TOOLS.some((t: any) => t.type?.startsWith("web_search"))).toBe(true);
  });
  it("includes kb_propose custom tool with required schema", () => {
    const kb = TOOLS.find((t: any) => t.name === "kb_propose") as any;
    expect(kb).toBeDefined();
    expect(kb.input_schema.required).toEqual(["title", "kind", "markdown"]);
  });
});
