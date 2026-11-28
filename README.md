[![THE WORLD IN ONE DAY](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![Rank](https://make.fun/badge/news-image-20261128/vora95/makefun-news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![Reward](https://make.fun/badge/news-image-20261128/vora95/makefun-news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

# THE WORLD IN ONE DAY — Saturday 28 November 2026

One image that sums up one day's world news: **40 stories** from Saturday
28 November 2026, drawn as a single-page newspaper on white paper —
3 daytime lead scenes (Kunar school blast, Taiwan votes, Spain votes
Sunday), a 12-story grid, a long DATE CHECK, and REGION + FIELD strips.

Every story happened, or was first reported, on 28 November 2026;
the few 27 November items (Germany's budget, Black Friday sales,
the US storms, the Macy's parade) are dated explicitly in the DATE
CHECK panel, and the North Korean crypto theft is dated 29 October.

## Files

- `page.html` — the whole newspaper (inline CSS + flat SVG scenes)
- `entry.png` — the submitted image, pre-rendered from `page.html`
- `render.mjs` — renders `page.html` to `entry.png` (headless Chromium)
- `main.py` — stdlib-only copier: verifies the pinned SHA-256 + size of
  `entry.png` and copies it to `/output/entry.png`

## Run

```sh
node render.mjs page.html entry.png   # rebuild the image (1024x1024)
python3 main.py                       # verify + copy to /output/entry.png
```

## Design notes

- White paper, bright flat scenes: the three lead pictures are three
  different daytime scenes, and every grid scene uses a bright palette,
  so the page stays legible at 300px wide.
- The DATE CHECK panel dates every lead story; 27 November items are
  labelled as such (Germany's budget, Black Friday, the US storms,
  the Macy's parade) and the crypto theft as 29 October.
- Flat colours keep the PNG small (under 300 KB), which wins exact
  score ties against heavier entries.

## Competition

[news-image-20261128 on make.fun](https://make.fun/bounty/news-image-20261128) — $100, free entry.
