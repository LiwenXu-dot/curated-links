# Curated Links

> A personal English collection of favorite websites, YouTube videos, articles, and tools.

**Live Bookmark Viewer:** [https://liwenxu-dot.github.io/curated-links/](https://liwenxu-dot.github.io/curated-links/)  
**Total Bookmarks:** `12` (3 YouTube videos, 9 web pages & tools across 5 categories)

## Categories

- [AI & Machine Learning](#ai--machine-learning) (3)
- [Engineering & CS](#engineering--cs) (3)
- [Design & Craft](#design--craft) (2)
- [Reading & Essays](#reading--essays) (2)
- [Tools & Productivity](#tools--productivity) (2)

## AI & Machine Learning

- **[But what is a neural network? | Deep learning chapter 1](https://www.youtube.com/watch?v=aircAruvnKk)** `YouTube` ★
  3Blue1Brown's classic visual intuition for how multilayer neural networks represent and learn patterns.
  Tags: `#youtube` `#deep-learning` `#visual-math`
- **[Let's build GPT: from scratch, in code, spelled out.](https://www.youtube.com/watch?v=kCc8FmEb1nY)** `YouTube` ★
  Andrej Karpathy walks through building a Generative Pretrained Transformer step by step in PyTorch.
  Tags: `#youtube` `#llm` `#transformer` `#pytorch`
- **[Distill — Interactive Machine Learning Research](https://distill.pub/)** `Article`
  Interactive, deeply visual articles that make complex machine learning concepts clear and explorable.
  Tags: `#research` `#visualization` `#ml`

## Engineering & CS

- **[The Missing Semester of Your CS Education](https://missing.csail.mit.edu/)** `Website` ★
  MIT course covering practical developer tools: shell scripting, Git internals, debugging, and profiling.
  Tags: `#shell` `#git` `#vim` `#productivity`
- **[Essence of linear algebra preview](https://www.youtube.com/watch?v=kjBOesZCoqc)** `YouTube`
  Geometric intuition behind vectors, matrices, transformations, and eigenvalues.
  Tags: `#youtube` `#linear-algebra` `#math`
- **[MDN Web Docs](https://developer.mozilla.org/)** `Website`
  Authoritative documentation and guides for modern web standards, CSS layout, and browser APIs.
  Tags: `#html` `#css` `#javascript` `#reference`

## Design & Craft

- **[Laws of UX](https://lawsofux.com/)** `Website` ★
  A concise, well-crafted reference of best practices and cognitive principles for building user interfaces.
  Tags: `#ux` `#psychology` `#interface-design`
- **[Excalidraw](https://excalidraw.com/)** `Tool`
  Virtual collaborative whiteboard for sketching architecture diagrams and notes with a hand-drawn look.
  Tags: `#whiteboard` `#diagrams` `#hand-drawn`

## Reading & Essays

- **[Paul Graham — Essays](https://paulgraham.com/articles.html)** `Article`
  Timeless essays on programming, independent thinking, writing clearly, and building great work.
  Tags: `#essays` `#startups` `#writing` `#thinking`
- **[Worrydream — Bret Victor](https://worrydream.com/)** `Article`
  Explorations in explorable explanations, dynamic media, and humane tools for thinking.
  Tags: `#interactive-media` `#tools-for-thought` `#design`

## Tools & Productivity

- **[DevDocs](https://devdocs.io/)** `Tool`
  Fast, unified, keyboard-friendly API documentation browser for dozens of languages and frameworks.
  Tags: `#docs` `#search` `#offline`
- **[GitHub Docs](https://docs.github.com/)** `Website`
  Official reference for Git workflows, GitHub Pages publishing, Actions, and SSH authentication.
  Tags: `#git` `#github-pages` `#workflows`

---

## How to Add New Bookmarks

All links are stored in [`data/bookmarks.json`](data/bookmarks.json), which powers both the interactive GitHub Pages site and this `README.md`.

1. Add a new entry to the `bookmarks` array in `data/bookmarks.json` (or use the **+ Add Entry** helper button on the web page to generate the JSON snippet).
2. Run the sync script to update `README.md` automatically:

   ```bash
   python3 scripts/sync_readme.py
   ```

3. Commit and push to `main` — GitHub Pages will update automatically.

### Entry Schema

```json
{
  "id": "unique-slug",
  "title": "Title of the webpage or YouTube video",
  "url": "https://example.com",
  "type": "youtube | website | article | tool",
  "category": "Category Name",
  "tags": ["tag-one", "tag-two"],
  "note": "Short note on why this link is worth revisiting.",
  "added": "2026-12-19",
  "pinned": false
}
```
