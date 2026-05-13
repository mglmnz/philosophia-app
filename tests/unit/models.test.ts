import { describe, it, expect } from "vitest";
import { pickModel } from "@/lib/agent/models";

describe("pickModel", () => {
  it("uses haiku for synthesis / mapping", () => {
    expect(pickModel("knowledge-synthesis")).toMatch(/haiku/);
    expect(pickModel("argument-mapping")).toMatch(/haiku/);
  });
  it("uses sonnet for inquiry / dialogue", () => {
    expect(pickModel("deep-inquiry")).toMatch(/sonnet/);
    expect(pickModel("socratic-dialogue")).toMatch(/sonnet/);
  });
  it("uses opus for writing", () => {
    expect(pickModel("philosophical-writing")).toMatch(/opus/);
  });
});
