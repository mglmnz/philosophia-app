import { db, type KbEntry } from "./db";

export async function addEntry(e: Omit<KbEntry, "id" | "createdAt">) {
  return db.entries.add({ ...e, createdAt: Date.now() });
}
export async function listEntries() {
  return db.entries.orderBy("createdAt").reverse().toArray();
}
export async function removeEntry(id: number) {
  return db.entries.delete(id);
}
export async function clearAll() {
  return db.entries.clear();
}
