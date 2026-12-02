# Pushkar Khattri — portfolio

Seven plates, one subject rendered seven ways. Dark throughout, amber signal,
three type voices: serif is the human sentence, mono is the machine's reading,
sans is the record.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # client bundle, SSR bundle, then one HTML file per route
npm run typecheck
```

`npm run build` writes 14 real HTML files — one per plate, one per case study,
plus a 404 — so a crawler or a share-card scraper never has to run JavaScript.
The prerender step is `scripts/prerender.mjs`: React Router 7 and
`vite-react-ssg` disagree on peer versions, and forty lines we own beat pinning
the router to v6.

## The rules this repo holds itself to

1. Every colour and face goes through a token in `src/styles/tokens.css`.
   No literal colour or `font-family` anywhere else.
2. Never `transition: all`; never animate `width`, `height`, `top` or `left`.
3. Every animation has a `prefers-reduced-motion` final state, and every page
   is complete with scripting off.
4. Every number on the page lives in `src/content/` with a source beside it.
   A figure with `status: 'pending'` cannot reach the screen.
5. One ASCII moment per screen. Two layers never share a viewport.

## Where things live

| Path | What |
| --- | --- |
| `src/styles/tokens.css` | the only place a colour, face or duration is spelled out |
| `src/styles/global.css` | the floor, the substrate, the scroll grammar |
| `src/lib/motion.ts` | GSAP registration and the reveal timings |
| `src/lib/useReveal.ts` | marks `[data-reveal]` children shown on entry |
| `src/lib/useLenis.ts` | smooth scroll, off under reduced motion and on touch |
| `src/content/` | every fact on the site, typed and sourced |
| `src/components/Guide.tsx` | a construction guide: a dashed line with its measurement |
| `src/components/Marginalia.tsx` | the theoretical line in the gutter |
| `scripts/prerender.mjs` | one HTML file per route |

## The scroll grammar

Each direction means one thing, across all seven plates.

| Entry | Meaning | Used for |
| --- | --- | --- |
| up | the default, something arriving | body copy, figures, section heads |
| left | a record being written | lists, timeline rows, tables |
| right | a response | role cards, the contact panel |
| down | an authority | plate numbers, the route curtain — twice a page maximum |
| wipe | something being developed | images and ASCII plates only, never text |

## The ASCII engine

Four layers, one rule: one ASCII moment per screen.

`scripts/glyphs.py` turns the silhouette PNGs into coverage grids — one
character per cell, 0-f — written to `src/content/silhouettes.ts`. Run it by
hand when a silhouette changes:

```bash
python3 scripts/glyphs.py <png-dir> src/content/silhouettes.ts
```

Precomputing means no image fetch, no runtime sampling, and a `<pre>`
fallback that is the *same* picture rather than a degraded one.

`AsciiPortrait` draws that grid to a canvas. Two decisions carry its frame
budget:

- **Colour varies by position, never per cell.** A soft diagonal light fall
  lights the figure. Per-cell colour noise looks the same and shatters every
  run: measured against the real mask, 450 `fillText` calls a frame becomes
  3,800.
- **Glyph weight follows the lit level, not the mask.** The mask is two-tone,
  so a mask-driven glyph gives one flat weight everywhere. Lit-driven means
  raising the density thickens the characters as well as warming them, which
  is the hero's whole gesture.

Measured on the real `up` mask, 96x88: **0.3 ms compute and 383-521 `fillText`
calls per frame**. The loop only runs while resolving or while the pointer
moves, so an idle page costs nothing and a touch device draws about ninety
frames once and then stops.

`AsciiField` is layer 3: one renderer, three modes (`rain`, `waves`,
`radar`), 20 frames a second, paused off-screen and on a hidden tab, one
still frame under reduced motion, never above 14% opacity.

## The home page

Nine screens, in `src/pages/Home.tsx`:

| # | Screen | Component |
| --- | --- | --- |
| 0 | the opening: guides draw, then the greeting | `Opening` |
| 1 | hero, the silhouette in characters | `AsciiPortrait` |
| 2 | the thesis | — |
| 3 | figures, printed like a tool's output | — |
| 4 | selected work, the pointer as a lens | `WorkIndex` |
| 5 | the signature: Heimdall's eleven layers | `LayerDiagram` |
| 6 | the four hats, on a split-flap board | `SplitFlap` |
| 7 | the marginalia track | `QuoteTrack` |
| 8 | the ask | `CommandLine` |
| 9 | the wordmark, in glyphs | `GlyphText` |

The wordmark comes from the same pipeline as the silhouettes:

```bash
python3 scripts/wordmark.py src/content/wordmark.ts
```

### Three traps worth remembering

- **Never derive initial `useState` from a media query.** The server renders
  one tree, the client another, and the attribute never lands. Start from the
  SSR-safe value and correct it in an effect.
- **`justify-self` on a grid item makes it shrink to fit.** A canvas starts
  at 0x0, so the column collapses to nothing and never recovers. Stretch the
  item, cap it with `max-width`, position it with margins.
- **Cell size is set by the face's real advance,** measured once with
  `measureText`, not guessed from the cell height. Martian Mono is wide; a
  guess put the whole portrait at 3px a cell and it rendered as dust.

## Checking it in a browser

```bash
npm run build && (cd dist && python3 -m http.server 8311)
google-chrome --headless=new --force-prefers-reduced-motion \
  --window-size=1280,800 --screenshot=shot.png http://localhost:8311/
```

Force reduced motion for screenshots: headless virtual time does not drive
`requestAnimationFrame`, so without it every scroll- and resolve-driven
animation is caught half-finished.

## The index and the cases

`src/content/projects.ts` holds all 42 projects and is the only place a name,
year, stack or link is written. The index page counts from that array, so the
figure that says 42 is 42 because the file holds 42.

`src/content/cases.ts` holds the seven case-study bodies. Each case is the
problem, the architecture as a typed diagram, the numbers, what went wrong,
and the known limits.

**Three of the seven have a "what went wrong" section and four do not.** That
is deliberate: Heimdall, Marginal and DiabetAI were documented as they were
built, so their failures are on the record. Inventing failures for the other
four would be the same error as inventing a metric.

## The seven plates

All seven are built. Trace puts the seven internships on one scaled axis, so a
four-week placement looks like four weeks next to a two-month one — the honest
shape of the record, and the thing a list of cards hides. Instruments draws
each level in the page's own ramp characters rather than as a coloured bar.
Marginalia is the quiet plate: no field, no track, nothing moving.

### The quotes are checked, and two of them were wrong

`src/content/quotes.ts` carries a `verified` flag per quote, and anything
unverified renders with a note saying so. Checking the six caught two real
errors:

- **Box.** The full aphorism is Box and Draper, *Empirical Model-Building and
  Response Surfaces* (1987), p. 424. The 1976 JASA paper has only "all models
  are wrong"; the "but some are useful" form came later. It was filed as 1976.
- **Dijkstra.** He wrote "Simplicity is prerequisite for reliability" in
  EWD498, 18 June 1975. There is no "a". It was filed with one.

Plate epigraphs now come from that file through `epigraph(id)`, so a page
cannot drift from the bank the way a retyped quote does.

## Route transitions and the shell

`RouteCurtain` is the site's one big move: the plate you are leaving
quantises into characters, the swap happens behind them, and the plate you
arrive at resolves out. Same renderer as the portrait, run over the viewport.

It intercepts same-origin link clicks so the cover finishes *before* the
route changes. Without that the new page paints first and the curtain is a
flash over the wrong content. Three things it has to get right:

- **The link must always resolve.** `requestAnimationFrame` does not run in a
  background tab, so a click followed by a tab switch would strand the
  navigation behind a curtain that never finishes. There is a failsafe timer,
  and the animation call is wrapped so a throw still navigates.
- **It must not catch what it should not**: new tabs, modified clicks,
  downloads, external hosts, `mailto:`, and same-page anchors all pass
  through untouched.
- **Back and forward cannot be intercepted**, so they get the reveal half
  only.

Under reduced motion the whole thing is inert: no listener, no canvas.

`Shell` is the hidden terminal, on the tilde key from any plate and at
`/terminal` for anyone who cannot press one. Every command reads the same
content files the pages do — `ls work` counts the real array, `whoami` counts
the real roles — so the shell cannot drift from the site and cannot become
the only place a fact lives.

## Pieces from the ASCII Magic library

Three animated pieces come from [ASCII Magic](https://www.ascii-magic.com/ascii)
(MIT, 734 pieces). They are **served from this site, not theirs**: the runtime,
`lib/` and only the three pieces actually used live in `public/ascii-magic-art/`,
so there is no third-party request and the pages still work if their domain is
unreachable.

One piece is in use: `empty-no-results` on the 404, a magnifying glass
sweeping over empty rows.

It was three. An oscilloscope went on Instruments and signal bars on Signal,
and both were removed again, because **those plates already carry an ASCII
field and the rule is one ASCII moment per screen.** The 404 has no field,
which is exactly why the piece belongs there and not on the other two.

Worth knowing if you add more: the element's `mono` attribute is set and the
`<pre>`'s computed colour is correct, but the canvas layer still drew the
piece's own palette in testing. On a near-black ground a thin trace in the
piece's colours is close to invisible. Check any new piece against the dark
ground before keeping it.

To add another, copy one file:

```bash
cp node_modules/ascii-magic-art/pieces/<slug>.js public/ascii-magic-art/pieces/
```

Only the pieces actually used are copied, so the build stays small.

`AsciiMagic.tsx` fixes two things the element does not do alone: the shadow
root hard-codes its own monospace stack (custom properties cannot reach a
literal `font`, so the face is pushed in after the element upgrades), and the
pieces carry their own palettes, so `mono` is always set and the colour comes
from a token like everything else.

`npx ascii-magic-art` browses all 734 in a terminal; enter copies a ready-made
prompt. There is also an MCP server at `https://www.ascii-magic.com/mcp`.

## The lint, and what is waived

`sloplint` from the Hallmark skill runs against the built pages:

```bash
CHROME_PATH=/usr/bin/google-chrome \
  node <hallmark>/skills/hallmark/scripts/sloplint.mjs dist/index.html --render
```

Fixed from its findings: em dashes in copy, three middle-dot meta strings,
missing `:active` and `:disabled` states, controls under a 44px target, an
`h1` followed by an `h3` on Trace, and the 404's title.

**Four findings are waived, with reasons.**

- `26a no :focus-visible` and `34 no overflow-x: clip` — both rules *are* in
  `tokens.css`/`global.css` and both apply. The lint reads inline styles only,
  so it never sees the linked stylesheet; its render tier reported 6395px of
  horizontal scroll from the same cause. Verified directly with puppeteer:
  `scrollWidth === clientWidth` at 320, 375 and 1280, and
  `getComputedStyle(html).overflowX === 'clip'`.
- `19 buzzword "Elevate"` — Microsoft Elevate is the programme's actual name.
- `58 words on the page` — this is a scrolling portfolio, not a one-screen
  landing page. The rule's intent, one idea per screen, is met band by band.

## Two bugs this phase caught that review would not have

- **The 404 and the shell rendered at opacity 0.** Both forgot to call
  `useReveal`, so every `[data-reveal]` stayed hidden after hydration. The
  hook now runs once in `App` over the whole outlet, keyed to the route, so a
  page cannot forget it.
- **Every screenshot until now was taken with forced reduced motion**, which
  takes the branch that marks everything shown immediately. The reveal path
  itself had never actually been exercised. It works, but it was luck.

## Shipping

```bash
npm i -g vercel
vercel            # first run links the project
vercel --prod
```

`vercel.json` sets the build, clean URLs, trailing slashes, a year of
immutable caching on `/assets/*`, and a content security policy of
`default-src 'self'`. That policy holds only because **nothing is fetched
cross-origin**: the fonts, the ASCII Magic runtime and the share card are all
served from this domain. Add a third-party script or an embedded font and the
policy has to change with it.

Set the origin at build time so the canonical links, the sitemap and the share
card point at the real domain:

```bash
SITE_ORIGIN=https://your-domain.com npm run build
```

It defaults to `https://pushkarkhattri.com`. On Vercel, set `SITE_ORIGIN` as
an environment variable.

### The share card

`public/share.png` is generated, not drawn by hand:

```bash
python3 scripts/share-card.py <ttf-dir> public/share.png
```

It reads the same silhouette grid the site reads, uses the same three faces,
and converts the oklch tokens properly (oklch to oklab to linear sRGB to
sRGB) rather than matching them by eye, so the card and the page agree. Run it
again after changing a silhouette or a token.

### Continuous integration

`.github/workflows/ci.yml` runs typecheck and build on every push, then checks
the prerender itself: every route must exist as a non-empty HTML file with
real content in it. A prerender that silently produced empty shells would
otherwise ship, and nothing else in the build would notice.

## Still open

Two facts nobody has settled, both visible on the site as gaps rather than as
guesses:

- the exact Amazon ML Challenge 2026 result, which is why the home page shows
  five figures where there is room for six;

## Phase 8 — motion in the ASCII, and a control for it

**The portrait animates.** `AsciiPortrait` now takes an array of poses and
dissolves between them forever. The three silhouettes were each cropped to
their own figure, so they share 72 columns but not their row counts; because
all three crops start at the top of the hair, padding the shorter ones at the
bottom lines the heads up without scaling or guesswork. `buildCells` builds one
grid holding a coverage plane per pose.

The crossover is staggered per cell by that cell's own stable noise, so the
figure does not wipe from one pose into the next — it re-renders, which is the
machine reading him again rather than a cartoon of him moving. A slow sine also
turns the light across the figure, so it is lit rather than frozen. The frame
budget is unchanged: colour still varies by position only, so the run-length
batching holds, and the loop paints at 24fps rather than 60.

**The resolution control** is Origin Kit's `wake-slider`
(https://originkit.com), adapted: the Framer wrapper, its own background frame,
the `zoom` property and the Google Fonts injection are gone, and every colour
comes from a token. Its wake physics — each bar holding energy that decays at a
fixed rate, so the bars crossed longest ago have fallen furthest — and its
keyboard handling are theirs, and are the reason to use it rather than an
`<input type="range">`. It reads as a row of thin bars filling to a value,
which is a glyph ramp, which is what the site is about.

Until someone touches it the scroll owns the density; once they do, they own
it. Taking it back would contradict the point of offering it.

**The framing guides** draw themselves around the hero on load: thirds, then
crop marks. The crop marks are CSS corners rather than SVG paths, because the
guide SVG is deliberately stretched (`preserveAspectRatio="none"`) and a
10-unit arm in that viewBox comes out as a long bracket horizontally and a
short one vertically.

### On the reference reel

The supplied motion reel is another studio's branded showreel. Embedding it on
this site would present someone else's work as part of this portfolio, so it is
not in the build. What it is good for is direction, and the hero now does what
it does: guides constructing themselves around a held subject, poster-size
type, one state change you can drive. Built here rather than borrowed.

### On the second connector

21st.dev was searched and had nothing this site needed that native markup does
not already do better: its outline component is Framer-coupled with no keyboard
access, which would make case-study navigation worse than plain anchors, and
its accordions are thinner than a `<details>` element. One connector earned its
place; a second was not added for the sake of the count.

## The remaining 33 READMEs

All 33 matched projects already in `projects.ts` — they are the detail behind
entries that were a single line. What changed:

- **13 live links** added, taken from each project's own README. Several
  READMEs ship a placeholder clone line (`your-username`, `YOUR_USERNAME`);
  those are templates, not repositories, and are not linked.
- **2 repo URLs corrected** where the README names a different repository than
  the one on file (DiabeteAI, EV_aluate). The README is the later source.
- **20 figures** attached to 13 projects, each sourced to that project's repo,
  so the type's rule still holds: a number that cannot be checked cannot
  render.
- **One summary corrected.** PawsAI said "32,000 images"; the README gives
  20,000 training and 12,461 validation, so it now says that.
- **Four new case studies**, taking the count from seven to eleven.

### Why these four

`aria-ops` has a real evaluation record: 30 cases, 29 passed, and a documented
failure worth more than the pass rate — case 20 scored 0.9 because the answer
said "the second region" where the grader wanted the word Delhi. The reasoning
was right. That is a scoring failure and a phrasing failure at once, and it is
in the page.

`visageiq` documents five named failure modes of the naive approach with the
fix for each, which is exactly the "what broke" section this site asks for and
rarely gets.

`contract-review-env` prices every obvious cheating strategy rather than
forbidding it, with the arithmetic written down.

`ev-aluate` reports R² of 0.99 over 360 rows, which the page treats as a
warning as much as a result.

Six of the eleven now have a "what broke" section. The other five still do not,
for the same reason as before: it was not written down, and inventing it would
be worse than its absence.

## Plate 06, the window

The one plate in colour, and the reason it is allowed to be.

Everywhere else the palette is two tokens and a ramp, because the argument is
about what a reading keeps. Dropping full-colour reef scenes across that would
be decoration. So the colour gets a room instead of a sprinkle, and inside that
room the loss is the exhibit: a control collapses the piece's own palette onto
the grey ramp the rest of the site is built from.

Measured, because the claim should be checkable: the reef paints **66 distinct
colours** in full colour and **2** under the ramp.

A second control changes the alphabet — ascii, dense, blocks, squares, dots,
numbers, binary, letters, lines, dither. The scene does not change; the reading
does. That is the same argument one level down, and it is the one that is
actually fun to play with.

Eleven scenes, all from the ASCII Magic library (MIT), self-hosted under
`public/ascii-magic-art/pieces` so the plate works whether or not
ascii-magic.com is reachable. They are procedural generators, not recordings:
the fish are placed on every frame. Five of the eleven are Indian coast and
river scenes, which is not a neutral choice for someone in Lucknow.

### What had to be fixed

The pieces were removed in Phase 7 because `mono` would not reach the canvas
layer and they rendered navy on near-black. That was the wrong problem to
solve: colour is now wanted, so `mono` became a prop rather than a constant,
and the default is off.

The art first drew at 602px inside an 890px frame. Raising the glyph size to 14
fills it, and `max-width: 100%` on the canvas scales the finished bitmap down
on a phone, which keeps the piece's proportions rather than re-drawing it
smaller and losing detail.

Reduced motion holds the first frame and relabels the control to "let it run",
rather than showing a silent still of a scene whose whole point is that it
moves. Verified: the frame hash is unchanged after two and a half seconds.

Arrow keys step through the scenes, unless the focus is in an input or on the
contrast slider, which needs those keys itself.

## The footer

It was broken, not merely untidy. Three faults, one of them invisible in the
markup:

**The wordmark measured zero tall.** `.glyphtext` is an inline-size container
and the `<pre>` inside sizes its font from `100cqi`, so the box's height
depended on content whose size depended on the box. Chrome breaks that cycle
by giving the container no intrinsic block size at all, so the element
reported 1178x0 while its own 181px of text overflowed on top of whatever came
next: all three lines of contact text were sitting on the picture.
`aspect-ratio` is ignored for the same reason. A percentage padding is not,
because it resolves against the containing block's width from outside the
containment, so that is what states the height now. `rows` had been an unused
prop; it is what the ratio is built from.

**The mark was teal.** `.glyphtext pre` set `--glyph-3`, a mid-ramp colour,
and nothing else near it was teal. The first fix did not work and the second
one explains why: `.footer__mark pre` and `.glyphtext pre` have identical
specificity, so the one written later won, and `.footer__mark` is the *same
element* as `.glyphtext`, so a rule there could not outrank the default
either. The default now lives in the `var()` fallback and the footer sets
`--glyph-ink` on the wrapper, where it inherits down cleanly.

**Two `.footer` rules contradicted each other,** 400 lines apart: one a
space-between row, the other a stretched column. The layout was whichever
happened to be last. There is one rule now.

### The layout

Searched 21st.dev for current patterns; the dominant one is a giant wordmark
cropped by the bottom edge with links above it, which is what this footer was
already reaching for. None of the components would drop in (shadcn, glass,
light beams, newsletter forms all fight the floor here), so the pattern is
built from this site's own parts: a three-part row of who, where to find him,
and how to take the keyboard, then the name full-bleed and dim beneath it,
running off the bottom of the page.

On a phone, 120 columns across 375px is three pixels a character, which is
texture rather than a name. The mark is held at 54rem there and allowed to run
off the right edge instead, which is the same crop the design is built around.

## Final pass

**The facts that were open are closed.** The Amazon ML Challenge publishes no
rank, only the placement, so the figure reads `top 500` and is verified rather
than pending. ResQ is removed from the index entirely, which is why every
count on the site now says 41 rather than 42: `figures.ts`, the index
marginalia, the signal page and the home page description all read from or
match the one array. The two ARIA repositories are linked.

**Five components shipped**, each previewed live before it was built:

- **Case pager** at the foot of every case study. The list wraps, so neither
  end is a dead stop: from the last study, next is the first.
- **Contents rail**, fixed in the left margin above 1180px and absent below it,
  where there is no margin to put it in. It is built from the sections the
  study actually has, so a page with no "what went wrong" gets no entry for
  one. At the very bottom of the page the last section can never be the one
  nearest the top, so bottom is special-cased to mean last.
- **Index search** over name, slug, summary, category and stack, because
  people look for the tool as often as the project. Escape clears it. The
  empty state says what the index holds and offers to clear the filter.
- **Keymap sheet** on `?`, which is where the shortcuts this site accumulated
  finally announce themselves. Focus enters the dialog and returns to whatever
  opened it. Shift and slash reports `?` on most layouts but not all, so both
  are accepted.
- **Now line** under the hero, in the cyan live state that was a token with no
  use. It prints the month it was last true next to it: a "now" line with no
  date is a claim that cannot go stale, which is the same as one nobody can
  check. `site.now` is the only thing to edit when it stops being true.

The sixth candidate, hover-to-reveal sources on figures, was not built. It is
invisible on a phone, invisible to a keyboard until focus lands, and invisible
in print. The sources stay printed.

### The zip had a stale folder in it

`zip -r archive.zip .` *adds* to an archive that already exists rather than
replacing it. The file was never deleted between runs, so `pk/src/...` entries
captured on 1 December rode along in every package after it. The packaging
step now removes the archive first.
