#!/usr/bin/env python3
"""Generate README.md from data/bookmarks.json so Markdown and GitHub Pages stay in sync."""

from __future__ import annotations

import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "bookmarks.json"
README_PATH = ROOT / "README.md"

TYPE_LABELS = {
    "youtube": "YouTube",
    "website": "Website",
    "article": "Article",
    "tool": "Tool",
}


def slugify(text: str) -> str:
    slug = text.lower().strip()
    slug = re.sub(r"[^\w\s-]", "", slug)
    return slug.replace(" ", "-")


def build_readme(payload: dict) -> str:
    meta = payload.get("meta", {})
    bookmarks = payload.get("bookmarks", [])

    owner = meta.get("owner", "LiwenXu-dot")
    title = meta.get("title", "Curated Links")
    subtitle = meta.get("subtitle", "A personal collection of favorite links.")
    repo_name = Path(meta.get("repository", "curated-links")).name
    pages_url = f"https://{owner.lower()}.github.io/{repo_name}/"

    grouped: dict[str, list[dict]] = defaultdict(list)
    for item in bookmarks:
        grouped[item.get("category", "Uncategorized")].append(item)

    # Sort items inside each category: pinned first, then newest added date, then title
    for cat in grouped:
        grouped[cat].sort(
            key=lambda x: (
                not bool(x.get("pinned", False)),
                -(int(x.get("added", "0000-00-00").replace("-", "") or 0)),
                x.get("title", "").lower(),
            )
        )

    categories = list(grouped.keys())
    yt_count = sum(1 for b in bookmarks if b.get("type") == "youtube")

    lines: list[str] = [
        f"# {title}",
        "",
        f"> {subtitle}",
        "",
        f"**Live Bookmark Viewer:** [{pages_url}]({pages_url})  ",
        f"**Total Bookmarks:** `{len(bookmarks)}` ({yt_count} YouTube videos, {len(bookmarks) - yt_count} web pages & tools across {len(categories)} categories)",
        "",
        "## Categories",
        "",
    ]

    for cat in categories:
        lines.append(f"- [{cat}](#{slugify(cat)}) ({len(grouped[cat])})")

    lines.append("")

    for cat in categories:
        lines.append(f"## {cat}")
        lines.append("")
        for item in grouped[cat]:
            badge = TYPE_LABELS.get(item.get("type", "website"), "Link")
            pin = " ★" if item.get("pinned") else ""
            item_title = item["title"]
            item_url = item["url"]
            note = item.get("note", "").strip()
            tags = item.get("tags", [])
            tag_str = " ".join(f"`#{t}`" for t in tags)

            lines.append(f"- **[{item_title}]({item_url})** `{badge}`{pin}")
            if note:
                lines.append(f"  {note}")
            if tag_str:
                lines.append(f"  Tags: {tag_str}")
        lines.append("")

    lines.extend(
        [
            "---",
            "",
            "## How to Add New Bookmarks",
            "",
            "All links are stored in [`data/bookmarks.json`](data/bookmarks.json), which powers both the interactive GitHub Pages site and this `README.md`.",
            "",
            "1. Add a new entry to the `bookmarks` array in `data/bookmarks.json` (or use the **+ Add Entry** helper button on the web page to generate the JSON snippet).",
            "2. Run the sync script to update `README.md` automatically:",
            "",
            "   ```bash",
            "   python3 scripts/sync_readme.py",
            "   ```",
            "",
            "3. Commit and push to `main` — GitHub Pages will update automatically.",
            "",
            "### Entry Schema",
            "",
            "```json",
            "{",
            '  "id": "unique-slug",',
            '  "title": "Title of the webpage or YouTube video",',
            '  "url": "https://example.com",',
            '  "type": "youtube | website | article | tool",',
            '  "category": "Category Name",',
            '  "tags": ["tag-one", "tag-two"],',
            '  "note": "Short note on why this link is worth revisiting.",',
            '  "added": "2026-12-19",',
            '  "pinned": false',
            "}",
            "```",
            "",
        ]
    )

    return "\n".join(lines)


def main() -> None:
    payload = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    README_PATH.write_text(build_readme(payload), encoding="utf-8")
    print(f"Synced {len(payload.get('bookmarks', []))} bookmarks into {README_PATH.name}")


if __name__ == "__main__":
    main()
