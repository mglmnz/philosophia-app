import Dexie, { type Table } from "dexie";

export interface KbEntry {
  id?: number;
  title: string;
  kind: "claim" | "argument" | "concept" | "citation" | "dialogue-log" | "essay-draft";
  markdown: string;
  tags: string[];
  createdAt: number;
  skill: string;
}

class KbDb extends Dexie {
  entries!: Table<KbEntry, number>;
  constructor() {
    super("philosophia-kb");
    this.version(1).stores({
      entries: "++id, kind, createdAt, *tags",
    });
  }
}

export const db = new KbDb();
