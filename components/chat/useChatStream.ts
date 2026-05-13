"use client";
import { useCallback, useRef, useState } from "react";
import type { SkillId } from "@/lib/prompts";
import { addEntry } from "@/lib/kb/repo";

export interface UiMessage {
  role: "user" | "assistant";
  content: string;
  pending?: boolean;
}

interface SendOpts {
  skill: SkillId;
  text: string;
}

export function useChatStream() {
  const [messages, setMessages] = useState<UiMessage[]>([]);
  const [streaming, setStreaming] = useState(false);
  const partialTool = useRef<{ name?: string; json?: string }>({});

  const send = useCallback(async ({ skill, text }: SendOpts) => {
    setStreaming(true);
    const history = [...messages, { role: "user" as const, content: text }];
    setMessages([...history, { role: "assistant", content: "", pending: true }]);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skill, history }),
    });
    if (!res.ok || !res.body) {
      setMessages((m) => m.slice(0, -1).concat({ role: "assistant", content: `Error: ${res.status}` }));
      setStreaming(false);
      return;
    }

    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    let curEvent = "";

    const handleLine = (line: string) => {
      if (line.startsWith("event: ")) curEvent = line.slice(7).trim();
      else if (line.startsWith("data: ")) {
        const data = JSON.parse(line.slice(6));
        if (curEvent === "text") {
          setMessages((m) => {
            const last = m[m.length - 1];
            return [...m.slice(0, -1), { ...last, content: last.content + data, pending: true }];
          });
        } else if (curEvent === "tool_use_start") {
          partialTool.current = { name: data.name, json: "" };
        } else if (curEvent === "tool_use_delta") {
          partialTool.current.json = (partialTool.current.json ?? "") + data;
        } else if (curEvent === "done") {
          // If a kb_propose tool finished, persist it
          if (partialTool.current.name === "kb_propose" && partialTool.current.json) {
            try {
              const parsed = JSON.parse(partialTool.current.json);
              void addEntry({
                title: parsed.title, kind: parsed.kind, markdown: parsed.markdown,
                tags: parsed.tags ?? [], skill,
              });
            } catch { /* malformed tool input — drop */ }
            partialTool.current = {};
          }
          setMessages((m) => {
            const last = m[m.length - 1];
            return [...m.slice(0, -1), { ...last, pending: false }];
          });
        } else if (curEvent === "budget_exceeded") {
          setMessages((m) => [...m, { role: "assistant", content: "_Daily token budget reached. Try tomorrow._" }]);
        } else if (curEvent === "error") {
          setMessages((m) => [...m, { role: "assistant", content: `Error: ${data.message}` }]);
        }
      } else if (line === "") {
        curEvent = "";
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let idx;
      while ((idx = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, idx);
        buf = buf.slice(idx + 1);
        handleLine(line);
      }
    }
    setStreaming(false);
  }, [messages]);

  return { messages, streaming, send };
}
