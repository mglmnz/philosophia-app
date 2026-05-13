import type Anthropic from "@anthropic-ai/sdk";

type ToolUnion = Anthropic.Messages.ToolUnion;

export const TOOLS: ToolUnion[] = [
  // Anthropic-hosted web search. Skill prompts reference SEP/IEP/PhilPapers explicitly.
  { type: "web_search_20260209", name: "web_search", max_uses: 8 } as unknown as ToolUnion,

  // Client-side tool. Server emits, browser intercepts & writes to Dexie.
  {
    name: "kb_propose",
    description:
      "Propose a knowledge-base entry for the user to accept. Use when the inquiry produces a durable artifact (claim, argument, definition, citation list, dialogue conclusion). The user keeps control: the entry is shown for confirmation.",
    input_schema: {
      type: "object",
      properties: {
        title: { type: "string", description: "Short, specific title." },
        kind: {
          type: "string",
          enum: ["claim", "argument", "concept", "citation", "dialogue-log", "essay-draft"],
        },
        markdown: { type: "string", description: "Body of the entry in Markdown." },
        tags: { type: "array", items: { type: "string" } },
      },
      required: ["title", "kind", "markdown"],
    },
  } as ToolUnion,
];
