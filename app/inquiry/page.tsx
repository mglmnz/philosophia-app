import { AppShell } from "@/components/layout/AppShell";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { env } from "@/lib/env";

export default function InquiryPage() {
  return (
    <AppShell>
      <ChatWindow skill="deep-inquiry" siteKey={env.TURNSTILE_SITE_KEY ?? ""} />
    </AppShell>
  );
}
