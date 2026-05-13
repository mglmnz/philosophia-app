"use client";
import { Button } from "@/components/ui/button";
import { listEntries } from "@/lib/kb/repo";
import { buildZip } from "@/lib/kb/export";

export function ExportButton() {
  async function onClick() {
    const entries = await listEntries();
    if (entries.length === 0) return alert("KB is empty.");
    const blob = await buildZip(entries);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `philosophia-kb-${new Date().toISOString().slice(0,10)}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  }
  return <Button variant="outline" onClick={onClick}>Export KB</Button>;
}
