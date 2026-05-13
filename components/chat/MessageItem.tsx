"use client";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import type { UiMessage } from "./useChatStream";

export function MessageItem({ msg }: { msg: UiMessage }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} my-2`}>
      <div className={`max-w-[75ch] rounded-2xl px-4 py-3 ${
        isUser ? "bg-primary text-primary-foreground" : "bg-muted"
      }`}>
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
          {msg.content || (msg.pending ? "…" : "")}
        </ReactMarkdown>
      </div>
    </div>
  );
}
