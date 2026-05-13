import { AppShell } from "@/components/layout/AppShell";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { env } from "@/lib/env";

export default function WritingPage() {
  return (
    <AppShell>
      <ChatWindow skill="philosophical-writing" siteKey={env.TURNSTILE_SITE_KEY ?? ""} />
    </AppShell>
  );
}
