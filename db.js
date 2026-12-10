// Database layer: uses SQLite built into Node.js 22+ (no extra install needed).
import { DatabaseSync } from "node:sqlite";
import { seedGuides } from "./seed.js";

const db = new DatabaseSync("guides.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS guides (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    title       TEXT NOT NULL,
    category    TEXT NOT NULL,
    difficulty  INTEGER NOT NULL DEFAULT 1,
    time        TEXT,
    diy         INTEGER NOT NULL DEFAULT 1,
    symptoms    TEXT,
    tools       TEXT NOT NULL DEFAULT '[]',
    parts       TEXT NOT NULL DEFAULT '[]',
    steps       TEXT NOT NULL DEFAULT '[]',
    warnings    TEXT,
    created_at  TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

// Fill the database with starter guides the first time it runs.
const { count } = db.prepare("SELECT COUNT(*) AS count FROM guides").get();
if (count === 0) {
  for (const g of seedGuides) insertGuide(g);
  console.log(`Seeded ${seedGuides.length} starter guides.`);
}

// Lists (tools, parts, steps) are stored as JSON text; turn them back into arrays.
function toGuide(row) {
  if (!row) return null;
  return {
    ...row,
    diy: Boolean(row.diy),
    tools: JSON.parse(row.tools),
    parts: JSON.parse(row.parts),
    steps: JSON.parse(row.steps),
  };
}

function params(g) {
  return [
    g.title, g.category, Number(g.difficulty) || 1, g.time || "",
    g.diy ? 1 : 0, g.symptoms || "",
    JSON.stringify(g.tools || []), JSON.stringify(g.parts || []),
    JSON.stringify(g.steps || []), g.warnings || "",
  ];
}

export function listGuides({ q = "", category = "" } = {}) {
  const like = `%${q}%`;
  const rows = db.prepare(`
    SELECT * FROM guides
    WHERE (? = '' OR category = ?)
      AND (title LIKE ? OR symptoms LIKE ? OR steps LIKE ?)
    ORDER BY category, title
  `).all(category, category, like, like, like);
  return rows.map(toGuide);
}

export function getGuide(id) {
  return toGuide(db.prepare("SELECT * FROM guides WHERE id = ?").get(id));
}

export function insertGuide(g) {
  const result = db.prepare(`
    INSERT INTO guides (title, category, difficulty, time, diy, symptoms, tools, parts, steps, warnings)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(...params(g));
  return getGuide(result.lastInsertRowid);
}

export function updateGuide(id, g) {
  const result = db.prepare(`
    UPDATE guides SET title=?, category=?, difficulty=?, time=?, diy=?, symptoms=?,
      tools=?, parts=?, steps=?, warnings=?
    WHERE id = ?
  `).run(...params(g), id);
  return result.changes ? getGuide(id) : null;
}

export function deleteGuide(id) {
  return db.prepare("DELETE FROM guides WHERE id = ?").run(id).changes > 0;
}

export function listCategories() {
  return db.prepare("SELECT DISTINCT category FROM guides ORDER BY category").all().map(r => r.category);
}
