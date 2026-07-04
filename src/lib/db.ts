import Database from "better-sqlite3";
import path from "path";

const db = new Database(path.join(process.cwd(), "dev.db"));

db.pragma("journal_mode = WAL");

db.exec(`CREATE TABLE IF NOT EXISTS entries (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  mood TEXT,
  tags TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
)`);

db.exec(`CREATE TRIGGER IF NOT EXISTS update_entries_updated_at
AFTER UPDATE ON entries
FOR EACH ROW
BEGIN
  UPDATE entries SET updated_at = datetime('now') WHERE id = OLD.id;
END`);

function randomId() {
  return (
    Math.random().toString(36).slice(2, 10) +
    Math.random().toString(36).slice(2, 10)
  );
}

export type TEntry = {
  id: string;
  title: string;
  content: string;
  mood: string | null;
  tags: string | null;
  created_at: string;
  updated_at: string;
};

export const dbClient = {
  listEntries: (): TEntry[] => {
    return db.prepare("SELECT * FROM entries ORDER BY datetime(created_at) DESC").all() as TEntry[];
  },
  getEntry: (id: string) => {
    const row = db.prepare("SELECT * FROM entries WHERE id = ?").get(id) as TEntry | undefined;
    return row ?? null;
  },
  createEntry: (entry: { title: string; content: string; mood?: string; tags?: string }): TEntry => {
    const id = randomId();
    db.prepare(
      "INSERT INTO entries (id, title, content, mood, tags) VALUES (?, ?, ?, ?, ?)"
    ).run(id, entry.title, entry.content, entry.mood ?? null, entry.tags ?? null);
    const created = db.prepare("SELECT * FROM entries WHERE id = ?").get(id) as TEntry;
    return created;
  },
  updateEntry: (
    id: string,
    patch: { title?: string; content?: string; mood?: string; tags?: string }
  ) => {
    const existing = db.prepare("SELECT * FROM entries WHERE id = ?").get(id) as TEntry | undefined;
    if (!existing) return null;
    const next = {
      title: patch.title ?? existing.title,
      content: patch.content ?? existing.content,
      mood: patch.mood ?? existing.mood,
      tags: patch.tags ?? existing.tags,
    };
    const row = db
      .transaction(() => {
        db.prepare(
          "UPDATE entries SET title = ?, content = ?, mood = ?, tags = ? WHERE id = ?"
        ).run(next.title, next.content, next.mood ?? null, next.tags ?? null, id);
        return db.prepare("SELECT * FROM entries WHERE id = ?").get(id) as TEntry;
      })();
    return row;
  },
  deleteEntry: (id: string) => {
    const info = db.prepare("DELETE FROM entries WHERE id = ?").run(id);
    return info.changes > 0;
  },
};
