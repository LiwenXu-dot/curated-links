const TYPE_META = {
  all: { label: "All" },
  youtube: { label: "YouTube" },
  website: { label: "Websites" },
  article: { label: "Articles" },
  tool: { label: "Tools" },
};

const TYPE_SINGULAR = {
  youtube: "YouTube",
  website: "Website",
  article: "Article",
  tool: "Tool",
};

const state = {
  payload: null,
  bookmarks: [],
  query: "",
  type: "all",
  category: "all",
  tag: null,
  sort: "featured",
};

const els = {
  subtitle: document.getElementById("site-subtitle"),
  statTotal: document.getElementById("stat-total"),
  statYoutube: document.getElementById("stat-youtube"),
  statWeb: document.getElementById("stat-web"),
  statCategories: document.getElementById("stat-categories"),
  searchInput: document.getElementById("search-input"),
  sortSelect: document.getElementById("sort-select"),
  typeTabs: document.getElementById("type-tabs"),
  categoryPills: document.getElementById("category-pills"),
  activeFilters: document.getElementById("active-filters"),
  resultCount: document.getElementById("result-count"),
  activeChips: document.getElementById("active-chips"),
  resetFilters: document.getElementById("reset-filters"),
  cardsGrid: document.getElementById("cards-grid"),
  emptyState: document.getElementById("empty-state"),
  emptyResetBtn: document.getElementById("empty-reset-btn"),
  openAddModal: document.getElementById("open-add-modal"),
  closeAddModal: document.getElementById("close-add-modal"),
  entryModal: document.getElementById("entry-modal"),
  entryForm: document.getElementById("entry-form"),
  entryUrl: document.getElementById("entry-url"),
  entryType: document.getElementById("entry-type"),
  categorySuggestions: document.getElementById("category-suggestions"),
  jsonOutputWrap: document.getElementById("json-output-wrap"),
  jsonOutput: document.getElementById("json-output"),
  copyJsonBtn: document.getElementById("copy-json-btn"),
  downloadJsonBtn: document.getElementById("download-json-btn"),
};

function extractYouTubeId(rawUrl) {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      return url.pathname.slice(1).split("/")[0] || null;
    }
    if (host === "youtube.com" || host === "m.youtube.com") {
      if (url.pathname === "/watch") return url.searchParams.get("v");
      const parts = url.pathname.split("/").filter(Boolean);
      if (["embed", "shorts", "live"].includes(parts[0]) && parts[1]) {
        return parts[1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

function getDomain(rawUrl) {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "");
  } catch {
    return rawUrl;
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function slugify(text) {
  return String(text || "bookmark")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 48) || "bookmark";
}

function getUniqueCategories() {
  return [...new Set(state.bookmarks.map((item) => item.category).filter(Boolean))];
}

function updateStats() {
  const total = state.bookmarks.length;
  const yt = state.bookmarks.filter((b) => b.type === "youtube").length;
  const categories = getUniqueCategories().length;

  els.statTotal.textContent = String(total);
  els.statYoutube.textContent = String(yt);
  els.statWeb.textContent = String(total - yt);
  els.statCategories.textContent = String(categories);

  els.categorySuggestions.innerHTML = getUniqueCategories()
    .map((cat) => `<option value="${escapeHtml(cat)}"></option>`)
    .join("");
}

function renderTypeTabs() {
  const counts = {
    all: state.bookmarks.length,
    youtube: 0,
    website: 0,
    article: 0,
    tool: 0,
  };

  for (const item of state.bookmarks) {
    if (counts[item.type] !== undefined) counts[item.type] += 1;
  }

  els.typeTabs.innerHTML = Object.entries(TYPE_META)
    .map(([key, info]) => {
      const selected = state.type === key;
      return `
        <button
          class="tab-btn"
          type="button"
          role="tab"
          aria-selected="${selected}"
          data-type="${key}"
        >
          <span>${info.label}</span>
          <span class="tab-count">${counts[key]}</span>
        </button>
      `;
    })
    .join("");
}

function renderCategoryPills() {
  const categories = ["all", ...getUniqueCategories()];
  els.categoryPills.innerHTML = categories
    .map((cat) => {
      const label = cat === "all" ? "All Categories" : cat;
      const activeClass = state.category === cat ? " active" : "";
      return `
        <button
          class="cat-pill${activeClass}"
          type="button"
          data-category="${escapeHtml(cat)}"
        >${escapeHtml(label)}</button>
      `;
    })
    .join("");
}

function getFilteredBookmarks() {
  const q = state.query.trim().toLowerCase();

  const filtered = state.bookmarks.filter((item) => {
    if (state.type !== "all" && item.type !== state.type) return false;
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.tag && !(item.tags || []).includes(state.tag)) return false;

    if (q) {
      const haystack = [
        item.title,
        item.note,
        item.category,
        item.url,
        ...(item.tags || []),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (state.sort === "title") {
      return a.title.localeCompare(b.title);
    }
    if (state.sort === "featured" && Boolean(a.pinned) !== Boolean(b.pinned)) {
      return a.pinned ? -1 : 1;
    }
    const dateDiff = String(b.added || "").localeCompare(String(a.added || ""));
    if (dateDiff !== 0) return dateDiff;
    return a.title.localeCompare(b.title);
  });

  return filtered;
}

function renderActiveFilters(count) {
  const hasFilter =
    state.query.trim() !== "" ||
    state.type !== "all" ||
    state.category !== "all" ||
    Boolean(state.tag);

  els.activeFilters.hidden = !hasFilter;
  if (!hasFilter) return;

  els.resultCount.textContent = `Showing ${count} of ${state.bookmarks.length} links`;

  const chips = [];
  if (state.type !== "all") {
    chips.push({ label: `Type: ${TYPE_META[state.type]?.label || state.type}`, clear: "type" });
  }
  if (state.category !== "all") {
    chips.push({ label: `Category: ${state.category}`, clear: "category" });
  }
  if (state.tag) {
    chips.push({ label: `#${state.tag}`, clear: "tag" });
  }
  if (state.query.trim()) {
    chips.push({ label: `"${state.query.trim()}"`, clear: "query" });
  }

  els.activeChips.innerHTML = chips
    .map(
      (chip) => `
        <button class="filter-chip" type="button" data-clear="${chip.clear}">
          <span>${escapeHtml(chip.label)}</span>
          <span aria-hidden="true">×</span>
        </button>
      `
    )
    .join("");
}

function buildCardHtml(item) {
  const ytId = item.type === "youtube" ? extractYouTubeId(item.url) : null;
  const domain = getDomain(item.url);
  const typeClass = `type-${item.type || "website"}`;
  const typeLabel = TYPE_SINGULAR[item.type] || "Link";
  const actionLabel = item.type === "youtube" ? "Watch" : "Visit";

  const mediaBlock = ytId
    ? `
      <a class="yt-thumb-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${escapeHtml(item.title)} on YouTube">
        <img
          class="yt-thumb"
          src="https://i.ytimg.com/vi/${escapeHtml(ytId)}/hqdefault.jpg"
          alt="${escapeHtml(item.title)}"
          loading="lazy"
          onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'yt-fallback',textContent:'YouTube Video'}))"
        >
        <span class="yt-play-badge" aria-hidden="true">
          <svg><use href="#icon-play"/></svg>
        </span>
      </a>
    `
    : "";

  const pinBlock = item.pinned
    ? `<span class="pin-indicator" title="Pinned favorite" aria-label="Pinned favorite"><svg><use href="#icon-star"/></svg></span>`
    : "";

  const tagsHtml = (item.tags || [])
    .map((tag) => {
      const active = state.tag === tag ? " active" : "";
      return `<button class="tag-btn${active}" type="button" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`;
    })
    .join("");

  return `
    <article class="bookmark-card">
      ${mediaBlock}
      <div class="card-body">
        <div class="card-meta-top">
          <div class="badge-group">
            <span class="type-badge ${typeClass}">${escapeHtml(typeLabel)}</span>
            <span class="cat-badge">${escapeHtml(item.category || "General")}</span>
          </div>
          ${pinBlock}
        </div>

        <h2 class="card-title">
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(item.title)}
          </a>
        </h2>

        ${item.note ? `<p class="card-note">${escapeHtml(item.note)}</p>` : ""}

        ${tagsHtml ? `<div class="card-tags">${tagsHtml}</div>` : ""}

        <div class="card-footer">
          <span class="domain-label" title="${escapeHtml(item.url)}">${escapeHtml(domain)}</span>
          <a class="visit-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            <span>${actionLabel}</span>
            <svg aria-hidden="true"><use href="#icon-external"/></svg>
          </a>
        </div>
      </div>
    </article>
  `;
}

function render() {
  const items = getFilteredBookmarks();
  renderTypeTabs();
  renderCategoryPills();
  renderActiveFilters(items.length);

  if (items.length === 0) {
    els.cardsGrid.innerHTML = "";
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  els.cardsGrid.innerHTML = items.map(buildCardHtml).join("");
}

function resetAllFilters() {
  state.query = "";
  state.type = "all";
  state.category = "all";
  state.tag = null;
  els.searchInput.value = "";
  render();
}

function bindEvents() {
  els.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    render();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });

  els.typeTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-type]");
    if (!btn) return;
    state.type = btn.dataset.type;
    render();
  });

  els.categoryPills.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    render();
  });

  els.cardsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tag]");
    if (!btn) return;
    const tag = btn.dataset.tag;
    state.tag = state.tag === tag ? null : tag;
    render();
  });

  els.activeChips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-clear]");
    if (!btn) return;
    const target = btn.dataset.clear;
    if (target === "type") state.type = "all";
    if (target === "category") state.category = "all";
    if (target === "tag") state.tag = null;
    if (target === "query") {
      state.query = "";
      els.searchInput.value = "";
    }
    render();
  });

  els.resetFilters.addEventListener("click", resetAllFilters);
  els.emptyResetBtn.addEventListener("click", resetAllFilters);

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      els.searchInput.focus();
    } else if (e.key === "Escape" && document.activeElement === els.searchInput && els.searchInput.value) {
      state.query = "";
      els.searchInput.value = "";
      render();
    }
  });

  // Add Entry modal interactions
  els.openAddModal.addEventListener("click", () => {
    els.entryModal.showModal();
    els.entryUrl.focus();
  });

  els.closeAddModal.addEventListener("click", () => {
    els.entryModal.close();
  });

  els.entryModal.addEventListener("click", (e) => {
    if (e.target === els.entryModal) els.entryModal.close();
  });

  els.entryUrl.addEventListener("input", () => {
    if (extractYouTubeId(els.entryUrl.value)) {
      els.entryType.value = "youtube";
    }
  });

  els.entryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(els.entryForm);
    const title = String(formData.get("title") || "").trim();
    const url = String(formData.get("url") || "").trim();
    const type = String(formData.get("type") || "website");
    const category = String(formData.get("category") || "General").trim();
    const note = String(formData.get("note") || "").trim();
    const pinned = Boolean(formData.get("pinned"));
    const tags = String(formData.get("tags") || "")
      .split(",")
      .map((t) => t.trim().toLowerCase().replace(/^#/, ""))
      .filter(Boolean);

    const today = new Date().toISOString().slice(0, 10);
    const entry = {
      id: slugify(title),
      title,
      url,
      type,
      category,
      tags,
      note,
      added: today,
      pinned,
    };

    state.bookmarks.unshift(entry);
    updateStats();
    render();

    els.jsonOutput.textContent = JSON.stringify(entry, null, 2);
    els.jsonOutputWrap.hidden = false;
    els.downloadJsonBtn.hidden = false;
  });

  els.copyJsonBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(els.jsonOutput.textContent);
      els.copyJsonBtn.textContent = "Copied!";
      setTimeout(() => {
        els.copyJsonBtn.textContent = "Copy JSON";
      }, 1600);
    } catch {
      els.copyJsonBtn.textContent = "Select & Copy";
    }
  });

  els.downloadJsonBtn.addEventListener("click", () => {
    const updatedPayload = {
      meta: state.payload?.meta || {
        title: "Curated Links",
        subtitle: els.subtitle.textContent.trim(),
        owner: "LiwenXu-dot",
      },
      bookmarks: state.bookmarks,
    };
    const blob = new Blob([JSON.stringify(updatedPayload, null, 2) + "\n"], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "bookmarks.json";
    link.click();
    URL.revokeObjectURL(url);
  });
}

async function init() {
  bindEvents();
  try {
    const response = await fetch("./data/bookmarks.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    state.payload = payload;
    state.bookmarks = Array.isArray(payload.bookmarks) ? payload.bookmarks : [];
    if (payload.meta?.subtitle) {
      els.subtitle.textContent = payload.meta.subtitle;
    }
    updateStats();
    render();
  } catch (err) {
    els.cardsGrid.innerHTML = "";
    els.emptyState.hidden = false;
    els.emptyState.querySelector(".empty-title").textContent = "Could not load bookmarks.json";
    els.emptyState.querySelector(".empty-copy").textContent =
      "Serve this folder with a local server (e.g. python3 -m http.server) or view via GitHub Pages.";
    console.error("Failed to load bookmarks:", err);
  }
}

init();
