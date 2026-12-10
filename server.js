// Back end: an Express server with a small REST API, which also serves the front end.
import express from "express";
import {
  listGuides, getGuide, insertGuide, updateGuide, deleteGuide, listCategories,
} from "./db.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));

// Check that a guide sent from the browser has what it needs.
function validate(body) {
  if (!body.title?.trim()) return "Title is required";
  if (!body.category?.trim()) return "Category is required";
  if (!Array.isArray(body.steps) || body.steps.length === 0) return "Add at least one step";
  return null;
}

// GET /api/guides?q=boost&category=Engine  -> search and filter
app.get("/api/guides", (req, res) => {
  res.json(listGuides({ q: req.query.q || "", category: req.query.category || "" }));
});

app.get("/api/categories", (req, res) => res.json(listCategories()));

app.get("/api/guides/:id", (req, res) => {
  const guide = getGuide(req.params.id);
  guide ? res.json(guide) : res.status(404).json({ error: "Guide not found" });
});

app.post("/api/guides", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });
  res.status(201).json(insertGuide(req.body));
});

app.put("/api/guides/:id", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });
  const guide = updateGuide(req.params.id, req.body);
  guide ? res.json(guide) : res.status(404).json({ error: "Guide not found" });
});

app.delete("/api/guides/:id", (req, res) => {
  deleteGuide(req.params.id) ? res.status(204).end() : res.status(404).json({ error: "Guide not found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`TT RS fix guides running at http://localhost:${PORT}`));
