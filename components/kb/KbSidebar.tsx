"use client";
import { useEffect, useState } from "react";
import { listEntries, removeEntry } from "@/lib/kb/repo";
import type { KbEntry } from "@/lib/kb/db";
import { ExportButton } from "./ExportButton";
import { Button } from "@/components/ui/button";

export function KbSidebar() {
  const [entries, setEntries] = useState<KbEntry[]>([]);
  const refresh = () => listEntries().then(setEntries);

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <aside className="w-72 border-r flex flex-col h-full">
      <div className="p-3 border-b flex justify-between items-center">
        <h2 className="font-semibold">Knowledge Base</h2>
        <ExportButton />
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {entries.length === 0 && (
          <p className="text-sm text-muted-foreground p-2">No entries yet. Claude will propose KB entries as your inquiry deepens.</p>
        )}
        {entries.map((e) => (
          <div key={e.id} className="rounded-md border p-2 text-sm">
            <div className="flex justify-between items-start gap-2">
              <div>
                <div className="font-medium">{e.title}</div>
                <div className="text-xs text-muted-foreground">{e.kind} · {e.skill}</div>
              </div>
              <Button size="sm" variant="ghost" onClick={() => removeEntry(e.id!).then(refresh)}>×</Button>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
