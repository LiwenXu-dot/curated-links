# Curated Links

> A personal English collection of favorite websites, YouTube videos, animated shorts, and tools.

**Live Bookmark Viewer:** [https://liwenxu-dot.github.io/curated-links/](https://liwenxu-dot.github.io/curated-links/)  
**Total Bookmarks:** `20` (20 YouTube videos, 0 web pages & tools across 2 categories)

## Categories

- [Steve Cutts](#steve-cutts) (17)
- [Indie Animated Shorts](#indie-animated-shorts) (3)

## Steve Cutts

- **[Happiness](https://www.youtube.com/watch?v=e9dZQelULDk)** `YouTube` ★
  Steve Cutts' satirical animated short following a rat's relentless chase for happiness through consumerism, screens, and quick fixes. (4:17)
  Tags: `#steve-cutts` `#animation` `#satire` `#short-film`
- **[MAN](https://www.youtube.com/watch?v=WfGMYdalClU)** `YouTube` ★
  Steve Cutts' iconic satirical animation examining humanity's relationship with the natural world. (3:37)
  Tags: `#steve-cutts` `#animation` `#satire` `#environment`
- **[The Invisible Prison](https://www.youtube.com/watch?v=8v0lqe8j58Y)** `YouTube` ★
  Animated short film by Steve Cutts. (8:20)
  Tags: `#steve-cutts` `#animation` `#short-film`
- **[A Brief Disagreement](https://www.youtube.com/watch?v=9x7FGbW3IVc)** `YouTube`
  Animated short by Steve Cutts tracing escalating human conflict across history. (3:06)
  Tags: `#steve-cutts` `#animation` `#satire` `#short-film`
- **[A perfect day at the office](https://www.youtube.com/shorts/P66dXblfrsU)** `YouTube`
  Animated YouTube Short by Steve Cutts on office life and automation.
  Tags: `#steve-cutts` `#animation` `#shorts` `#automation`
- **[Anytime is ice cream time](https://www.youtube.com/watch?v=VXeQDCNEyCM)** `YouTube`
  Offbeat animated short by Steve Cutts. (4:07)
  Tags: `#steve-cutts` `#animation` `#short-film`
- **[Argument #409 Trailer](https://www.youtube.com/watch?v=Z7OWIQUwp5M)** `YouTube`
  Short animated trailer by Steve Cutts. (0:56)
  Tags: `#steve-cutts` `#animation` `#trailer`
- **[Duck Hunt (E4 Esting)](https://www.youtube.com/watch?v=gcwicT0Uk7I)** `YouTube`
  Brief E4 Esting animated bumper by Steve Cutts. (0:10)
  Tags: `#steve-cutts` `#animation` `#short-clip`
- **[Fear Of The Deer](https://www.youtube.com/watch?v=J6FPBV_ql6I)** `YouTube`
  Darkly humorous animated short by Steve Cutts. (1:47)
  Tags: `#steve-cutts` `#animation` `#short-film`
- **[In The Fall](https://www.youtube.com/watch?v=A-rEb0KuopI)** `YouTube`
  Early animated short by Steve Cutts exploring a life flashing by during a fall. (1:44)
  Tags: `#steve-cutts` `#animation` `#short-film`
- **[Infinity Loop](https://www.youtube.com/shorts/Oa8O8rSG2lQ)** `YouTube`
  Looping animated YouTube Short by Steve Cutts reflecting on generations and aging.
  Tags: `#steve-cutts` `#animation` `#shorts` `#loop`
- **[Loop#3](https://www.youtube.com/shorts/kH2zxURfotA)** `YouTube`
  Looping animated YouTube Short by Steve Cutts.
  Tags: `#steve-cutts` `#animation` `#shorts` `#loop`
- **[MAN 2020](https://www.youtube.com/watch?v=DaFRheiGED0)** `YouTube`
  Follow-up animated short to MAN reflecting on humanity and nature during 2020. (1:06)
  Tags: `#steve-cutts` `#animation` `#satire` `#environment`
- **[The Turning Point](https://www.youtube.com/watch?v=p7LDk4D3Q3U)** `YouTube`
  Animated short by Steve Cutts flipping the roles of humans and wildlife to confront environmental destruction. (3:28)
  Tags: `#steve-cutts` `#animation` `#satire` `#environment`
- **[The Walk Home](https://www.youtube.com/watch?v=td2wFcD424Y)** `YouTube`
  Surreal, darkly comic animated short by Steve Cutts. (5:08)
  Tags: `#steve-cutts` `#animation` `#short-film`
- **[What a hunt!](https://www.youtube.com/watch?v=S-lfXCrJqB4)** `YouTube`
  Animated short by Steve Cutts with a sharp twist on trophy hunting. (1:35)
  Tags: `#steve-cutts` `#animation` `#satire`
- **[Where Are They Now?](https://www.youtube.com/watch?v=BsjwrA_Oo18)** `YouTube`
  Satirical animated short by Steve Cutts imagining the lives of forgotten cartoon characters. (5:49)
  Tags: `#steve-cutts` `#animation` `#satire` `#short-film`

## Indie Animated Shorts

- **[Cosmohedron | Animated Short](https://www.youtube.com/watch?v=3pxrECZYEAA)** `YouTube` ★
  Animated short film by Duncan Hatch.
  Tags: `#duncan-hatch` `#animation` `#short-film`
- **[TRANSMUTATION](https://www.youtube.com/watch?v=mUWvzXt5Qi4)** `YouTube` ★
  Animated short film by Duncan Hatch.
  Tags: `#duncan-hatch` `#animation` `#short-film`
- **[Vegeversary](https://www.youtube.com/watch?v=v6hDSrv6_GE)** `YouTube` ★
  Animated short film by Sarah Mae Schmidt.
  Tags: `#sarah-mae-schmidt` `#animation` `#short-film`

---

## How to Add New Bookmarks

All links are stored in [`data/bookmarks.json`](data/bookmarks.json), which powers both the interactive GitHub Pages site and this `README.md`.

1. Add a new entry to the `bookmarks` array in `data/bookmarks.json`.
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
