"use client";
import Script from "next/script";
import { useChatStream } from "./useChatStream";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import type { SkillId } from "@/lib/prompts";

export function ChatWindow({ skill, siteKey }: { skill: SkillId; siteKey: string }) {
  const { messages, streaming, send } = useChatStream();
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      <div className="flex flex-col h-full">
        <MessageList messages={messages} />
        <MessageInput
          siteKey={siteKey}
          disabled={streaming}
          onSend={(text) => send({ skill, text })}
        />
      </div>
    </>
  );
}
