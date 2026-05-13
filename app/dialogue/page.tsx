import { AppShell } from "@/components/layout/AppShell";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { env } from "@/lib/env";

export default function DialoguePage() {
  return (
    <AppShell>
      <ChatWindow skill="socratic-dialogue" siteKey={env.TURNSTILE_SITE_KEY ?? ""} />
    </AppShell>
  );
}
