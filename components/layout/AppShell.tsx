import { KbSidebar } from "@/components/kb/KbSidebar";
import { SkillNav } from "./SkillNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-dvh flex">
      <KbSidebar />
      <div className="flex-1 flex flex-col">
        <SkillNav />
        {children}
      </div>
    </div>
  );
}
