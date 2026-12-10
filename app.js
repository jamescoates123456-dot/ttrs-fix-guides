// Front end: talks to the Express API with fetch() and draws the page.

const state = { q: "", category: "", selectedId: null, editingId: null };

const $ = (sel) => document.querySelector(sel);
const listEl = $("#list");
const detailEl = $("#detail");
const dialog = $("#formDialog");
const form = $("#guideForm");

// Escape text before putting it into HTML, so user input can't break the page.
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const dots = (n) => "●".repeat(n) + "○".repeat(5 - n);

async function api(path, options = {}) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
}

async function loadCategories() {
  const cats = await api("/api/categories");
  $("#categories").innerHTML = ["", ...cats].map((c) =>
    `<button class="chip ${c === state.category ? "active" : ""}" data-cat="${esc(c)}">${esc(c || "All")}</button>`
  ).join("");
  $("#catList").innerHTML = cats.map((c) => `<option value="${esc(c)}">`).join("");
}

async function loadList() {
  const params = new URLSearchParams({ q: state.q, category: state.category });
  const guides = await api(`/api/guides?${params}`);
  listEl.innerHTML = guides.length ? guides.map((g) => `
    <div class="card ${g.id === state.selectedId ? "selected" : ""}" data-id="${g.id}">
      <h3>${esc(g.title)}</h3>
      <div class="meta">
        <span class="tag">${esc(g.category)}</span>
        <span class="tag ${g.diy ? "diy" : "shop"}">${g.diy ? "DIY" : "Workshop"}</span>
        <span class="dots" title="Difficulty">${dots(g.difficulty)}</span>
      </div>
    </div>`).join("") : `<p class="empty">No guides match that search.</p>`;
}

async function showGuide(id) {
  state.selectedId = id;
  const g = await api(`/api/guides/${id}`);
  const list = (items) => items.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "<p class='empty'>None listed</p>";
  detailEl.innerHTML = `
    <h2>${esc(g.title)}</h2>
    <div class="meta">
      <span class="tag">${esc(g.category)}</span>
      <span class="tag ${g.diy ? "diy" : "shop"}">${g.diy ? "DIY" : "Workshop job"}</span>
      <span>Difficulty <span class="dots">${dots(g.difficulty)}</span></span>
      ${g.time ? `<span>⏱ ${esc(g.time)}</span>` : ""}
    </div>
    <h4>Symptoms</h4><p>${esc(g.symptoms) || "—"}</p>
    <h4>Tools</h4>${list(g.tools)}
    <h4>Parts</h4>${list(g.parts)}
    <h4>Steps</h4><ol>${g.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
    ${g.warnings ? `<div class="warning">⚠️ ${esc(g.warnings)}</div>` : ""}
    <div class="actions">
      <button id="editBtn">Edit</button>
      <button id="deleteBtn" class="danger">Delete</button>
    </div>`;
  $("#editBtn").onclick = () => openForm(g);
  $("#deleteBtn").onclick = () => removeGuide(g);
  loadList();
}

function openForm(g = null) {
  state.editingId = g?.id ?? null;
  $("#formTitle").textContent = g ? "Edit guide" : "New guide";
  $("#formError").textContent = "";
  form.reset();
  if (g) {
    for (const key of ["title", "category", "difficulty", "time", "symptoms", "warnings"]) form[key].value = g[key] ?? "";
    for (const key of ["tools", "parts", "steps"]) form[key].value = g[key].join("\n");
    form.diy.checked = g.diy;
  }
  dialog.showModal();
}

async function saveForm(e) {
  e.preventDefault();
  const lines = (v) => v.split("\n").map((s) => s.trim()).filter(Boolean);
  const body = {
    title: form.title.value, category: form.category.value,
    difficulty: Number(form.difficulty.value), time: form.time.value,
    diy: form.diy.checked, symptoms: form.symptoms.value, warnings: form.warnings.value,
    tools: lines(form.tools.value), parts: lines(form.parts.value), steps: lines(form.steps.value),
  };
  try {
    const saved = state.editingId
      ? await api(`/api/guides/${state.editingId}`, { method: "PUT", body: JSON.stringify(body) })
      : await api("/api/guides", { method: "POST", body: JSON.stringify(body) });
    dialog.close();
    await loadCategories();
    showGuide(saved.id);
  } catch (err) {
    $("#formError").textContent = err.message;
  }
}

async function removeGuide(g) {
  if (!confirm(`Delete "${g.title}"?`)) return;
  await api(`/api/guides/${g.id}`, { method: "DELETE" });
  state.selectedId = null;
  detailEl.innerHTML = `<p class="empty">Guide deleted.</p>`;
  await loadCategories();
  loadList();
}

// Wire up events
let searchTimer;
$("#search").addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { state.q = e.target.value; loadList(); }, 200);
});
$("#categories").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  state.category = chip.dataset.cat;
  loadCategories();
  loadList();
});
listEl.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) showGuide(Number(card.dataset.id));
});
$("#newBtn").onclick = () => openForm();
$("#cancelBtn").onclick = () => dialog.close();
form.addEventListener("submit", saveForm);

loadCategories();
loadList();
