import { getClient } from "./client";
import { TOOLS } from "./tools";
import { pickModel } from "./models";
import type { SkillId } from "@/lib/prompts";
import { getSkill } from "@/lib/prompts";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export async function* streamChat(opts: {
  skill: SkillId;
  history: ChatTurn[];
  signal?: AbortSignal;
}): AsyncGenerator<{ type: string; data: unknown }, void, unknown> {
  const skill = getSkill(opts.skill);
  if (!skill) throw new Error(`Unknown skill: ${opts.skill}`);

  const stream = getClient().messages.stream(
    {
      model: pickModel(opts.skill),
      max_tokens: 4096,
      system: skill.systemPrompt,
      tools: TOOLS,
      messages: opts.history.map((t) => ({ role: t.role, content: t.content })),
    },
    opts.signal ? { signal: opts.signal } : undefined,
  );

  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
      yield { type: "text", data: event.delta.text };
    } else if (event.type === "content_block_start" && event.content_block.type === "tool_use") {
      yield { type: "tool_use_start", data: { name: event.content_block.name, id: event.content_block.id } };
    } else if (event.type === "content_block_delta" && event.delta.type === "input_json_delta") {
      yield { type: "tool_use_delta", data: event.delta.partial_json };
    } else if (event.type === "message_stop") {
      const final = await stream.finalMessage();
      yield { type: "usage", data: final.usage };
      yield { type: "done", data: null };
    }
  }
}
