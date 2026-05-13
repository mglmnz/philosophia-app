"use client";
import { useEffect, useRef } from "react";
import type { UiMessage } from "./useChatStream";
import { MessageItem } from "./MessageItem";

export function MessageList({ messages }: { messages: UiMessage[] }) {
  const bottom = useRef<HTMLDivElement>(null);
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      {messages.map((m, i) => <MessageItem key={i} msg={m} />)}
      <div ref={bottom} />
    </div>
  );
}
