"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

declare global {
  interface Window { turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => string } }
}

interface Props {
  onSend: (text: string) => void;
  disabled?: boolean;
  siteKey: string;
}

const BYPASS = process.env.NEXT_PUBLIC_DEV_BYPASS === "1";

export function MessageInput({ onSend, disabled, siteKey }: Props) {
  const [text, setText] = useState("");
  const [verified, setVerified] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (verified) return;
    if (BYPASS) {
      void fetch("/api/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })
        .then((r) => r.json())
        .then((j) => { if (j.ok) setVerified(true); });
      return;
    }
    if (!ref.current || !window.turnstile) return;
    window.turnstile.render(ref.current, {
      sitekey: siteKey,
      callback: async (token: string) => {
        const r = await fetch("/api/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        const j = await r.json();
        if (j.ok) setVerified(true);
      },
    });
  }, [verified, siteKey]);

  if (!verified) {
    return (
      <div className="p-4 border-t flex justify-center">
        <div ref={ref} />
      </div>
    );
  }

  return (
    <div className="p-4 border-t flex gap-2">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask, claim, or pose a question…"
        rows={2}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && text.trim()) {
            onSend(text); setText("");
          }
        }}
      />
      <Button
        disabled={disabled || !text.trim()}
        onClick={() => { onSend(text); setText(""); }}
      >Send</Button>
    </div>
  );
}
