export interface WebsitePromptEntry {
  slug: string;
  title: string;
  author: string;
  category: "Creative" | "Business" | "Systems" | "Landing Pages";
  summary: string;
  highlights: string[];
  demoUrl: string;
  prompt: string;
}

export const MAGALAS_SCROLL_STORY_PROMPT = `# MAGALAS — "Build. Innovate. Grow." scroll story: full recreation prompt

Build a single-file, four-part scroll-story landing page for MAGALAS, a digital solutions agency in Tanzania (tagline "Technology Designed Around Your Business.", signature "Build. Innovate. Grow."). One \`index.html\` with inline CSS and vanilla JavaScript (no libraries, no build step, no external images). The page is a long scroll: (1) a light hero whose headline assembles itself out of tiny pixel icons, (2) a pinned stage where a fan of UI "screen cards" scatters, piles up and re-fans into a rotating wheel under a "From brief to launch" headline, (3) a Forest Ink panel that grows from the centre, with a 3D tile grid and a floating phone that finally zooms into its own lime button, (4) a dark manifesto section that scrolls one huge line of text sideways while flat brand objects and labels pop in. After the story, normal sections follow (section 9). Reproduce every string, colour, size, timing, easing and scroll range exactly.

BRAND RULES THAT OVERRIDE EVERYTHING
Only the four brand colours plus the approved tints. NO gradients, NO drop shadows, NO other hues, NO 3D on the logo itself. Depth comes from hairlines (1px ink at 14%), flat tonal fills and motion. Square corners on cards and images (radius 0; pills and buttons use 12n). Lime is fills/highlights only, never text on light backgrounds, and appears once per viewport (the final zoom flood is the single exception). Never slate text on ink or lime. Never invent clients, testimonials, statistics or prices. Use British spelling.

---

## 1. Assets

No images, no video. Everything is built in HTML/CSS/inline SVG/canvas.

Fonts (Google Fonts, display swap, preconnect):
https://fonts.googleapis.com/css2?family=Manrope:wght@300;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap
Manrope = display/nav/buttons/numbers. Inter = body/captions. Fallback \`'Segoe UI', Arial, sans-serif\`. Body weight 400 Inter.

Logo (inline SVG, viewBox 0 0 100 100, currentColor = ink; this approximates the master. Swap in the supplied master SVG if available, never redraw or add effects):
- Left piece (ink): \`M0 0H24L46 36V100L24 63V100H0Z\`
- Rising arm (lime #B9E769): \`M49 42L73 0V58L49 100Z\`
- Right stem (ink): \`M76 0H100V100H76Z\`
Reversed version (on ink): ink pieces become ivory, arm stays lime.
Wordmark: Manrope 800, uppercase, letter-spacing +0.07em, cap height 0.40 of symbol height, gap 0.36 of symbol height.

---

## 2. Colour tokens

| Token | Hex | Use |
|---|---|---|
| ink | \`#172923\` | headlines, dark buttons, dark surfaces, manifesto background, blackout |
| ivory | \`#F5F4EF\` | page canvas |
| lime | \`#B9E769\` | accent fills only |
| slate | \`#69766F\` | grey accent words on ivory (large text only), icon outlines |
| ink-88 | \`#32413B\` | dark button hover, dark surfaces, tile variations |
| tints | \`#E8E8E3\` \`#DADCD7\` \`#CBCEC9\` \`#DDEFB9\` | card fills, tile variations |
| ivory-65 | \`#A7ADA8\` | grey words and nav links on ink |
| line | \`rgba(23,41,35,.14)\` | hairlines |
| clay | \`#B5523B\` | errors only |

---

## 3. Scaling system (computed in JS on load and resize, written as CSS custom properties on :root)

- \`W = innerWidth\`, \`H = innerHeight\`. Mobile layout when \`W < 820 && W < H*1.1\`. Landscape phones use desktop layout.
- \`--u = min(W/1440, H/800)\` px.
- \`--n\` nav unit: mobile \`min(1, W/560)\`, desktop \`clamp(W/1440, 0.62, 1.25)\`.
- \`--hfs\` hero headline: mobile \`min(W*.105, H*.075)\`, desktop \`min(W*.064, H*.12)\`.
- \`--ic\` pixel icon size = \`hfs*.62\`.
- \`--pfs\` process headline: mobile \`min(W*.085, 40)\`, desktop \`min(W*.0335, H*.062)\`.
- \`--sfs\` panel words: mobile \`min(W*.09, 44)\`, desktop \`min(W*.042, H*.078)\`.
- \`--mfs\` manifesto line: mobile \`min(W*.11, H*.075)\`, desktop \`min(W*.05, H*.1)\`.
- \`--devw\` phone width: mobile \`min(W*.5, H*.2)\`, desktop \`min(W*.15, H*.26)\`; phone height = devw*2.05.
- Card width \`cw\`: mobile \`min(W*.30, H*.2)\`, desktop \`min(W/1440, H/780)*218\`. Height \`cw*1.32\`, centred on its transform point (margin −0.66cw / −0.5cw). 1px hairline border, no shadow.

---

## 4. Page structure (DOM order)

1. **Fixed nav** (z 50, height \`86n\`, side padding \`40n\`, flex space-between, pointer-events only on children):
   - Logo (46n square) + wordmark, link to top, aria-label "MAGALAS home".
   - Centre links (Manrope 600, 15n, gap 28n, ivory-less: colour slate, current/hover ink): **Home**, **Services**, **Work**, **Process**, **About**, **Contact**. Hidden below 820px. Hover: underline draws left to right in 250ms. Anchors jump to the matching scroll position.
   - Dark pill **Start a project** + 16n arrow (path \`M3 8h10M9 4l4 4-4 4\`, stroke 1.6): height 42n, padding 0 16n 0 20n, radius 12n, bg ink, text ivory, Manrope 700 15n; hover bg ink-88.
   - When scrolled past 98.5% of the story or inside the manifesto, body gets \`dark-nav\`: reversed logo, links ivory-65, current link ivory, button becomes lime with ink text.
2. **\`<section id="story">\`**, height **1600vh**, relative.
   - **Hero** (\`<header>\`, absolute top 0, 100vh, z 9, pointer-events none; scrolls away 1:1 while the stage stays pinned):
     - Headline holder at top 41%, height 0, font \`--hfs\`, Manrope 800, tracking −0.035em, line-height 1, ink. \`role=heading level=1\`, aria-label "Build. Innovate. Grow." Contains the word row (each character its own inline-block span, start hidden) and an icon layer (7 absolutely positioned pixel icons).
     - Below the headline (top 41% + 0.9×hfs): tagline "Technology Designed Around Your Business." in Inter 500, size \`hfs*.2\`, ink at 72%, fades in at t=5.2s (separate line, never on the same line as the signature).
     - Flying lime arm element (62u square, the lime parallelogram SVG), hidden until it flies.
   - **Pinned stage** (\`position:sticky; top:0; height:100vh/100svh; overflow:hidden; bg ivory\`), z order:
     - Process block (z 4), top 20% (17% mobile), centred, 16px side padding. Two-line headline at \`--pfs\`, Manrope 700, line-height 1.12, tracking −0.03em. Line 1: "**From** brief [chip] **to** launch". Line 2: "built **through** real process". Bold words = slate, rest ink; each word an inline-block. Chip: 1.05em × 0.92em, ink tile with the small lime arm centred, vertical-align −.12em, margin 0 .14em, no shadow. Sub-line "Turning business challenges into working digital products." at \`pfs*.27\`, Inter 400, ink at 72%, margin-top \`pfs*.42\`. Dark pill **View selected projects** + arrow: height \`pfs*.64\`, font \`pfs*.25\`, padding 0 .28pfs 0 .32pfs, radius .2pfs, margin-top .38pfs.
     - Cards layer (z 2): 12 card divs.
     - Ink panel (z 6), full stage, initially hidden: canvas tile grid (section 7), the phone, top-left words "**Not just** websites" at left 40n/top 104n, bottom-right words "**Real** systems **that** run" at right 40n/bottom 46n (mobile: 16px insets, top 84px / bottom 28px). Panel words: \`--sfs\`, Manrope 700, ivory, grey words ivory-65, tracking −0.03em, each word an inline-block.
     - Blackout layer (z 8), ink, opacity 0.
3. **\`<section id="manifesto">\`**, height **950vh**, bg ink, with a sticky 100vh stage holding the horizontal track (absolute, left 0, top 50%, flex row, items centred, gap \`mfs*.32\`, nowrap, font \`--mfs\`, Manrope 700, tracking −0.03em, ivory).

---

## 5. The 12 cards (CSS-built UI screens, no images)

Each card is built by JS from a small template: 1px hairline border, radius 0, padding .08cw, a caption line (Inter 600, uppercase, +14% tracking, size .06cw) and flat blocks/rows. Placeholder bars are tint rectangles. Content (index → card):

0. JoyVite · Guest management (ink): 3 stat boxes INVITED / CONFIRMED / CHECKED IN, rows with chips CONFIRMED (lime) and PENDING (outline ivory).
1. Bulk SMS · Compose (ivory): message box, contact groups A/B/C, buttons "Send now" (lime) and "Schedule" (tint).
2. Seating · Plan (#DADCD7): STAGE bar, six round tables T1–T6, T2 filled lime.
3. Template gallery (ivory): filter chips ALL / BUSINESS / PORTFOLIO / RETAIL, 2×4 mini site thumbnails in ink, tint and slate.
4. "01 Digital Experiences" (ink): browser-window icon, caption "Website development".
5. "02 Business Systems" (ivory): receipt lines, total bar in ink.
6. "03 Creative Studio" (lime, the only lime card): large ink M mark, caption "Brand identity".
7. "04 Digital Growth" (ivory): 7×4 content-calendar grid, a few filled ink cells.
8. "05 Technology Solutions" (ink): network diagram, router → switch → 4 devices in ivory outlines.
9. "06 Business Automation" (ivory): BEFORE manual steps row, AFTER connected flow with one lime node.
10. Check-in (ink): QR block in ivory, "GUEST VERIFIED" chip.
11. Dashboard (ivory): 7 ink bars, last bar lime, caption "Sample data".

Card poses are \`[x, y, rotation°, scale, opacity]\` (x/y = card centre in stage px).

- **Spacing rule:** \`step(R) = 2·asin(1.05·cw / (2R))\`, so the gap between neighbours is always about 5% of a card.
- **Fan (hero, cards 0–5).** Desktop: \`R = 1250*W/1440\`, θ = \`(i − 2.5)·step(R)\`, \`cx = W*.55\`, \`cy = H*.86 + R\`; x = \`cx + R·sinθ − W*.02\`, y = \`cy − R·cosθ\`, rotation θ. Mobile: \`R = W*1.35\`, \`cx = W*.5\`, \`cy = H*.86 + R\`, y gets \`+cw*.2\`. Cards 6–11 wait hidden at \`(W*.5, H*1.4)\`.
- **Scatter** (fractions of W, H, rotation). Desktop: 0 \`(.08,.46,−20)\`, 1 \`(.20,.86,−12)\`, 2 \`(.80,.84,14)\`, 3 \`(.38,1.04,−8)\`, 4 \`(.92,.42,16)\`, 5 \`(.62,1.04,9)\`; cards 6–11 invisible. Mobile: 0 \`(.06,.60,−20)\`, 1 \`(.45,.66,12)\`, 2 \`(.94,.60,16)\`, 3 \`(.22,.93,−14)\`, 4 \`(.72,.96,9)\`, 5 \`(.5,1.3,0)\`. On screens shorter than 500px, lift scatter y values below .1 by .08. No card may cover the nav or the process text.
- **Pile:** x = \`W*.5 + ((i%3)−1)*cw*.08\`, y = \`H*.62 + (((i*7)%5)−2)*cw*.04\`, rotation \`±(4 + i*1.3)°\` (alternating sign), opacity 1.
- **Wheel:** 12 slots; \`slot = ((i + rot) mod 12) − 5.5\`; angle = slot·step(R); \`R = 900*W/1440\` desktop or \`W*1.2\` mobile; centre \`(W*.5, H*.82 + R)\` desktop or \`(W*.5, H*.76 + R)\` mobile; x = \`cx + R·sin\`, y = \`cy − R·cos\`, rotation = angle; visible only when |angle| < 62°. \`rot = −3 × wheelProgress\` so cards travel right-to-left.
- **Per-card inertia:** displayed pose moves toward target by \`k = 1 − (1 − w)^(dt/16.67)\` per frame with \`w = .055 + (i%4)*.008\`. At scroll progress ≈ 0 apply the pose directly.

---

## 6. Load sequence (t in seconds from page load)

| t | What happens |
|---|---|
| 0.15–0.35 | Logo fades in (ease-out cubic) |
| 0.20 + i×0.03 → 0.42 + i×0.03 | Nav links fade in and rise 6px, left to right |
| 0.23–0.42 | "Start a project" button wipes open from its right edge (clip-path inset), round 12n |
| 0.33–1.27 | The lime arm flies a Catmull-Rom path through (t, x% of W, y% of H): (.33,−3,73), (.45,4,71), (.60,13,65), (.70,22,55), (.80,31,44), (.87,32.5,47.5), (.93,26,48), (1.00,21.5,45), (1.07,22.5,51.5), (1.15,27,52). It climbs, loops back, and lands at 1.27s on the first icon slot of the headline row. Rotation follows travel direction + 18°. 1.27–1.33: shrinks to 0.6 and fades as the first pixel icon (the M mark) takes its place |
| 0.53, 0.60, 0.63, 0.70, 0.80, 0.86 | Hero cards rise from below the screen (start y = H + cw*1.2, rotation +8°) in order 5, 2, 0, 1, 3, 4; each 0.7s, back-out (overshoot 1.15) |
| 1.27 + (0.03 + j×0.07) | Pixel icons 2–7 pop in to the right of the first icon (scale back-out 0.32s, fade 0.12s). The 7 icons are centred on the headline line |
| 1.9 → ≈5.0 | **Icon-to-letter morph.** Every 0.14s one more character of "Build. Innovate. Grow." appears (22 characters incl. spaces). The leftmost icon to be consumed squashes into a dark stroke (scaleY 1→.16, scaleX 1→1.25, rotate 0→−28° over the first 45% of the step, then a further −62° and fades; brightness 1→0). The new letter wipes in left to right with clip-path over 32–90% of its step. Icons left = \`ceil(7 × lettersLeft / 22)\`. Letters and remaining icons stay one centred group, gliding with cubic-bezier(.25,.75,.2,1) every step so the finished word ends perfectly centred. When complete, all icons are gone. Mobile: the headline breaks into three lines "Build." / "Innovate." / "Grow."; the icon group sits at the end of the line being written |
| 5.2 | Tagline "Technology Designed Around Your Business." fades in and rises 8px |

**Pixel icons** (9×9 SVG, \`shape-rendering:crispEdges\`, each cell a 1.02 rect). Palette: k ink \`#172923\`, l lime \`#B9E769\`, s slate \`#69766F\`, w white \`#FFFFFF\`. Order: mark, browser, receipt, chart, server, loop, chat. Rows top to bottom (\`.\` = empty):
- mark: \`kk...l.kk\` \`kkk.ll.kk\` \`kkkkll.kk\` \`kk.kkl.kk\` \`kk..kl.kk\` \`kk...l.kk\` \`kk.....kk\` \`kk.....kk\` \`kk.....kk\`
- browser: \`kkkkkkkkk\` \`klwwwwwwk\` \`kkkkkkkkk\` \`kwwwwwwwk\` \`kwskkkswk\` \`kwwwwwwwk\` \`kwsssswwk\` \`kwwwwwwwk\` \`kkkkkkkkk\`
- receipt: \`.kkkkkkk.\` \`.kwwwwwk.\` \`.kwskssk.\` \`.kwwwwwk.\` \`.kwskssk.\` \`.kwwwwwk.\` \`.kkkkkkk.\` \`.klllllk.\` \`.kkkkkkk.\`
- chart: \`........l\` \`........l\` \`......l.l\` \`......l.l\` \`....s.l.l\` \`....s.l.l\` \`..s.s.l.l\` \`kkkkkkkkk\` \`.........\`
- server: \`kkkkkkkkk\` \`kwwwwwlwk\` \`kkkkkkkkk\` \`kwwwwwswk\` \`kkkkkkkkk\` \`kwwwwwswk\` \`kkkkkkkkk\` \`....k....\` \`kkkkkkkkk\`
- loop: \`..kkkkk..\` \`.k.....kl\` \`k......kk\` \`k.......k\` \`k...l...k\` \`k.......k\` \`kk......k\` \`.kl...k..\` \`..kkkkk..\`
- chat: \`.kkkkkkk.\` \`kwwwwwwwk\` \`kwskskswk\` \`kwwwwwwwk\` \`kwskssswk\` \`kwwwwwwwk\` \`.kkkkkkk.\` \`..kk.....\` \`..k......\`

Icon gap = 0.2 × icon size; gap between last letter and first icon = 1.6 × that.

---

## 7. Scroll choreography

**Smooth scrolling (desktop, fine pointer only):** wheel events intercepted; target moves by \`deltaY × 0.75\` (×32 for line-mode); the page jumps there natively while a smoothed value \`sy\` chases it with \`sy += (ty − sy) × (1 − (1 − .06)^(dt/16.67))\`. If no wheel event for 250ms, re-sync the target to the real scroll position. Touch devices scroll natively.

Story progress \`p = clamp((sy − story.top) / (story.height − H), 0, 1)\`. Easings: eInOut = cubic in-out, eGlide = cubic-bezier(.25,.75,.2,1).

| p range | Motion |
|---|---|
| 0 → ~0.06 | Hero scrolls away 1:1. Headline (and tagline) fade from 1 to 0 as the headline top moves from \`navHeight + 1.9×fontSize\` to \`navHeight + 0.55×fontSize\` |
| .004 → .085 | Cards blend fan → scatter (eInOut) |
| .05 → .075 | Process block fades in with p. Below .05 it is hidden and its word reveal resets (no overlap with the hero when scrolling back up) |
| > .078 | Process words reveal once (time-based): word i fades in, rises from .35em and un-blurs from 6px over 0.55s, starting at i×0.11s. Sub-line 0.7–1.2s, button 0.85–1.35s (fade + 8px rise) |
| .21 → .31 | All cards gather to the centre pile (eInOut); cards 8–11 fade in |
| .31 → .41 | Pile fans out into the wheel along the bottom (eGlide) |
| .41 → .57 | Wheel turns 3 slots right-to-left (eInOut) |
| .57 → .62 | Hold |
| .62 → .74 | **Gated:** the ink panel may only start once the wheel has finished AND every card has settled (each within 3px / 1° of target). Until then its progress target is 0; once allowed its displayed progress chases the scroll value with weight .09 per frame. The panel grows from a small window (desktop 17% × 20% of the stage, centred 12% above middle; mobile 42% × 16%, 6% above) to full bleed using clip-path inset with corner radius 14px → 0 (eInOut). Inner content scales 1.18 → 1; the phone scales .5 → 1. The tile-grid canvas only animates while the panel is visible |
| panel full | Panel words reveal (time-based): "Not", "just", "websites" at 0, .12, .24s; "Real", "systems", "that", "run" at .45, .57, .69, .81s; each 0.6s fade + .3em rise + 6px blur-out |
| .74 → .88 | Phone yaws from −10° to +10° (perspective 900px) and bobs ±6n px on a 1.6 rad/s sine |
| .88 → .97 | Phone zooms into its lime "Start a project" button: \`q = ((p − .88)/.09)^1.6\`, multiplied by the panel's own progress gate (0 until ≥ 90% grown, 1 when full), scale \`1 + q²×28\`, transform-origin 50% 84% (the button). Blackout (ink) fades in over q .45 → .85. Nav switches to dark style at p > .985 |

**Tile-grid canvas (2D, no WebGL):** draws a perspective floor of Forest Ink tiles in tonal variations (\`#172923\`, \`#1E322B\`, \`#32413B\`, \`#3D4F48\`, flat fills, 1px darker seams), horizon at 38% of the panel height, 14 rows × 18 columns, rows scrolling toward the viewer slowly (1 row per 2.4s, eased, continuous). One lime tile slowly rises (translateY −2px/s up to −18px, once per view, never loops) near the horizon. DPR capped at 1.5 (1.25 on mobile). Pause when the panel is hidden or the tab is not visible.

**Phone (CSS 3D, no shadow):** rounded-rect frame 14px radius, 2px ivory-65 outline on ink-88, notch bar. Screen (ink): reversed logo, heading "Welcome back.", two input fields (ink-88 fill, hairline), lime button "Start a project" (ink text), footer "Build. Innovate. Grow." in ivory-65. Preserve 3D with \`transform-style:preserve-3d\`.

**Manifesto** (progress \`mp\` over its 950vh): track translates from x = \`W*.06\` (mobile \`W*.08\`) to \`−(trackWidth − W*.9)\`, vertically centred. An item reveals once when its left edge passes \`W*.86\` (mobile \`.92\`), and only after the section is within 20% of the viewport:
- Words: each character starts at opacity 0, translateY .55em, rotate 14° (origin bottom-left) and drops into place over 0.5s with 35ms stagger (ease-out cubic).
- Labels and objects: 120ms delay, then scale 0 → 1 with a back-out (1.15) over 0.5s, rotating from −14° to their resting angle.

Track contents, in order (bold words = ivory-65, rest ivory):
1. Intro block (font .72em, two rows, gap .26em): row 1 "**Designing** systems", row 2 "that move **business.**". Three small labels (font .24em of the line, padding .3em .6em, radius .16em, no shadow): "web" lime/ink text at top −.95em/left 0, rotated −6°; "systems" ivory/ink text at top −1.1em/left 3.4em, −4°; "brand" ink-88/ivory text with 1px ivory-65 border at bottom −1em/left .6em, +4°.
2. Object: the lime arm parallelogram, 1.1em wide, −12°.
3. "**Crafting**".
4. Vertical stack: label "automation" lime/ink (−8°, small ink dot at its top-right corner) over the small label "and growth" ivory/ink (+6°).
5. "**websites**" "that" "work,".
6. Sparkle (0.34em four-point star, path \`M10 0c.8 5.6 3.6 8.6 10 10-6.4 1.4-9.2 4.4-10 10-.8-5.6-3.6-8.6-10-10 6.4-1.4 9.2-4.4 10-10z\`, fill lime), flat ivory square tile .8em with a lime dot.
7. "systems" "your" "team" "**can**" "**use**".
8. Label "POS" lime (−8°), ivory stem block 1.05em (+10°), small ivory tile .5em, sparkle, label "WhatsApp" ivory/ink (+3°).
9. "**and**" "**tools**", label "SMS" ink-88 with border (−10°), flat ink-88 capsule 1.05em (−8°).
10. "built" "around" "your" "business," "**launched**" "with" "care," "**and**" "improved" "**after**" "launch." Then large lime pill button "Start a project →" (font .5em, padding .4em .9em, radius .3em, ink text; hover bg ivory), then a 30vw spacer.
Big labels: font .42em of the line, padding .28em .62em .3em, radius .16em.
All objects flat: no gradients, no shadows, brand colours only.

---

## 8. Mobile and reduced motion

- Below the mobile breakpoint nav links hide (logo + button remain) and the mobile fan, scatter, wheel, panel window and font sizes apply. Test at 375×812, 320×568, 812×375, 568×320, 768×1024: no horizontal scroll, nothing cut off, every control visible, touch targets ≥ 44px.
- \`prefers-reduced-motion: reduce\`: intro jumps to its end state (full headline, cards in the fan), canvas shows one static frame, inertia and wheel smoothing off, story and manifesto drop their tall heights (sticky stages become normal blocks), all reveals are instant.
- Low-power or no-canvas: static tile image drawn once.

---

## 9. After the story (normal flow, ivory unless noted, same reveal pattern: translateY(24px) + fade, once at 85% viewport, 400ms, ease cubic-bezier(.2,.7,.2,1), 60ms stagger)

1. **Services** "Six divisions. One standard." six cards 01–06 (one lime), hover: top border 2px → 6px lime, arrow slides in, icon shifts 4px up-right. Mobile: tap opens a bottom sheet listing that division's services.
2. **Industry solutions** tabs/snap chips: Retail and distribution, Startups, SMEs, Education, Professional organisations, Growing companies, International. Each panel: problem, solution, divisions, "Talk about this →".
3. **Our process** six stages Discover, Strategize, Design, Develop, Deliver, Improve with a vertical line that draws on scroll; stage number turns lime when active.
4. **Selected projects** JoyVite and Bulk SMS (MAGALAS product), Seating Management and Website Template Platform (In development), each with problem, solution, modules, status badge, slide-over detail panel.
5. **Why MAGALAS** six numbered principles with hairline dividers; numerals count in, lines draw left to right.
6. **Client testimonials** component built but hidden behind a feature flag until real quotes exist. Never render fake data.
7. **Contact** (ink background): "Let's build something that works for your business." Form (name, email, phone/WhatsApp, service, message; honeypot, inline validation with icon + text, success state), WhatsApp button with prefilled message, email and placeholders \`[WEBSITE]\`, \`[EMAIL]\`, \`[PHONE]\`. Floating WhatsApp button on desktop, integrated bottom CTA bar on mobile.
8. **Footer** (ink): reversed stacked logo, tagline, columns Services / Company / Contact, EN | SW toggle, "Build. Innovate. Grow.".

---

## 10. Acceptance checklist

- The headline builds from 7 pixel icons into "Build. Innovate. Grow." fully formed at about 5.0s; the lime arm's flight ends exactly on the first icon; the tagline follows as a separate line.
- The hero scrolls away as its own section, and scrolling back up never shows it over the process text.
- Cards: fan → scatter (clear of nav and text) → pile → wheel → wheel turns right-to-left, gliding softly with staggered inertia, always with a visible gap.
- The ink panel waits for the cards to settle, grows from a rounded centre window, the tile grid drifts, the phone yaws, then zooms into the lime button to ink.
- Manifesto letters drop in and flat objects pop with a spring as the line scrolls sideways; it ends on the lime "Start a project →" button.
- No gradients, shadows or off-brand colours anywhere; contrast ≥ 4.5:1 on all text; lime appears once per viewport (except the zoom flood).
- Only Manrope and Inter are used; no external images.`;


export const BLENDY_SMOOTHIE_PROMPT = `# Blendy — smoothie flavour slider hero: exact recreation prompt

Build a single-screen landing hero for a fictional smoothie brand called Blendy. It is a full-viewport product slider with four flavours: Berry, Kiwi, Banana and Strawberry. Each flavour floods the whole screen with one flat pastel colour. A huge white flavour word sits behind one centred smoothie bottle, and real fruit pieces float around the bottle at different depths, with two large blurred pieces in the bottom-left and top-right corners. A tiny white nav sits on top, a tracked "SHOP NOW" label at the bottom centre and thin arrows in the bottom corners. Changing flavour plays a measured panel wipe: the current slide is covered from its right edge towards the left while its content drifts left, and the next flavour's word, bottle and fruit slide in from the right with parallax. Everything must match the measurements below exactly. Use one HTML file with inline CSS and vanilla JavaScript, no frameworks and no build step.

## 1. Assets

All product imagery comes from four transparent PNG "cut-out sheets", one per flavour. Each sheet is 2048 × 2048 px with transparency, laid out as an invisible 2 × 2 grid: the top-left cell holds the bottle (with its two green leaves attached), and the other three cells hold three different fruit pieces. Load each sheet through the images.higgs.ai proxy as WebP. The exact URL form is \`https://images.higgs.ai/?default=1&output=webp&w=2048&q=85&url=\` followed by the URL-encoded original link.

| Flavour | Original sheet URL (transparent PNG, 2048 × 2048) |
|---|---|
| Berry | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png |
| Kiwi | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_b5695e60-72da-4b5b-bfb7-a091d528af75.png |
| Banana | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_6cf14029-4bce-4c9a-b9fc-1c5b185082e3.png |
| Strawberry | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png |

So, for example, the Berry sheet is loaded from https://images.higgs.ai/?default=1&output=webp&w=2048&q=85&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png, and the other three follow the same pattern with their own file names.

Never slice the sheets into separate files. Every bottle and fruit piece is a CSS background crop of its sheet. These are the exact item boxes inside each sheet, as [x, y, width, height] in sheet pixels:

| Sheet | Item 0: bottle with leaves | Item 1 | Item 2 | Item 3 |
|---|---|---|---|---|
| Berry | 233, 60, 598, 917 | raspberry: 1209, 272, 569, 573 | blueberry: 265, 1230, 579, 572 | blackberry: 1192, 1192, 626, 641 |
| Kiwi | 217, 90, 610, 874 | kiwi round half: 1204, 257, 619, 601 | kiwi wedge: 250, 1197, 619, 522 | kiwi round slice: 1200, 1186, 633, 650 |
| Banana | 194, 76, 579, 873 | banana coin, angled: 1205, 228, 596, 597 | peeled banana chunk: 230, 1181, 624, 648 | banana coin, face-on: 1193, 1182, 646, 659 |
| Strawberry | 226, 88, 594, 887 | whole strawberry: 1190, 216, 561, 653 | strawberry half: 257, 1168, 604, 662 | whole strawberry, tilted: 1240, 1169, 632, 686 |

How to crop: to show item [bx, by, bw, bh] at a target width W (design px), use the scale s = W / bw. The element is W wide and bh × s tall. Its background-size is (2048 × s) by (2048 × s), and its background-position is (−bx × s, −by × s), with background-repeat no-repeat.

## 2. Fonts

Use Google Fonts, self-hosted as latin WOFF2 files with font-display swap.

| Family | Weight | Used for | Google Fonts source |
|---|---|---|---|
| Poppins | 500 | nav tabs, Cart, Register | https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLGT9Z1xlFQ.woff2 |
| Poppins | 600 | SHOP NOW | https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLEj6Z1xlFQ.woff2 |
| Poppins | 700 | the giant flavour word | from https://fonts.googleapis.com/css2?family=Poppins:wght@700 (latin subset) |
| Baloo 2 | 800 | the "Blendy" logo | https://fonts.gstatic.com/s/baloo2/v23/wXK0E3kTposypRydzVT08TS3JnAmtdiayppo_lc.woff2 |

The body font stack is Poppins, then system-ui, then sans-serif. All text is pure white #FFFFFF and antialiased.

## 3. Head and colour tokens

The page title is "Blendy — Real fruit smoothies". Use a standard viewport meta (width=device-width, initial-scale=1). html and body are 100% tall with overflow hidden (the page never scrolls), and body background is #C2B0DC. body has touch-action pan-y so horizontal swipes reach the script.

| Flavour | Backdrop colour | Word |
|---|---|---|
| Berry | #C2B0DC (soft lilac) | Berry |
| Kiwi | #B4D58A (soft mint green) | Kiwi |
| Banana | #F3DA8A (butter yellow) | Banana |
| Strawberry | #F2AFC0 (pastel strawberry pink) | Strawberry |

Every small UI text element carries the text-shadow 0 1px 6px rgba(90,70,40,0.18), so the white stays legible on the yellow and pink backdrops.

## 4. Scaling system

Everything inside a slide is drawn on one 1440 × 900 design frame. One unit, --u, is set on the root element by script: u = min(viewportWidth / 1440, viewportHeight / 900). The frame is 1440u wide and 900u tall and centred in the viewport (left = 50% − 720u, top = 50% − 450u + fy, where fy is 0 on desktop). The backdrop colour fills the whole viewport outside the frame, so fitting rather than covering never shows an edge.

The nav and bottom controls do not use --u. They use their own unit, --n = clamp(0.5px, min(100vw / 1440, 100vh / 900), 1.3px), and are pinned to the viewport edges.

## 5. DOM and desktop measurements

A fixed full-viewport stage (overflow hidden, user-select none) holds four stacked slide sections, one per flavour. Each section is absolutely positioned at inset 0 with overflow hidden and its flavour backdrop colour. Each slide holds one frame, and the frame holds five full-size layers in this stacking order (bottom to top): word, shadow, bottle, fruit, corner. Each layer moves as a unit during transitions.

### 5.1 The flavour word (word layer)

The word is centred horizontally across the 1440-wide frame, set in Poppins 700 with line-height 1, white-space nowrap and pure white. Its size is computed by script:

- Default size is 445 design px with letter-spacing 0.005em. At that size the cap height is 0.698 × 445 ≈ 311 px.
- If the word's ink width at 445 px would exceed 1330 design px, letter-spacing changes to −0.035em and the size becomes the largest that makes the ink width 1400 design px (capped at 445). Ink width is measured with a canvas measureText of the word in 700-weight Poppins at 100 px, using actualBoundingBoxLeft + actualBoundingBoxRight.
- Vertical placement keeps every word centred on the same cap line: baseline = 403.5 + 0.698 × F / 2, and the element's top = baseline − 0.85 × F (0.85em is Poppins' baseline offset at line-height 1).
- At 1440 × 900 this gives Berry and Kiwi at 445 px (box top 181), Banana at about 372 px (box top 217) and Strawberry at about 257 px (box top 275).

### 5.2 Floor shadows (shadow layer)

There are four soft ellipses, the same on every slide. Each is a radial-gradient (closest-side) from rgba(60,40,80,0.22) to transparent, with border-radius 50% and a blur of 4u. The values are centre x, centre y, width, height in design px:

| Shadow | cx | cy | w | h |
|---|---|---|---|---|
| under left fruit | 345 | 650 | 170 | 24 |
| under bottle | 720 | 708 | 320 | 30 |
| under right fruit | 1318 | 638 | 160 | 22 |
| under bottom-right fruit | 1045 | 760 | 150 | 22 |

### 5.3 Bottle (bottle layer)

Each bottle is item 0 of its sheet, placed at left x, top y and width w in design px, with height following the sheet ratio. The bottle never bobs.

| Flavour | x | y | w |
|---|---|---|---|
| Berry | 518 | 138 | 372 |
| Kiwi | 504 | 135 | 403 |
| Banana | 512 | 135 | 383 |
| Strawberry | 512 | 135 | 386 |

### 5.4 Fruit pieces (fruit and corner layers)

Each slide has seven pieces: five sharp mid-size ones in the fruit layer and two large blurred ones in the corner layer (filter blur 9u). The columns are the sheet item, left x, top y, width in design px, base rotation in degrees, and whether the outer element is mirrored with scaleX(−1).

Berry:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| blueberry, top-left | 2 | 383 | 178 | 104 | 0 | no | fruit |
| blackberry, upper right of the bottle | 3 | 960 | 232 | 118 | 0 | no | fruit |
| raspberry, mid-left | 1 | 295 | 478 | 129 | −8 | no | fruit |
| raspberry, far right | 1 | 1247 | 455 | 123 | 15 | no | fruit |
| blueberry, lower right | 2 | 968 | 590 | 110 | 30 | no | fruit |
| raspberry, blurred, bottom-left corner | 1 | −15 | 590 | 255 | 0 | no | corner |
| blackberry, blurred, top-right corner | 3 | 1282 | 40 | 200 | 0 | no | corner |

Kiwi:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| wedge, top-left | 2 | 376 | 170 | 144 | −150 | yes | fruit |
| round slice, upper right | 3 | 960 | 228 | 152 | 0 | no | fruit |
| round half, mid-left | 1 | 303 | 460 | 168 | 0 | no | fruit |
| wedge, far right | 2 | 1187 | 462 | 148 | −25 | no | fruit |
| wedge, lower right | 2 | 946 | 606 | 150 | 10 | yes | fruit |
| round half, blurred, bottom-left corner | 1 | −10 | 575 | 260 | 0 | no | corner |
| round slice, blurred, top-right corner | 3 | 1285 | 30 | 200 | 0 | no | corner |

Banana:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| angled coin, top-left | 1 | 387 | 147 | 123 | 0 | no | fruit |
| chunk, upper right | 2 | 970 | 223 | 136 | −10 | yes | fruit |
| face-on coin, mid-left | 3 | 298 | 483 | 132 | 15 | no | fruit |
| chunk, far right | 2 | 1245 | 462 | 150 | 20 | no | fruit |
| face-on coin, lower right | 3 | 950 | 582 | 130 | −12 | no | fruit |
| face-on coin, blurred, bottom-left corner | 3 | 0 | 585 | 235 | 0 | no | corner |
| angled coin, blurred, top-right corner | 1 | 1280 | 30 | 190 | 0 | no | corner |

Strawberry:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| whole, top-left | 1 | 372 | 142 | 128 | 0 | no | fruit |
| half, upper right | 2 | 955 | 225 | 117 | 20 | no | fruit |
| tilted whole, mid-left | 3 | 290 | 455 | 140 | −10 | no | fruit |
| tilted whole, far right | 3 | 1250 | 432 | 135 | 15 | no | fruit |
| half, lower right | 2 | 962 | 558 | 146 | −15 | no | fruit |
| whole, blurred, bottom-left corner | 1 | −10 | 555 | 245 | 0 | no | corner |
| whole, blurred, top-right corner | 1 | 1285 | 35 | 200 | 20 | no | corner |

Each piece is an outer element (position, size, optional mirror) that holds an inner element, which carries the background crop and the idle bob animation. The base rotation is applied inside the bob, so the mirror and the rotation never fight.

### 5.5 Nav (fixed UI, --n units)

The UI layer is fixed at inset 0 with z-index 10 and pointer-events none. Only links and buttons take pointer events, and they have no background, no border, white text and an inherited font.

- **Header row:** from 50n to the left and right edges, 26n from the top, 50n tall, flex with items centred vertically.
- **Logo:** "Blendy" in Baloo 2 800 at 51n, letter-spacing −0.02em, line-height 1, linking to #. At 1440 wide it measures about 156 × 51 px at x 50, y 26.
- **Flavour tabs:** absolutely centred in the header (left 50%, translateX −50%), flex with gap 88n, in Poppins 500 at 21n. The buttons read Berry, Kiwi, Banana, Strawberry, each with 6n vertical padding. At 1440 wide their left edges sit at 440, 583, 713 and 884 px.
- **Underline:** one 2 px white bar with 2 px radius, absolutely positioned 2n below the tab row. It always takes the active tab's width and its offsetLeft as translateX, and moves over 0.6 s with cubic-bezier(0.65, 0, 0.35, 1) on both transform and width. The active tab gets aria-current true.
- **Account links:** pushed to the right with margin-left auto, flex with gap 22n, in Poppins 500 at 21n: "Cart", a "|" separator at 0.9 opacity, then "Register".

### 5.6 Bottom controls (fixed UI)

- **SHOP NOW:** a link centred horizontally (left 50%, translateX −50%), 36n from the bottom, in Poppins 600 at 21n with letter-spacing 0.2em, and 10n × 16n padding. At 1440 × 900 its box is about 181 × 51 px at y 813.
- **Arrows:** a previous button 36n from the left and a next button 36n from the right, both 30n from the bottom. Each is 52n square with its icon centred. The icons are 28n square SVGs in a 28 × 28 viewBox, white stroke 2 with round caps and joins. The previous arrow is the path M24 14H4 M12 6l−8 8 8 8, and the next arrow is M4 14h20 M16 6l8 8−8 8. Their aria-labels are "Previous flavour" and "Next flavour".

## 6. Idle motion

Every fruit piece (not the bottle) bobs forever: an alternate infinite ease-in-out keyframe from translateY(−7u) with rotate(base − 3°) to translateY(+7u) with rotate(base + 3°). Each piece gets a random duration between 3.2 s and 5.0 s and a random negative delay between 0 and −4 s, so no two pieces move in step.

## 7. Flavour change (measured from the reference)

Only one slide is visible at rest; it has z-index 2 and the others are hidden. When changing from slide A to slide B in direction dir (+1 for next, −1 for previous):

1. Slide B becomes visible under A at z-index 1, and A stays on top at z-index 2.
2. A runs for 970 ms. At time fraction t (0 to 1), its coverage c = cover(t) comes from this measured table, with smoothstep (3k² − 2k³) between neighbouring points. The values are t → c:

| t | 0 | 0.031 | 0.134 | 0.206 | 0.278 | 0.34 | 0.412 | 0.485 | 0.546 | 0.583 | 0.62 | 0.69 | 0.79 | 0.85 | 0.93 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| c | 0 | 0.006 | 0.012 | 0.023 | 0.047 | 0.07 | 0.105 | 0.158 | 0.246 | 0.55 | 0.825 | 0.9 | 0.94 | 0.956 | 0.975 | 1 |

   This gives a slow start (about half the time to cover the first quarter), a rush through the middle and a long soft settle.
3. **Covering A:** going forward, A is clipped with clip-path inset(0 c×100% 0 0), so its right edge sweeps from the right of the screen to the left. Going back, it is clipped with inset(0 0 0 c×100%) instead.
4. **A drifts away:** all five of A's layers translate on x by −dir × c × 0.14 × the frame width.
5. **B arrives with parallax:** B's layers start pushed towards the incoming side and settle to 0. The offset is dir × (1 − k) × factor × the frame width, where k = easeOutQuad of (t − 0.5) / 0.42, clamped to 0–1, and t keeps counting past 1 until k reaches 1. So B's content starts moving halfway through the sweep and lands about 0.9 s after the click. The factors make the fruit travel farther than the word: word 0.40, shadow 0.30, bottle 0.15, fruit 0.55, corner 0.75.
6. **Finish:** B becomes the current slide, every clip and transform is cleared, and the other slides are hidden. Clicks during a transition are ignored.
7. **Ordering:** next from Strawberry wraps to Berry and still plays the forward (right-to-left) direction; previous from Berry goes to Strawberry. Clicking a tab goes forward when the target is to the right of the current tab and backward when it is to the left. The underline starts moving the moment a change begins.

## 8. Opening sequence

Once document.fonts.ready resolves, the word and the slide layers are laid out again. Then:

| Element | Animation | Delay | Duration | Easing |
|---|---|---|---|---|
| Berry word layer | translateX from +0.40 × frame width to 0 | 0 | 900 ms | cubic-bezier(0.22, 0.8, 0.3, 1) |
| Berry shadow layer | from +0.30 × frame width to 0 | 0 | 900 ms | same |
| Berry bottle layer | from +0.15 × frame width to 0 | 0 | 900 ms | same |
| Berry fruit layer | from +0.55 × frame width to 0 | 0 | 900 ms | same |
| Berry corner layer | from +0.75 × frame width to 0 | 0 | 900 ms | same |
| Logo | opacity 0 → 1 and translate 0 14px → 0 | 250 ms | 1000 ms | same |
| Tabs | the same rise | 330 ms | 1000 ms | same |
| Cart / Register | the same rise | 410 ms | 1000 ms | same |
| Previous arrow | the same rise | 490 ms | 1000 ms | same |
| SHOP NOW | the same rise | 570 ms | 1000 ms | same |
| Next arrow | the same rise | 650 ms | 1000 ms | same |

Use the separate \`translate\` property for the UI rise, not transform, so the centring transforms on the tabs and SHOP NOW are untouched. Add a 3 s failsafe that finishes any reveal still pending and removes the hidden state.

## 9. Controls

- **Autoplay:** every 2600 ms, if the page is visible and no one has interacted in the last 6 s, go to the next flavour (forward).
- **Tabs:** go to that flavour.
- **Arrows:** previous and next.
- **Keyboard:** ArrowLeft and ArrowRight do the same as the arrows.
- **Swipe and drag:** on pointerdown over the stage, record x and y. On pointerup anywhere, if the horizontal distance is over 45 px and larger than the vertical distance, a swipe left goes forward and a swipe right goes back.
- Every user action pauses autoplay for 6 s.

## 10. Tablet and mobile

The mobile layout applies when the viewport is 820 px wide or less, or taller than it is wide.

- **Scene scale:** u = min(width / 640, (height − 200) / 620), and the frame is nudged 8 px down. This shows the central part of the design frame: the bottle, the inner fruit and the word. The two blurred corner pieces fall outside the view.
- **Word on mobile:** the word fits 92% of the visible frame width (visible width = min(1440, viewportWidth / u) × 0.92), with the same long-word letter-spacing rule. It stays centred on the same cap line, behind the bottle.
- **UI on mobile:** --n becomes 1px.
  - The header sits 20 px from each side and 16 px from the top, 40 px tall.
  - The logo is 34 px.
  - Cart and Register are 15 px with a 10 px gap.
  - The tabs move to a second row, top 52 px, centred, with a 22 px gap at 15 px.
  - SHOP NOW is 15 px, 22 px from the bottom.
  - The arrows are 48 px buttons with 24 px icons, 12 px from the bottom and 8 px from the sides.
- Short landscape phones (for example 844 × 390) keep the desktop layout. The fit-to-height scale keeps the whole composition visible, and --n bottoms out at 0.5px.
- Nothing scrolls sideways at any size, and every control stays visible and tappable.

## 11. Reduced motion

With prefers-reduced-motion: reduce, the fruit pieces stop bobbing and hold their base rotation. Flavour changes swap instantly with no wipe or parallax, the underline jumps, there is no opening sequence (everything is visible at once), and autoplay still advances the flavours.

## 12. Acceptance checklist

- At 1440 × 900 the Berry slide shows the lilac backdrop; the "Berry" word at 445 px with its cap line centred at y 403.5; the bottle at 518, 138 and 372 wide; and the seven berry pieces exactly as tabled, with the two corner pieces blurred.
- Words never overflow the screen; "Banana" and "Strawberry" get smaller with tighter tracking.
- The flavour change takes 970 ms with the slow, fast, soft rhythm of the coverage table. The old slide drifts left and stays as a shrinking strip at the left edge. The new content slides in from the right with the fruit travelling farther than the word.
- The underline glides to the active tab.
- Autoplay cycles Berry → Kiwi → Banana → Strawberry → Berry every 2.6 s and pauses for 6 s after any click, key or swipe.
- Swiping works on touch screens, and the arrows and tabs work everywhere.
- The phone layout at 390 × 844 and 360 × 640 shows the nav on two rows, the bottle and word centred, and SHOP NOW with both arrows at the bottom, with no sideways scroll.
- All images load from images.higgs.ai, and the fonts load from local WOFF2 files (or embedded base64 in the standalone version).`;

export const MAISON_VERREL_PROMPT = `# Maison Verrel — "The Rail" boutique hero: exact recreation prompt

Build a single-file, one-screen luxury fashion storefront hero called **Maison Verrel**. The whole screen is a calm warm-ivory studio. A thin gold clothing rail curves across the full width like a shallow smile, and twenty garments (tailored blazers, belted trench coats, silk slip dresses and a satin gown in ivory, champagne, black, oxblood and taupe) hang from it side-on on dark wooden hangers, each with a small cream price tag. The rail scrolls sideways with inertia and the clothes swing on their hooks. Hovering a piece turns it to face you. Clicking it opens a full-screen quick-view with a size picker and an Add to cart button. Adding to cart shrinks the garment into the bag icon in the nav, and the bag opens a cart drawer that slides in from the right. Everything below is the exact specification: reproduce it pixel for pixel.

Use plain HTML, CSS and vanilla JavaScript in one file. No frameworks, no libraries, no build step. The page never scrolls vertically (\`overflow: hidden\` on html and body); the rail is the only thing that moves sideways.

---

## 1. Assets (use these exact URLs)

All garment imagery comes from three transparent PNG product sheets. Each sheet is a 4-column × 2-row grid of the same eight garments, 1360 × 2048 px, every cell 340 × 1024 px, every garment hanging from a slim dark-brown wooden hanger with a thin brass hook. Load every sheet through the images.higgs.ai proxy, which returns a WebP that keeps the alpha channel:

\`https://images.higgs.ai/?default=1&output=webp&url=<URL-encoded source>&w=1360&q=85\`

| Sheet | View | Source URL (URL-encode it into the proxy link) |
|---|---|---|
| side | strict side profile, edge-on | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_115504_3ab92758-5854-4a1c-85db-ff8efd929e86.png |
| front | straight-on front view | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_115743_54dc8c72-0be0-4858-bd0c-10ecb399c16c.png |
| back | straight-on back view | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_115613_7d45aea6-1bea-41ff-b878-72d7c8bcb9da.png |

Add \`<link rel="preconnect" href="https://images.higgs.ai">\` in the head. Preload all three sheets as \`Image()\` objects as soon as the script runs, and keep a promise per sheet that resolves once the image has loaded and decoded.

### Garment index (cell order, same in all three sheets)

| k | Cell | Name shown in the UI |
|---|---|---|
| 0 | row 1, col 1 | Noir Tailored Blazer (black single-breasted blazer) |
| 1 | row 1, col 2 | Ivory Belted Trench (long ivory trench) |
| 2 | row 1, col 3 | Oxblood Silk Slip (ankle-length slip, thin straps) |
| 3 | row 1, col 4 | Taupe Wool Blazer |
| 4 | row 2, col 1 | Champagne Bias Slip (ankle length) |
| 5 | row 2, col 2 | Pearl Silk Slip (ivory slip) |
| 6 | row 2, col 3 | Taupe Belted Trench |
| 7 | row 2, col 4 | Oxblood Satin Gown (floor length, fuller skirt) |

Every piece costs **$690** (tags read "$690"; the UI shows "$690.00").

### Crop table (measured on the sheets, in sheet pixels)

Each crop starts exactly at the hanger's hook tip, so a garment can be positioned by its hook. For view \`v\` and garment \`k\` the table gives \`[y, h, hookX]\`. The crop rectangle is x = hookX − 170, y = y, width = 340, height = h + 6.

| k | side [y, h, hookX] | front [y, h, hookX] | back [y, h, hookX] |
|---|---|---|---|
| 0 | 44, 619, 185 | 79, 552, 175 | 76, 515, 176 |
| 1 | 45, 860, 514 | 76, 900, 511 | 60, 890, 508 |
| 2 | 45, 876, 834 | 76, 913, 848 | 60, 901, 845 |
| 3 | 45, 606, 1169 | 80, 550, 1179 | 76, 520, 1180 |
| 4 | 1024, 937, 177 | 1024, 936, 177 | 1026, 931, 175 |
| 5 | 1024, 936, 511 | 1024, 940, 513 | 1026, 929, 508 |
| 6 | 1024, 907, 825 | 1024, 894, 851 | 1024, 901, 845 |
| 7 | 1024, 962, 1166 | 1024, 938, 1185 | 1024, 934, 1184 |

**How a crop is painted at scale \`s\` (px per sheet px):** a div ("face") of width 340·s and height (h+6)·s, \`left: −170·s\` (so its horizontal centre sits on the hook), \`top: 0\`, \`background-image\` = the sheet, \`background-size: (1360·s)px auto\`, \`background-position: (−(hookX−170)·s)px (−y·s)px\`, \`background-repeat: no-repeat\`. Never cut or re-host the images: every garment, thumbnail and quick-view image is a CSS crop of these three sheets.

### Fonts

| Family | Weights | Source |
|---|---|---|
| Inter (variable) | 100–900 (uses 400, 500, 600, 700) | https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2 (latin subset; Google Fonts CSS: https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap) |
| Cormorant Garamond | 500 | https://fonts.gstatic.com/s/cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_s06KnTOig.woff2 (Google Fonts CSS: https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&display=swap) |

Declare both with \`@font-face\` (Inter with \`font-weight: 100 900\`), \`font-display: swap\`. Body font: \`"Inter", system-ui, sans-serif\`, with \`-webkit-font-smoothing: antialiased\`. Cormorant Garamond is used only for the wordmark.

---

## 2. Head, tokens and the scaling unit

- \`<html lang="en" class="is-loading">\`, title "Maison Verrel — The Rail", viewport \`width=device-width, initial-scale=1, viewport-fit=cover\`.
- Colour tokens: background \`#FAF7F2\`, utility bar \`#EFEBE4\`, ink \`#1A1716\`, muted \`#746A5E\`, hairline \`#DDD5C9\`, search pill \`#EDE8DF\`, tag \`#F6F1E7\`. Near-black for buttons and badges: \`#0E0D0C\`.
- **One design unit \`--u\`** (a px length set by JS). Every size below is written in design px and must be rendered as \`calc(N * var(--u))\`.
  - Desktop (viewport width > 820): \`u = min(innerWidth/1440, innerHeight/900)\`. The design frame is 1440 × 900.
  - Phone and tablet (width ≤ 820): \`u = min(innerWidth/390, innerHeight/780)\`.
  - Recompute on \`resize\`. If width or height is 0 (a hidden or collapsed frame), skip the layout until the next resize.
- Rail parameters as CSS custom properties read by JS (unitless design px): desktop \`--rail-top: 270; --rail-sag: 74; --gap: 121; --gs: .455; --start: 113\`; phone \`--rail-top: 292; --rail-sag: 30; --gap: 80; --gs: .30; --start: 46\`.
- Elements are absolutely positioned and pinned to the edges they belong to: left items use \`left\`, right items use \`right\`, centred items use \`left: 50%; translate: -50% 0\`. Vertical offsets are from the top, and the footer is measured from the bottom.

---

## 3. Structure and desktop layout (1440 × 900 frame)

The DOM is: a \`.page\` wrapper (\`position: fixed; inset: 0\`), containing \`.stage\` (every hero element) and \`.qv\` (the quick-view layer). After \`.page\` comes the cart \`aside.drawer\`.

### Utility bar
Full width, top 0, height 31, background \`#EFEBE4\`. Right-aligned links with right padding 48: "Our Ateliers", "Care", "Journal", "Sign In", in Inter 13.5, colour \`#6B655D\`. Between links is a "|" in \`#A39C92\` with 15 of margin on each side (drawn with \`a + a::before\`).

### Nav row (top 31, height 72)
- **Wordmark** "MAISON VERREL": Cormorant Garamond 500, size 23.6, letter-spacing 0.075em, line-height 1. Left 47, top 20 inside the nav. It spans x 47–251 on screen.
- **Links** "Home", "Atelier", "The Rail", "Contact": Inter 500, size 15.5, gap 42, centred (\`left: 50%; translate: -50% 0\`) and nudged left by 8 (\`transform: translateX(-8u)\`), top 25. On screen they span x 545–879.
- **Tools**, right 64, top 16, in a flex row:
  - Search pill: 150 × 40, radius 20, background \`#EDE8DF\`, left padding 29, gap 14. Magnifier icon 19 × 19 (circle r 7 at 10.5/10.5 plus a line to the bottom-right, stroke \`#2A2420\`, width 1.7, round caps), then the word "Search" in Inter 15, colour \`#8B857C\`.
  - Account icon 22 × 22 (head circle r 4 and a shoulders path, stroke \`#1A1716\`, 1.6), 26 to the left of it.
  - Bag button 32 further right: bag outline 22 × 22 (trapezoid body plus handle arc, stroke 1.6). Count badge: 18 tall, minimum width 18, fully rounded, \`#0E0D0C\`, white Inter 600 at 10.5, at left 12 and top −9 relative to the icon. It starts at **3**.

### Eyebrow (top 144, centred)
"NEW COLLECTION" in Inter 600 12.4, tracking 0.18em, colour \`#5A5148\`. Then a 1 × 13 divider in \`#C9C0B3\`, then "EVENING & TAILORING" in the same size, colour \`#8A7F72\`, tracking 0.213em. Gap 17 between parts. On screen: x 535–679, divider ≈ 697, x 715–901.

### Headline (top 176, centred, one line)
"Silhouettes that hang right." in Inter 600, size 62, letter-spacing −0.035em, line-height 1.1. Each word is its own inline-block span with a right margin of 0.24em (none on the last). Word colours fade from ink to light: "Silhouettes" \`#141210\`, "that" \`#54493F\`, "hang" \`#75675A\`, and "right." has a text gradient, \`linear-gradient(90deg, #A6968A, #C6B8A9)\` clipped to the text. It spans about x 347–1102, with cap-top near y 190 and baseline near y 235.

### The rail
- \`.rail-zone\`: full width, from top 230 to bottom 120, \`touch-action: pan-y\`, cursor \`grab\` (\`grabbing\` while dragging).
- The rail is an SVG quadratic curve across the full page width, recomputed on every resize. Its centreline is \`railY(x) = (railTop + sag · (1 − t²)) · u\`, where \`t = (x − W/2) / (W/2)\` and W is the page width. That gives y 270 at both edges and 344 in the middle on desktop. With y0 = railY(0) and yc = 2·railY(W/2) − y0, the path is \`M0 y0 Q W/2 yc W y0\`. Draw three strokes in this order, with no fill:
  1. A shadow 4u lower: \`rgba(80,60,35,.12)\`, width 3u.
  2. The main tube: width 5.2u, stroke a vertical gradient \`#E9DCBC\` → \`#C2A877\` (45%) → \`#7F6743\`.
  3. A highlight 1.3u higher: \`rgba(255,247,226,.85)\`, width 1.1u.

### Garments on the rail
- Twenty pieces in this order of k: **0, 1, 2, 3, 4, 0, 5, 6, 7, 0, 4, 1, 2, 3, 5, 6, 7, 1, 4, 3**. The first eleven match the mockup's line-up across the screen.
- Hook x of piece i: \`x = (start + i·gap)·u − scroll + offset_i\`. Hook y: \`railY(x) − 3u\`, so every hanger sits on the curve and slides along it as the rail scrolls.
- Each piece is nested like this: \`.g\` (translated to its hook point with \`translate3d\`) › \`.drop\` (intro animation) › \`.sway\` (rotation, origin at the hook, i.e. \`transform-origin: 0 0\`) › \`.lift\` (hover scale, origin 0 0, \`perspective: 700u\`). Inside \`.lift\` are two faces, side and front, painted at scale \`s = gs·u\` (0.455u on desktop), plus the price tag. Next to \`.drop\` is a soft floor shadow and an invisible hit button.
- **Price tag:** 35 × 19, background \`#F6F1E7\`, radius 2, shadow \`0 1u 3u rgba(60,45,30,.18)\`, text "$690" in Inter 600 9.6, colour \`#2A2420\`. A 2.4u hole dot in \`#B9AE9C\` sits near its top centre. Place it at left −6u and top 52u from the hook. Rotate tag i by the repeating pattern −5, 4, −3, 6, −4, 3, −6, 4, −3, 5 degrees.
- **Shadow:** an ellipse 16u tall and 110·(gs/0.48)u wide, centred under the hook and 4u below the garment's bottom, filled with \`radial-gradient(closest-side, rgba(70,52,34,.13), transparent)\`.
- **Hit area:** a button \`gap·u\` wide, centred on the hook, as tall as the side face, with aria-label "<name>, $690".

### Footer (desktop)
- **Left** (left 47, bottom 58, a box 420 × 40): a hint "Hover a piece · click to look closer" in Inter 14.6, colour \`#776D63\`, preceded by a 27 × 1 rule in \`#8E857A\` with a gap of 13. A hidden label in the same spot holds two lines: the hovered piece's name (Inter 600) and its price "$690.00", at 13 px in ink.
- **Progress** (centred, bottom 64): a track 140 × 2 in \`#DCD4C8\`. The thumb is 58% of the track width, ink coloured, with \`left = progress × 42%\`.
- **Right** (right 48, bottom 46, right-aligned): two lines "Cut from Italian silk and wool." / "Tailored to order. Made to last." in Inter 600 15.6, line-height 1.24, tracking −0.005em. Below them, 14 lower, the link "Shop the Collection" in Inter 500 13.4 with a 15 × 10 arrow (a line plus a chevron, stroke 1.3), a gap of 9, a 1 px ink underline and bottom padding 5.

---

## 4. Interactions (exact behaviour)

### 4.1 Load sequence (runs once)
The \`html.is-loading\` guard hides the garments, headline words and footer until fonts plus the side and front sheets are ready. A failsafe starts the intro anyway after 2.5 s. When the intro starts, remove the class and run Web Animations:

| Element | From → to | Duration | Delay | Easing |
|---|---|---|---|---|
| Garment \`.drop\` i (0–19) | translateY(−42u), opacity 0, blur(6px) → none, 1, blur(0) | 620 ms | i × 70 ms | cubic-bezier(.2,.9,.3,1), fill backwards |
| Garment swing impulse | add ±1.6 to the sway velocity, alternating sign by index | — | i × 70 + 420 ms | spring (see 4.2) |
| Headline word j (0–3) | blur(12px), opacity 0, translateY(6u) → sharp, 1, 0 | 820 ms | 60 + j × 110 ms | cubic-bezier(.25,.8,.3,1) |
| Footer left / progress / footer right | opacity 0 → 1 | 420 ms | 600 / 680 / 760 ms | ease-out |

The rail, nav, utility bar and eyebrow are visible from the first frame. So the garments drop onto their hooks one by one from left to right, each with a little pendulum swing, while the headline sharpens word by word out of a blur.

### 4.2 Rail scroll, inertia and sway (one requestAnimationFrame loop)
- State in px: \`target\`, \`cur\`, \`vel\`. \`maxScroll = max(0, (2·start + 19·gap)·u − pageWidth)\`, and \`target\` is clamped to [0, maxScroll].
- Every frame (dt = elapsed / 16.667, capped at 3): \`cur += (target − cur) · (1 − (1 − 0.085)^dt)\`, and \`vel = Δcur / dt\`.
- **Wheel** anywhere, when the quick-view is closed: \`preventDefault()\` and add the dominant of deltaX or deltaY × 0.9 to target.
- **Drag** (pointer on the rail zone): it counts as a drag once the pointer moves more than 6 px. While dragging, \`target = startTarget − dx × 1.15\`, and hover is cleared. On release, fling with \`target −= releaseVelocity(px/ms) × 260\`. A click that followed a drag is ignored.
- **Keys:** ArrowRight and ArrowLeft move one gap. Escape closes the quick-view, or the cart if the quick-view is shut.
- **Sway** (per piece, a damped spring, skipped when reduced motion is on): target angle = clamp(−vel × 0.22, −7°, 7°); \`av += (target − a) · 0.05 · dt; av *= 0.88^dt; a += av · dt\`; apply \`rotate(a deg)\` on \`.sway\` around the hook. Fast scrolling makes the clothes swing against the direction of travel, and they settle when the rail stops.
- **Progress thumb:** \`left = (cur / maxScroll) × 42%\`.

### 4.3 Hover: turn to face (mouse only)
- Entering a hit area with a mouse pointer (not while dragging or adding to cart) gives \`.g\` the class \`hov\` and raises it to z-index 5.
- **Lift:** \`.lift\` goes to \`translateY(12u) scale(1.2)\` over 0.42 s, cubic-bezier(.22,1,.36,1). It scales from the hook, so the garment grows and drops slightly.
- **Turn:** the side face rotates Y 0 → −90° in 0.15 s (cubic-bezier(.5,0,1,1)). Then the front face rotates Y 90° → 0 in 0.15 s with a 0.15 s delay (cubic-bezier(0,0,.3,1)). On leave it plays in reverse, front out first, then side back in after 0.15 s. Both faces use \`backface-visibility: hidden\` and \`transform-origin: 50% 0\`.
- **Neighbours make room:** each piece eases (factor 0.16 per frame) towards an offset of sign(d) × [0, 50, 24, 9, 0][min(|d|, 4)] × (gs/0.48)u, where d = its index − the hovered index.
- **Label:** the hint fades up and out (opacity 0, translateY −6u, 0.3 s), and the name/price label fades in from translateY 6u.
- **Touch** (\`hover: none\`): the hint reads "Tap a piece · tap again to look closer". The first tap does the hover turn and the second tap opens the quick-view.

### 4.4 Click: quick-view
- \`body.qv-open\` fades \`.stage\` to opacity 0 with blur(8px) over 0.45 s, and disables pointer events on it.
- **Image:** a \`.qv-img\` layer holds a front face and a back face of the piece. On desktop they are painted at scale 0.9u, with the hook at x 440u and y 62u. A 1.5 px rod in \`#3B3631\` hangs from the top of the screen down to the hook. It fades in after 0.45 s.
- **Fly-in:** the image animates from the garment's current position and size on the rail (the front face if it was hovered, otherwise the side face) to its place. Use a translate plus a scale from origin 0 0, with the scale set by the height ratio, opacity 0.6 → 1, over 700 ms, cubic-bezier(.22,1,.36,1). Hide the rail copy while the quick-view is open. Cancel any running animation on the layer before starting, and use a token so a close that finishes late can never clear a newer open.
- **Info column** (left 972u, width 430u, vertically centred with translate −42%), every item fading up 10u with a stagger of 0.28 s + j × 0.045 s:
  1. Counter "i / 20": Inter 12, tracking 0.12em, colour \`#8A7F72\`.
  2. Name: Inter 600 23, tracking −0.01em.
  3. Price "$690.00": Inter 600 15.5.
  4. Tabs "Front" and "Back": Inter 15, gap 32, inactive \`#8A7F72\`, active ink with a 2 px underline and bottom padding 6. Switching crossfades the two faces over 0.25 s, but only once that sheet has loaded.
  5. "SIZE": Inter 11, tracking 0.14em, muted.
  6. Size pills S, M, L, XL: 52 × 44, fully rounded, border 1.5 px \`#DDD5C9\`, Inter 500 14. The selected one is filled \`#0E0D0C\` with white text. S is selected by default.
  7. "Add to cart": full width, 58 tall, fully rounded, \`#0E0D0C\`, white Inter 600 16.
  8. Meta row, separated by a top hairline: the piece name on the left and "View product page" (underlined) on the right, Inter 13.5.
- **Close:** a "Close ×" button at top right (right 28, top 22, height 32), with a 1.5 px ink border, background \`#FAF7F2\` and Inter 500 14. It reverses the flight back to the rail position with opacity → 0 over 520 ms (cubic-bezier(.55,0,.2,1)). Escape also closes it.

### 4.5 Add to cart: fly into the bag
1. The button turns \`#8D8780\` and shows a 16u white spinner (0.7 s linear rotation) and the text "Adding…" for 1000 ms.
2. Clone the face that is currently showing (front or back) as a fixed element on top of everything at its exact on-screen rectangle. Close the quick-view without the return flight: the piece reappears on its hook with a small drop (translateY −24u → 0, opacity 0 → 1, 520 ms, delay 260 ms) and a sway nudge of +1.4.
3. The clone flies in an arc to the centre of the bag icon over 820 ms, cubic-bezier(.55,.05,.35,1), with \`transform-origin: 50% 42%\`. Keyframes: start; at 45% it has moved 45% of the way, lifted 90u higher, at scale (1 + end) × 0.42; at the end it has moved the full distance at scale \`end = bagHeight × 1.6 / cloneHeight\` (minimum 0.04) and opacity 0.35.
4. When it lands: remove the clone, put the item (with the chosen size, quantity 1) at the top of the cart, raise the badge 3 → 4 with a pop (scale 1 → 1.45 → 1, 0.5 s, cubic-bezier(.3,1.6,.5,1)) and bounce the bag (scale 1 → 1.22 with rotate −6° → 0.94 → 1, 520 ms, ease-out).
5. **The cart drawer does not open.** It opens only when the bag icon is clicked.

### 4.6 Cart drawer (opens from the bag icon)
- \`aside.drawer\`: fixed on the right, 560u wide, full height, background \`#FDFBF7\`, left hairline. It slides from translateX(100%) to 0 over 0.6 s, cubic-bezier(.22,1,.36,1).
- **Page shift:** \`.page\` animates its \`right\` from 0 to 560u with the same curve, so the hero re-centres in the remaining space. The rail is redrawn for the new width every frame. In this state the search pill collapses to a 40u circle (left padding 10.5u, text clipped) and the nav links move to \`left: calc(50% + 24u)\`, so nothing overlaps.
- **Header:** "Cart" in Inter 700 27, tracking −0.02em. A count chip (24u, \`#E9E3DA\`, Inter 600 12.5). A round close button (40u, \`#EFEAE2\`) at the right.
- **Rows** (grid 76u | 1fr | auto, gap 18, padding 16 top and 18 bottom, hairline \`#ECE6DC\`): a thumbnail (76 × 96, the front crop fitted and centred), then the name in Inter 500 17, the size and "$690.00" in Inter 14 \`#6F665C\` with line-height 1.5, a quantity stepper (40 tall, border \`#DCD4C8\`, radius 4, buttons "−" and "+", value in the middle) and a trash icon. The line total is on the right in Inter 600 16. A new row slides in from translateX(30u) over 0.6 s.
- **Starting cart:** Taupe Wool Blazer (M), Champagne Bias Slip (S), Ivory Belted Trench (M).
- **Footer:** "Estimated total" with the sum (for example $2,760.00), the note "Taxes and shipping calculated at checkout." in \`#8A7F72\` 12.5, and a full-width black "Checkout" button (52 tall, radius 3).
- The steppers and trash update the count chip, the badge and the total live.

---

## 5. Phone and tablet (width ≤ 820)
- \`u = min(width/390, height/780)\`. The utility bar, nav links, search pill and account icon are hidden. The wordmark sits at left 20, top 26, size 20, and the bag at right 30, top 24.
- The eyebrow moves to top 104 (size 9.5, gap 10). The headline moves to top 130, size 40, width 330, wraps over two lines ("Silhouettes that / hang right."), centred, line-height 1.08.
- The rail uses the phone rail parameters (rail-top 292, sag 30, gap 80, scale 0.30, start 46), and the rail zone runs from top 260 to bottom 150.
- The hint sits at left 20, bottom 150. The progress bar is at bottom 128, width 110. The copy block is at right 20, bottom 30, size 13, with the link at 12.
- **Quick-view:** the image is centred horizontally with its hook at top 64. The scale is the largest value up to 0.46u that fits the piece's taller view (front or back) into the space above the info panel. The panel is pinned at left 20, bottom 24, width 350, with a 94% background tint shown only while open.
- The drawer is full width and the page does not shift. There is no sideways scroll at any size: 375 × 667, 390 × 844, 768 × 1024 and landscape 844 × 390 (which uses the desktop branch) must all fit.

## 6. Reduced motion
Under \`prefers-reduced-motion: reduce\`:
- Every CSS transition and animation duration becomes 0.
- The intro is skipped (everything shows at once) and there is no sway.
- The quick-view, close and fly-to-bag happen instantly, with no motion: the item is simply added and the badge updates.

## 7. Acceptance checklist
- [ ] At 1440 × 900 the layout matches the measurements above: wordmark x 47–251, eyebrow centred at y ≈ 151, headline x ≈ 347–1102, rail at 270 → 344 → 270, eleven garments visible with the first hook at x 113, footer copy right-aligned at x 1392.
- [ ] The garments drop on one by one, swing, and the headline sharpens from blur. Everything appears within about 1.5 s of the sheets loading.
- [ ] Wheel and drag scroll the rail with inertia, the clothes swing with the speed and settle, and the progress thumb follows.
- [ ] Hover turns the piece from side-on to front, lifts it 1.2×, moves the neighbours aside and shows its name and price at bottom left.
- [ ] Clicking any of the 20 pieces always shows its image in the quick-view, including after closing, switching quickly or adding to cart. Front and Back both work.
- [ ] Add to cart shows the loading state, flies the garment into the bag, and the badge goes up. The drawer stays closed until the bag is clicked.
- [ ] The phone layout works by touch with no sideways scroll, and reduced motion removes all movement.`;

export const NOWHERE_LOOKBOOK_PROMPT = `# HERO_PROMPT — "NOWHERE®" · Stay out of the loop (circle lookbook)

Build a single, self-contained HTML file (inline \`<style>\` + one inline IIFE \`<script>\`, no frameworks, no build step) that recreates the page described below **exactly**. It is an interactive fashion lookbook for a fictional label called **NOWHERE®**: nine models (transparent PNG cut-outs, shot from a high overhead camera) stand upright on a large ellipse — a circle seen from above, like a clock face — around a centred serif title **"Stay out of the loop"**. The ring spins with a critically damped spring; the nearest (bottom) model is the active look. A phone-style status bar sits on top, a decorative QR code top-left, a vertical "Looks" pill left, a vertical Ring/Grid toggle right, a dock at the bottom with the look name, item pills and a "Shop this fit" button. Opening a look morphs the model (FLIP) into a big focus view with numbered shop dots and a receipt-style "slip" that prints down from the top edge, where items can be added to the bag with a size picker. Everything is greyscale: studio grey, white paper, black ink.

Do not invent anything. Every value, label and behaviour below is load-bearing.

---

## 1. Document / head

- \`<!doctype html>\`, \`<html lang="en">\`, \`<meta charset="utf-8">\`, \`<meta name="viewport" content="width=device-width,initial-scale=1">\`, \`<meta name="theme-color" content="#ececec">\`.
- \`<title>NOWHERE — Stay out of the loop · circle</title>\`
- \`<meta name="description" content="Vol. 01. Nine looks for going quiet. Spin the ring, pick a fit, tap a dot to shop the item.">\`

## 2. Fonts (embedded, no network)

All fonts are embedded as **woff2 data URIs** (\`src:url(data:font/woff2;base64,…) format("woff2")\`) directly in \`@font-face\` rules — no Google Fonts link. Use the real font files encoded to base64:

| family | file | weight | style | notes |
|---|---|---|---|---|
| \`"Inter Tight"\` | variable/roman woff2 | \`300 400\` (range) | normal | \`font-display:swap\` |
| \`"Inter Tight"\` | italic woff2 | \`300\` | italic | \`font-display:swap\` — used for every \`<i>\`/italic text (prices, current drawer item, focus name, etc.) |
| \`'Instrument Serif'\` | latin subset woff2 | \`400\` | normal | \`font-display:swap\`, \`unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD\` |

Instrument Serif is used **only** for the big centred loop title. Everything else is Inter Tight.

## 3. Design tokens (\`:root\`)

| token | value |
|---|---|
| \`--studio\` | \`#ececec\` (page / stage background, light studio grey) |
| \`--paper\` | \`#fff\` |
| \`--ink\` | \`#000\` |
| \`--muted\` | \`#6f6f6f\` |
| \`--ease\` | \`cubic-bezier(.16,1,.3,1)\` — long soft ease-out (the default for almost everything) |
| \`--spring\` | \`cubic-bezier(.34,1.56,.64,1)\` — overshooting back-out (bag tally bump, shop dot hover, dot pop, size press, toast) |
| \`--morph\` | \`cubic-bezier(.7,0,.15,1)\` — strong ease-in-out used only for the Ring↔Grid morph |
| \`--font\` | \`"Inter Tight","Helvetica Neue",Helvetica,Arial,sans-serif\` |
| \`--bar-h\` | \`48px\` (becomes \`64px\` at ≤809px) |
| \`--slip-w\` | \`336px\` |
| \`--slip-r\` | \`24px\` |
| \`--slip-room\` | \`calc(var(--slip-w) + var(--slip-r) + 24px)\` = 384px |

Two additional one-off curves: \`cubic-bezier(.65,0,.35,1)\` (glint sweep) and \`cubic-bezier(.2,1.6,.4,1)\` (dot scale / CTA arrow nudge).

## 4. Global base styles

- \`*{box-sizing:border-box}\`.
- \`html, body\`: margin 0, padding 0, background \`--studio\`, colour \`--ink\`, font \`--font\`, \`16px/24px\`, weight 400, \`-webkit-font-smoothing:antialiased\`. \`body{overflow-x:hidden}\`.
- \`button\`: inherits font and colour, no background, no border, padding 0, \`cursor:pointer\`, \`-webkit-tap-highlight-color:transparent\`.
- \`a\`: inherit colour, no underline. \`i\`: italic.
- Focus ring: \`button:focus-visible, a:focus-visible\` → \`outline:1px solid #000; outline-offset:3px; border-radius:999px\`.
- **\`.cap\`** caption style: \`12px/16px\`, weight 400, uppercase, tabular numerals.
- **Tracking class group** — \`.cap\`, \`.pill\`, tag tip names, slip CTA, toast, size buttons, the size-confirm button, follow cursor labels, receipt line names, dock piece names, Ring/Grid buttons and receipt "Add" buttons all get \`letter-spacing:.02em; word-spacing:.12em\`.
- **\`.pill\`** (the core UI atom): \`inline-flex\`, centred, \`min-height:36px\`, \`padding:0 16px\`, **\`1px dashed #000\` border**, \`border-radius:999px\`, white background, \`12px/16px\` uppercase, \`transition: background-color .3s, color .3s\`. \`:hover\` and \`[aria-current]\` → black background, white text, **border becomes solid**.

The dashed-black-hairline-pill on white is the signature visual language: every chip, button, tooltip, size option and the follow cursor uses a 1px dashed ink border that turns solid when the element is inverted to black.

---

## 5. DOM structure (top to bottom)

\`\`\`
header.bar                         (status bar, absolute, z 60)
main
  section.deck#deck                 (100svh stage)
    div.deck__intro                 (visually hidden h1 + p)
    div.deck__stage#stage           (focusable carousel region)
      span.loop__ring#loopRing      (dashed ellipse)
      div.loop                      (serif title + subtitle)
      div.deck__crowd#crowd         (9 × .model)
      div.deck__labels#labels       (9 grid labels)
      span.deck__glint              (light sweep overlay)
      span.follow#follow            (follow cursor)
      span.deck__live#live          (aria-live polite)
    div.dock                        (bottom controls)
      div.dock__now#now             (counter, autoplay, name)
      ul.dock__pieces#pieces        (item pills)
      button.dock__shop#shop
    a.deck__qr                      (svg#qr 25×25)
    button.deck__looksbtn.pill#drawerBtn  "Looks"
    div.deck__view                  (Ring / Grid)
    div.drawer#drawer               (Looks drawer)
    div.focus#focus                 (focus look viewer)
    aside.slip#slip                 (receipt)
div.toast#toast                     (fixed, outside main)
\`\`\`

The hidden intro (\`.deck__intro\`, clipped to 1×1px with \`clip-path:inset(50%)\`, \`white-space:nowrap\`) contains, verbatim:

- \`<h1 id="deck-title"><span>Stay out of the</span> <span>loop, <i>pal.</i></span></h1>\`
- \`<p><span>Vol. 01. Nine looks for going quiet.</span> <span>Spin the ring, choose a fit, tap a dot to shop the item.</span></p>\`

The section has \`aria-labelledby="deck-title"\`.

---

## 6. Status bar (\`header.bar\`)

- \`position:absolute; top:0; left:0; right:0; z-index:60; height:var(--bar-h)\` (48px; 64px mobile); \`display:flex; align-items:center; gap:16px; padding:0 24px\`. The bar itself is \`pointer-events:none\`; its direct children are \`pointer-events:auto\`.
- Children, left → right (all \`.stat\` = \`inline-flex\`, centred, \`gap:8px\`, and \`.cap\`):
  1. **Clock** \`#clock\` (aria-hidden), initial text **\`06:00\`**, then replaced by the live local time from \`Intl.DateTimeFormat(undefined, {hour:'2-digit', minute:'2-digit'})\`. It re-ticks exactly at each minute boundary: next timeout = \`60000 − (Date.now() % 60000) + 50\` ms.
  2. **Signal** (\`.stat--signal\`, \`margin-right:auto\` so it pushes the rest right): four bars in a \`inline-flex; align-items:flex-end; gap:2px; height:12px\` box; each bar \`3px\` wide, heights **4px, 6px, 9px, 12px**, all filled \`rgba(0,0,0,.2)\` (i.e. every bar is grey = no signal). Followed by text **\`Low signal\`** (\`.stat__txt\`).
  3. **Brand** \`a.brand\` (\`href="#"\`, \`aria-label="NOWHERE home"\`): absolutely centred (\`left:50%; transform:translateX(-50%)\`), text **\`Nowhere\`** + \`<i>®</i>\`. \`24px/24px\`, weight **300**, \`letter-spacing:-.05em\`, uppercase → renders \`NOWHERE®\`. The \`®\` is \`12px\`, \`letter-spacing:0\`, \`vertical-align:top\`, \`font-style:normal\`, \`margin-left:2px\`.
  4. **Battery** (\`.stat--battery\`): a cell \`24×12px\`, \`padding:1px\`, \`1px solid #000\` border, \`border-radius:3px\`, with a nub (\`::after\`) \`2×4px\` black at \`top:3px; right:-4px\`, radius \`0 1px 1px 0\`; inner fill is a black block at **12% width**, full height, radius 1px. Then text **\`12%\`**.
  5. **Bag button** \`button.bagbtn.pill\` (\`aria-label="Bag"\`): text **\`Bag (\`** \`<span class="tally" data-tally>0</span>\` **\`)\`**. \`min-width:96px; min-height:32px\`. The tally is \`inline-block\`, tabular numerals, \`transition: transform .5s var(--spring)\`; class \`.bump\` sets \`translateY(-4px)\` (the code removes \`.bump\`, forces reflow, re-adds it on every add — so it springs up 4px the first time and stays raised).
- Mobile (≤809px): \`gap:8px; padding:0 16px\`; battery and the "Low signal" text are hidden; bag button \`min-width:0; padding:0 12px\`.

Note: the bar is not a stacking context; the slip (z 70) and drawer (z 80) both start at \`top:0\` and therefore cover the bar where they overlap.

---

## 7. Deck & stage

- \`.deck\`: \`position:relative; height:100svh; min-height:640px\` (560px on mobile); \`overflow:clip\`; background \`--studio\`.
- \`.deck__stage#stage\`: \`position:absolute; inset:0\`, \`tabindex="0"\`, \`role="region"\`, \`aria-roledescription="carousel"\` (switches to \`"grid of looks"\` in grid mode), \`aria-label="Looks — arrow keys turn the ring, Enter opens the look"\`. \`outline:none; cursor:grab; touch-action:pan-y; user-select:none\`. \`:focus-visible\` → \`box-shadow: inset 0 0 0 2px #000\`. While dragging (\`.deck.is-dragging\`) cursor \`grabbing\`.
- \`.deck__crowd\`: \`absolute; inset:0; z-index:1; transition: opacity .7s var(--ease) .2s\`.
- \`.deck__labels\`: \`absolute; inset:0; z-index:2; pointer-events:none\`.
- \`.deck__live\`: visually hidden (\`clip:rect(0 0 0 0)\`), \`aria-live="polite"\`; on every non-quiet look change its text becomes \`Look {n}: {name}\` with **unpadded** n (e.g. \`Look 2: Dial-Up\`).

### 7.1 The model element

Each of the nine \`.model\` elements:

- \`position:absolute; left:0; bottom:0; transform-origin:50% 100%; opacity:0\` (opacity is set by JS each frame). While the ring is moving or dragging, \`.deck.is-moving .model{will-change:transform,opacity}\`.
- CSS variable \`--foot\` set on the element to that look's foot offset (see §9).
- Inner \`.model__fig\`: \`position:relative; height:var(--model-h,560px); aspect-ratio:4/7; transition:opacity .5s var(--ease)\`. \`--model-h\` is set on the stage by JS.
- Inside the fig, in order:
  1. **Shadow** \`span.model__shadow\` (aria-hidden): \`absolute; left:-12%; right:-12%; bottom:-3%; height:16%; pointer-events:none; filter:blur(3px)\`, background = three stacked radial gradients:
     - \`radial-gradient(22% 20% at 50% 82%, rgba(0,0,0,.42), rgba(0,0,0,0) 72%)\` — tight dark contact core
     - \`radial-gradient(42% 32% at 50% 80%, rgba(0,0,0,.16), rgba(0,0,0,0) 74%)\` — wider soft pool
     - \`radial-gradient(40% 55% at 34% 46%, rgba(0,0,0,.07), rgba(0,0,0,0) 72%)\` — faint offset spill up-left
  2. **Image** \`img.model__pic\`: \`src\` = 914px variant, \`srcset="{571px url} 571w, {914px url} 914w"\`, \`sizes="(max-width: 809px) 240px, 360px"\`, \`alt\` = look name, \`draggable="false"\`, \`decoding="async"\`; the very first model also gets \`fetchpriority="high"\`. Styles: \`absolute; inset:0; width/height 100%; object-fit:contain; object-position:50% 100%; pointer-events:none; -webkit-user-drag:none; transform: translateY(calc(var(--foot,0) * 100%))\` — i.e. the cut-out is pushed **down** by \`foot × its own height\` so the soles (which sit above transparent padding in the PNG) land exactly on the box's bottom edge.
  3. **Hit area** \`button.model__hit\` (\`type="button"\`, \`tabindex="-1"\` except the active one which gets \`0\`, \`data-i="{index}"\`, \`aria-label="Look 01: Somewhere Else"\` with padded number): \`absolute; inset:6% 18% 0; border-radius:24px\` (transparent).
- Grid hover (fine hover only): when any \`.model__hit\` inside the crowd is hovered in grid mode, every **other** model's \`.model__fig\` drops to \`opacity:.35\`.

---

## 8. Assets (verbatim)

- **CDN base**: \`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/\`
- **Image wrapper** \`px(file, w)\` = \`\` \`https://images.higgs.ai/?default=1&output=webp&url=\${encodeURIComponent(CDN + file)}&w=\${w}&q=85\` \`\` — the full CDN URL (base + file name) is URL-encoded into the \`url\` parameter; output WebP, width \`w\`, quality 85. Every image on the page goes through this wrapper. No other image hosts.

### 8.1 CUTS — the nine transparent model cut-outs (look 1 → 9, in order)

1. \`hf_20261108_190717_6580d844-f3b0-4240-8b4a-239355685fc9.png\`
2. \`hf_20261111_034030_a9171bb1-0b34-4468-9a9e-f451d79b8429.png\`
3. \`hf_20261111_034045_5a78f1ff-8dea-4054-85bc-60a28a4cc434.png\`
4. \`hf_20261111_034059_24eecc7c-e8b7-4b9c-b58c-b862b1261e87.png\`
5. \`hf_20261111_034112_5aa3a76f-7e92-48bb-b93d-ec3a35be2494.png\`
6. \`hf_20261111_034123_ce28dc23-bd91-40ba-95e6-7a09442a865f.png\`
7. \`hf_20261111_034137_abed307a-bcb4-4192-82e9-6ec122a80820.png\`
8. \`hf_20261111_034150_fc1776ff-a8d6-4060-a8af-1afedfdfc563.png\`
9. \`hf_20261111_034202_62b7ffb7-14f5-4dfc-87fe-83c6d9ee6134.png\`

Each look uses \`img = px(CUTS[n-1], 914)\` and \`small = px(CUTS[n-1], 571)\`.

### 8.2 SHEETS — three 3×3 product contact sheets (item thumbnails)

1. \`hf_20261108_190756_3f427fdd-ba34-433e-bc55-eb9b03d2e1c6.png\` — looks 1–3
2. \`hf_20261108_190758_785127d3-ef7d-4831-976b-14540a7188aa.png\` — looks 4–6
3. \`hf_20261108_190800_4db1daba-ebb1-436f-857a-91dfab40f4b7.png\` — looks 7–9

All three are loaded at \`px(file, 600)\`. Each sheet is a 3×3 grid: **row = the look's position within its group of three** (\`(n−1) % 3\`), **column = the item index within the look** (0, 1, 2). Sheet index = \`floor((n−1)/3)\`.

So: look 1 → sheet 1 row 0; look 2 → sheet 1 row 1; look 3 → sheet 1 row 2; look 4 → sheet 2 row 0; look 5 → sheet 2 row 1; look 6 → sheet 2 row 2; look 7 → sheet 3 row 0; look 8 → sheet 3 row 1; look 9 → sheet 3 row 2. Item 01 = column 0 (left), item 02 = column 1 (middle), item 03 = column 2 (right).

Thumbnail rendering: an inner \`span\` with \`background-image:url('{sheet 600px url}')\`, \`background-size:300% 300%\`, \`background-position: {col×50}% {row×50}%\` (0%, 50% or 100% on each axis), then \`transform:scale(1.18)\` so the cell's edges are cropped away (\`transition: transform 1s var(--ease)\`; on piece hover \`scale(1.32)\`).

---

## 9. Content — the nine looks (verbatim)

Size sets: **CLOTH** = \`S, M, L, XL\`; **SHOE** = \`40, 41, 42, 43, 44, 45\`; **ONE** = \`One size\`.

\`foot\` = foot offset (fraction of figure height the image and the dot layer are shifted down). \`tags\` = shop-dot positions as \`[left %, top %]\` of the figure box, one per item, in item order.

| # | name | foot | tag 01 | tag 02 | tag 03 |
|---|---|---|---|---|---|
| 1 | Somewhere Else | .0501 | 52, 44 | 80, 40 | 44, 57 |
| 2 | Dial-Up | .0501 | 76, 45 | 54, 68 | 45, 87 |
| 3 | Long Walks | .0656 | 66, 47 | 51, 64 | 48, 87 |
| 4 | Low Battery | .0582 | 76, 47 | 43, 70 | 54, 88 |
| 5 | No Reply | .065 | 72, 41 | 51, 68 | 45, 89 |
| 6 | Analog | .047 | 75, 45 | 51, 70 | 46, 88 |
| 7 | Rewind | .0377 | 69, 43 | 51, 72 | 56, 92 |
| 8 | Out Of Office | .0891 | 65, 47 | 43, 68 | 60, 86 |
| 9 | Paper Maps | .0588 | 66, 41 | 48, 72 | 56, 88 |

Items (name · kind · price USD · sizes):

| # | item 01 | item 02 | item 03 |
|---|---|---|---|
| 1 | Ribbed Tank Top · Top · $36 · CLOTH | Striped Open Shirt · Top · $74 · CLOTH | Braided Belt · Accessory · $32 · ONE |
| 2 | Corduroy Trucker · Outerwear · $142 · CLOTH | Pleated Shorts · Bottom · $64 · CLOTH | Suede Moccasin · Shoes · $118 · SHOE |
| 3 | Polar Fleece Zip · Top · $92 · CLOTH | Nylon Hike Shorts · Bottom · $58 · CLOTH | Mesh Trainers · Shoes · $124 · SHOE |
| 4 | Yellow Anorak Shell · Outerwear · $128 · CLOTH | Fleece Joggers · Bottom · $72 · CLOTH | Chunky Sandals · Shoes · $84 · SHOE |
| 5 | Navy Rollneck Knit · Top · $118 · CLOTH | Wool Trousers · Bottom · $106 · CLOTH | Leather Mary Janes · Shoes · $134 · SHOE |
| 6 | Corduroy Blazer · Outerwear · $156 · CLOTH | Black Slim Jeans · Bottom · $98 · CLOTH | Desert Boots · Shoes · $146 · SHOE |
| 7 | Faded Black Hoodie · Top · $86 · CLOTH | Carpenter Trousers · Bottom · $94 · CLOTH | Retro Court Sneaker · Shoes · $116 · SHOE |
| 8 | Linen Camp Shirt · Top · $76 · CLOTH | Pleated Bermuda · Bottom · $68 · CLOTH | Leather Slides · Shoes · $62 · SHOE |
| 9 | Rugby Top · Top · $88 · CLOTH | Tapered Khakis · Bottom · $84 · CLOTH | Suede Low-Tops · Shoes · $122 · SHOE |

**Money format**: \`'$' + (Math.round(v*100)/100).toFixed(v % 1 ? 2 : 0)\` — whole numbers without decimals (\`$142\`), fractional values with two decimals (\`$14.20\`).

Resulting receipt sums (Subtotal / "Whole fit −10%" / Total = subtotal × 0.9):

| # | subtotal | −10% | total |
|---|---|---|---|
| 1 | $142 | −$14.20 | $127.80 |
| 2 | $324 | −$32.40 | $291.60 |
| 3 | $274 | −$27.40 | $246.60 |
| 4 | $284 | −$28.40 | $255.60 |
| 5 | $358 | −$35.80 | $322.20 |
| 6 | $400 | −$40 | $360 |
| 7 | $296 | −$29.60 | $266.40 |
| 8 | $206 | −$20.60 | $185.40 |
| 9 | $294 | −$29.40 | $264.60 |

(The minus is the true minus sign \`−\` U+2212, prefixed before the \`$\`.)

Numbers in the UI are zero-padded to two digits (\`01\`…\`09\`) by a \`pad\` helper.

---

## 10. Circle (ring) layout — exact maths

### 10.1 Measurement (\`measure()\`, run by a ResizeObserver on the stage)

- \`W = stage.clientWidth\`, \`H = stage.clientHeight\`.
- \`mobile = innerWidth < 810\`.
- \`bottomPad = mobile ? 168 : 120\`; \`topPad = 136\`.
- \`modelH = max(200, round((H − bottomPad − 18 − topPad) / 1.12))\` (1.12 = \`RING.fit\`). Set as \`--model-h\` (px) on the stage — this is the *unscaled* layout height of every \`.model__fig\`; the ring then scales figures down with transforms.
- Each body's unscaled width \`w = modelH × 4/7\`.
- \`dragPx = max(mobile ? 90 : 120, W × 0.3)\` — pixels of horizontal drag per one look step.
- If grid mode is on, re-run the grid layout; mark dirty and kick the animation loop.

(The original tuning object also contains \`radius .44, radiusM .84, persp .8, perspM 1.1, horizon .06, front 1.165, frontM 1.12, step .03, lift 40\` — these are **unused** leftovers; do not use them.)

### 10.2 Per-frame ring placement (\`layoutRing()\`, skipped while grid is on)

- \`STEP = 2π / 9\`. \`pos\` = continuous spring position in "look units" (look index, not wrapped).
- Centre: \`cx = W × 0.5\`, \`cy = topPad + (H − topPad − bottomPad) × 0.5 + 6\`.
- Vertical radius: \`ry = (H − topPad − bottomPad) × (mobile ? 0.34 : 0.37)\`.
- Horizontal radius: \`rx = min(W × (mobile ? 0.30 : 0.28), ry × (mobile ? 1.15 : 1.7))\`.
- Front figure base height: \`frontH = H × (mobile ? 0.19 : 0.255)\` — i.e. **25.5% of stage height (19% on mobile)**; \`front = frontH / modelH\` (scale factor).
- Title position: stage var \`--loop-y = cy − frontH × 0.5 − 6\` px → the title centre sits in the empty middle of the ring, in the gap **between the nearest (front) model's head and the farthest (back) model's feet**.
- Ring ellipse: \`--ring-y = cy\` px; \`#loopRing\` width \`2·rx\`, height \`2·ry\`.
- For each look \`i\`:
  - \`a = wrapAngle((i − pos) × STEP)\` wrapped into (−π, π].
  - \`depth = (1 + cos a) / 2\` → **1 at the bottom/front, 0 at the top/back**.
  - \`dist = |a| / STEP\`; \`near = clamp(1 − dist, 0, 1)\` (1 only for the look exactly at front, fading to 0 one step away).
  - **scale** \`s = front × (0.5 + 0.5·depth) × (1 + 0.14·near)\` → the back model is half the front size; the exact front model gets a +14% boost (so the actual front figure renders at \`1.14 × frontH\`).
  - \`x = cx + rx·sin(a)\` (look \`i = pos + 1\` sits to the right, so the next look approaches from the right).
  - \`y = cy + ry·cos(a) + modelH·s·0.08\` → the feet offset: figure bottoms are pushed 8% of their rendered height below the ellipse line so the **feet sit on the ring** (front is at the bottom of the ellipse, back at the top).
  - **blur** \`= max(0, (1 − depth) × 2.2 − 0.3)\` px → front sharp, back ≈1.9px blur (applied only if > 0.05px, as \`filter:blur(Npx)\` with one decimal).
  - **z-index** \`= round(depth × 1000) + 10\` (front highest).
  - opacity 1.
- \`place(b, x, y, s, op, blur, z)\`:
  - Off-screen culling: if \`x + w·s/2 < −4\` or \`x − w·s/2 > W + 4\` → opacity 0.
  - \`transform: translate3d({x}px, {y − H}px, 0) translateX(-50%) scale({s})\` (x/y to 1 decimal, s to 4 decimals). Because the element is anchored \`bottom:0; left:0\` with \`transform-origin:50% 100%\`, \`y\` is where the figure's **bottom-centre** lands.
  - Opacity written only when changed (3-decimal string); \`visibility:hidden\` when < .01; \`pointer-events:none\` when < .5.
  - Filter and z-index written each frame.

Worked example at 1440×900 desktop: modelH 559, cx 720, cy 464, ry ≈238.3, rx ≈403.2, frontH ≈229.5, title centre y ≈343, front figure bottom ≈723px, front figure height ≈262px.

### 10.3 Title and ring styling

- \`.loop\`: \`absolute; left:50%; top:var(--loop-y,50%); z-index:0; transform:translate(-50%,-50%); text-align:center; pointer-events:none; transition: opacity .6s var(--ease), transform .9s var(--ease)\`; aria-hidden. It sits **below** the crowd (crowd z 1), so models always overlap it.
  - \`p.loop__t\`: **\`Stay out<br>of the loop\`** — margin 0, \`"Instrument Serif", Georgia, serif\`, weight 400, \`font-size:clamp(34px, 4vw, 70px)\`, \`line-height:.98\`, \`letter-spacing:-.01em\`, black. Sentence case (not uppercase), two lines.
  - \`p.loop__s\`: **\`Vol. 01 — Nine looks\`** (em dash) — \`margin:14px 0 0\`, Inter Tight \`13px/16px\`, colour \`--muted\`, \`letter-spacing:.01em\`.
- \`.loop__ring\`: \`absolute; left:50%; top:var(--ring-y,50%); z-index:0; border:1px dashed rgba(0,0,0,.14); border-radius:50%; transform:translate(-50%,-50%); pointer-events:none; transition: opacity .6s var(--ease)\` — a very faint dashed ellipse the feet stand on.
- In **grid** and **focus** views both the title and the ring fade to \`opacity:0\`, and the title also shrinks to \`translate(-50%,-50%) scale(.94)\`.

---

## 11. Spring animation loop

- Constants: \`STIFF = 95\`, \`DAMP = 2·√95\` (critical damping, no overshoot).
- State: \`pos\` (starts at **−1.15** so on load the ring visibly spins into place; starts at 0 with reduced motion), \`goal = 0\`, \`vel = 0\`.
- \`kick()\` starts a requestAnimationFrame only if none is pending and the stage is visible (IntersectionObserver).
- \`tick(t)\`: \`dt = last ? min(0.034, (t − last)/1000) : 1/60\`. Integrate with **3 substeps** of semi-implicit Euler: \`h = dt/3\`; each substep \`acc = −STIFF·(pos − goal) − DAMP·vel; vel += acc·h; pos += vel·h\`.
- Settle: if \`|pos − goal| ≤ 5e-4\` and \`|vel| ≤ 5e-4\` → snap \`pos = goal, vel = 0\`; else moving.
- Relayout the ring when moving, dirty or dragging. Toggle \`.deck.is-moving\` while moving or dragging. Request the next frame only while moving or dragging (loop sleeps when idle).
- Reduced motion: \`pos = goal\` instantly.
- \`IntersectionObserver\` on the stage sets \`visible\` (last entry's \`isIntersecting\`) and kicks when visible; \`visibilitychange\` → when the document becomes visible, kick and reschedule autoplay.

---

## 12. Active look, navigation, autoplay

- \`setActive(i, quiet=false)\`: wrap \`i\` mod 9; no-op if unchanged. Then: only the active model's hit button gets \`tabindex=0\`; drawer items get \`aria-current="true|false"\`; grid labels toggle \`.is-on\`; dock counter \`#nowIdx\` = padded index, \`#nowName\` = name. If **not quiet**: live region text; (unless reduced motion) restart the **glint** sweep (remove \`.is-glint\` from stage, reflow, re-add) and the dock name **swap** animation (same restart trick on \`#now\` with \`.is-swap\`); and if focus is open, close it. Always: re-render the slip and the dock pieces (pieces animate in only when not quiet), and reschedule autoplay.
- \`goTo(g)\`: \`goal = g; setActive(mod(g, 9)); kick()\`. \`next\` = \`goTo(round(goal)+1)\`, \`prev\` = \`goTo(round(goal)−1)\`, \`jumpTo(i)\` = \`goTo(round(goal) + shortest(i, active))\` where \`shortest(target, from) = mod(target − from + 4.5, 9) − 4.5\` (shortest way round the ring).
- **Autoplay**: on by default (off with reduced motion). Every **5000 ms** it calls \`next()\` if: stage visible, not dragging, document not hidden, mouse not hovering the slip, focus closed, grid off, drawer closed — otherwise it just reschedules. \`setAutoplay(on)\` toggles \`.deck.is-playing\` and the button's \`aria-pressed\`. \`stopAuto()\` turns autoplay **off permanently** (until the user presses play) and is called on every manual interaction: drag, click-to-rotate, wheel, arrow keys, opening focus/drawer, grid toggle, receipt clicks, CTA.
- The slip sets \`slipHover = true\` on \`pointerenter\` with a mouse pointer and false on \`pointerleave\`.

### 12.1 Drag / fling

- \`pointerdown\` on the stage is ignored if focus is open, grid is on, or it is a non-primary mouse button. It records start x/y, \`startGoal = goal\`, pointer id, and a trail \`[{x, t}]\`.
- \`pointermove\` (also always feeds the follow cursor): ignore other pointer ids; if a mouse moves without the primary button held → release. Intent detection before dragging: if \`|dy| > 10\` and \`|dy| > |dx|\` → abandon (vertical scroll wins; stage has \`touch-action:pan-y\`). If \`|dx| > 8\` and \`|dx| > 1.2·|dy|\` → start dragging: add \`.deck.is-dragging\`, \`setPointerCapture\`, \`stopAuto()\`.
- While dragging: push to trail (keep the last 6 samples); \`goal = startGoal − dx / dragPx\` (drag left → higher index → next look comes in from the right); \`setActive(mod(round(goal), 9))\` live; kick.
- Release (\`pointerup\` / \`pointercancel\`): velocity \`v\` (px/ms) = (last.x − first.x) / (last.t − first.t) over the trail; \`base = round(startGoal)\`; \`dx\` total.
  - **Mobile**: if \`|dx| > 30\` or \`|v| > 0.3\` → \`base + (dx < 0 ? 1 : −1)\`, else \`base\` (exactly one step per swipe).
  - **Desktop**: \`target = round(goal − v·160 / dragPx)\`; if \`target === base\` and \`|v| > 0.3\` → \`base + (v < 0 ? 1 : −1)\`; clamp to \`base ± 2\`.
  - \`goTo(target)\`; record \`dragEnd\` timestamp.
- **Click** on the stage: ignored if within **60 ms** of a drag end. Only \`.model__hit\` clicks count. In grid: \`goal = pos = i; vel = 0; setActive(i); openFocus()\`. In ring: \`d = shortest(i, round(goal))\`; \`d === 0\` (the front model) → open focus; otherwise \`stopAuto()\` and rotate to it (\`goTo(round(goal) + d)\`).
- **Wheel** (non-passive): only when horizontal delta dominates (\`|deltaX| > |deltaY|\`) and focus/grid are off; \`preventDefault\`; ignore while locked; accumulate \`deltaX\`; when \`|sum| > 45\` → \`stopAuto()\`, \`next()\` if positive else \`prev()\`, reset sum, lock for **520 ms**.
- **Keyboard** on the focused stage: \`ArrowRight\` → next, \`ArrowLeft\` → prev (both \`stopAuto\`). In grid only, \`ArrowDown\`/\`ArrowUp\` → \`jumpTo(active ± 3)\` (one row). \`Enter\` (focus closed) → in grid first snap \`goal = pos = active, vel = 0\`; then \`openFocus()\`. Global \`Escape\`: closes focus if open, else closes the drawer if open.

### 12.2 Glint sweep

- \`.deck__glint\` (inside the stage): \`absolute; inset:0; z-index:1550; overflow:hidden; pointer-events:none; mix-blend-mode:soft-light\`.
- Its \`::before\`: \`top:-20%; bottom:-20%; width:42%\`, resting \`opacity:0; transform:translateX(-130%) skewX(-12deg)\`, background \`linear-gradient(100deg, transparent, rgba(255,255,255,.28) 42%, rgba(255,255,255,.6) 50%, rgba(255,255,255,.28) 58%, transparent)\`.
- When the stage has \`.is-glint\`: keyframes \`glint\` over **1.5s** \`cubic-bezier(.65,0,.35,1)\`: 0% opacity 0 at \`translateX(-130%) skewX(-12deg)\`; 18% opacity 1; 100% opacity 0 at \`translateX(330%) skewX(-12deg)\`. A soft white light band sweeps left→right across the whole stage on every look change.

---

## 13. Follow cursor

- Only on fine pointers (\`(hover: hover) and (pointer: fine)\`): add \`.deck.has-follow\` (which sets \`cursor:none\` on the stage and all its descendants; focus tags and the focus close button keep \`cursor:pointer\`). On touch devices the follow element is removed from the DOM.
- Markup: \`span.follow#follow\` (\`absolute; top:0; left:0; z-index:1700; pointer-events:none\`) › \`span.follow__in\` › \`<b class="f-drag">Drag</b><b class="f-view">View</b>\`.
- \`.follow__in\`: \`absolute; top:-40px; left:-40px; 80×80px; display:grid; place-items:center; border:1px dashed #000; border-radius:50%; background:rgba(255,255,255,.6); backdrop-filter:blur(6px)\` (+ \`-webkit-\`); resting \`opacity:0; transform:scale(.3)\`; \`transition: transform .6s var(--ease), opacity .35s, background-color .35s, color .35s\`. Both labels share \`grid-area:1/1\`, \`12px/16px\` uppercase, \`transition: opacity .25s\`; "View" starts at opacity 0.
- Tracking: on mouse \`pointermove\` (stage and focus stage) target = pointer relative to the stage rect. On first appearance snap to target and add \`.is-on\` (opacity 1, scale 1). Position follows with a lerp factor **0.18** per frame (1 with reduced motion) via \`translate3d\`, rAF loop stops when the remaining distance < 0.4px.
- States (recomputed on each move):
  - \`.is-view\` — hovering a model hit that is the front model (or any model in grid), not dragging, focus closed → solid black disc, white text, label swaps **Drag → View**.
  - \`.is-link\` — hovering a non-front model's hit, not dragging → solid black disc shrunk to \`scale(.2)\` (a small black dot), labels hidden.
  - \`.is-pin\` — focus open and hovering a tag or the close button → hidden.
  - Dragging (\`.deck.is-dragging\`) → solid black, white text "Drag", \`scale(.74)\`.
  - Any time focus is open, \`.follow__in\` is hidden (opacity 0).
  - \`pointerleave\` on the stage removes \`is-on\`, \`is-view\`, \`is-link\`.
- Default state over empty stage: translucent frosted white circle with dashed outline reading **DRAG**.

---

## 14. Dock (bottom controls)

- \`.dock\`: \`absolute; left:0; right:0; bottom:0; z-index:5; display:flex; align-items:flex-end; justify-content:space-between; padding:0 32px 32px; pointer-events:none\` (children auto); \`transition: opacity .7s var(--ease) .2s\`.
- **Left — \`.dock__now#now\`** (\`flex column; gap:8px; min-width:0; transition: opacity .4s\`):
  - Row \`.dock__count\` (\`flex; align-items:center; gap:12px\`): \`.cap\` counter **\`01 / 09\`** (\`#nowIdx\` / \`#nowTotal\`, total = padded 9) + **autoplay button** \`#auto\` (\`aria-label="Autoplay"\`, \`aria-pressed="true"\`): \`24×24px\` circle, \`1px dashed #000\`, centred icon 12×12 \`fill=currentColor\` on a 24-unit viewBox — pause = two bars \`M6.5 4.5h3.5v15H6.5z\` and \`M14 4.5h3.5v15H14z\`; play = triangle \`M7 4.5v15l12.5-7.5z\`. Pause shows when pressed=true, play when false. Click toggles autoplay.
  - \`.dock__name#nowName\`: initial **\`Somewhere Else\`** — \`32px/32px\`, weight 300, \`letter-spacing:-.05em\`, uppercase, nowrap. Swap animation (\`.is-swap\` on \`#now\`) **.8s var(--ease)**, \`from {opacity:0; filter:blur(4px); transform:translateY(16px)}\`.
- **Centre — \`ul.dock__pieces#pieces\`** (\`aria-label="Items in this fit"\`): \`absolute; left:50%; bottom:32px; translateX(-50%); flex; gap:8px; no list style; transition: opacity .4s\`. Three \`li\` (\`--i\` = 1..3), each a \`button.piece\` (\`data-p\`, \`aria-label="{name}, {price}"\`):
  - \`flex; align-items:center; gap:12px; padding:4px 16px 4px 4px; 1px dashed #000; radius 999px; white; text-align:left; transition: background-color .3s, color .3s\`.
  - Round thumb \`.piece__img\` \`48×48\`, \`border-radius:50%\`, \`overflow:hidden\`, background \`--studio\`, containing the sheet-cell span (§8.2).
  - Text column: \`.piece__name\` (\`max-width:136px\`, ellipsis, \`12px/16px\` uppercase, nowrap) and \`.piece__price\` (\`12px/16px\`, italic, tabular).
  - Hover (hover-capable only): black, white text, solid border, thumb zoom 1.32.
  - Entry animation (\`.is-in\` on the ul, restarted on each non-quiet look change, not on boot or with reduced motion): each li \`rise .9s var(--ease) backwards\`, delay \`--i × 70ms\`; \`rise\` = \`from {opacity:0; filter:blur(8px); transform:translateY(24px)}\`.
  - Click → \`openFocus()\` then highlight that item (\`setHot(p, scroll=true)\`).
- **Right — \`button.dock__shop#shop\`** (\`aria-label="Shop this fit"\`): \`inline-flex; align-items:center; gap:16px; margin-left:auto; transition: opacity .4s\`: \`.cap\` text **\`Shop this fit\`** + \`.dock__dot\` \`64×64\` black circle with white plus icon (24px, \`stroke-width 1.5\`, round caps, path \`M12 4v16M4 12h16\`). Dot \`transition: transform .6s var(--spring)\`; icon \`transition: transform .6s var(--ease)\`. Hover → dot \`scale(1.08)\`, plus rotates **90°**. Click → \`openFocus()\`.
- In grid view the pieces, shop button and now block fade to 0 (non-interactive). In focus the whole dock fades out (.35s).

## 15. Side controls

- **QR code** \`a.deck__qr\` (\`href="#"\`, \`aria-label="Nowhere code"\`): \`absolute; left:24px; top:calc(var(--bar-h) + 8px); z-index:30; 48×48\`; \`transition: opacity .4s, transform .5s var(--ease)\`; hover \`scale(1.06)\`. Contains \`svg#qr\` (\`viewBox="0 0 25 25"\`, \`shape-rendering="crispEdges"\`, aria-hidden) filling the box. Hidden on mobile.
  - **Generation** (decorative, deterministic): 25×25 module grid. Three finder patterns 7×7 at (0,0), (18,0), (0,18): fill the outer 1-module border plus the 3×3 core (x,y in 2..4), leaving the ring between empty. Exclusion zones (no random modules): \`x<8 && y<8\`, \`x>16 && y<8\`, \`x<8 && y>16\`. Then iterate \`y\` 0..24 outer, \`x\` 0..24 inner; outside the zones fill a module when \`rnd() > .52\`, where \`rnd\` is a Park–Miller LCG: \`seed = 7\`; each call \`seed = (seed × 16807) % 2147483647; return seed / 2147483647\`. Output a single \`<path fill="currentColor">\` whose \`d\` is \`M{x} {y}h1v1h-1z\` for every filled cell (finder cells first, then random cells).
- **Looks button** \`button.deck__looksbtn.pill#drawerBtn\` (\`aria-expanded\`, \`aria-controls="drawer"\`): text **\`Looks\`**; \`absolute; top:50%; left:24px\` (12px mobile); \`z-index:30; width:36px; min-height:0; padding:20px 0; writing-mode:vertical-rl; transform:translateY(-50%) rotate(180deg)\` (reads bottom→top); \`transition: background-color .3s, color .3s, opacity .4s\`. Toggles the drawer.
- **View toggle** \`div.deck__view\` (\`role="group"\`, \`aria-label="View"\`): \`absolute; top:50%; right:24px\` (12px mobile); \`z-index:30; flex column; overflow:hidden; 1px dashed #000; radius 999px; white; translateY(-50%); transition: opacity .4s\`. Two \`button.deck__vbtn\` (\`data-v="ring"\` **\`Ring\`**, pressed true; \`data-v="grid"\` **\`Grid\`**): \`width:36px; padding:16px 0\` (32px / 12px 0 on mobile), \`12px/16px\` uppercase, \`writing-mode:vertical-rl; transform:rotate(180deg)\`, \`transition: background-color .3s, color .3s\`; \`[aria-pressed="true"]\` → black with white text. Click → \`setGrid(v === 'grid')\`.

---

## 16. Grid view

- \`setGrid(on)\`: no-op if unchanged or while focus is open. \`stopAuto()\`. For every body compute a stagger ring index \`round(|wrapAngle((i − pos)·STEP)| / π × 4)\` (0 for the front model … 4 for the back) and set \`--d\` = that × **0.32s** when entering grid, × **0.24s** when leaving. Add \`.deck.is-anim\`, which gives models \`transition: transform 1.25s var(--morph) var(--d), opacity .8s var(--ease) var(--d), filter .8s var(--ease) var(--d)\`; remove \`.is-anim\` after **1700 ms** (0 with reduced motion). Toggle \`.deck.is-grid\`, update the toggle buttons' \`aria-pressed\` and the stage's \`aria-roledescription\`. Entering → \`layoutGrid()\`; leaving → reset cached opacity/filter, mark dirty, \`layoutRing()\` (models morph back onto the circle front-first).
- \`layoutGrid()\`: 3 rows × 3 columns in look order. \`top = mobile ? 72 : 80\`; \`rowH = (H − (mobile ? 104 : 96) − top) / 3\`; \`colW = W / 3\`; uniform scale \`s = min(rowH − 40, colW × 7/4 × 0.92) / modelH\`. For look \`i\`: \`x = colW × (i%3 + 0.5)\`, \`y = top + rowH × (floor(i/3) + 1) − 32\` (figure bottom). Same transform formula as the ring; opacity 1, no blur, z-index \`10 + row\`.
- **Labels**: one \`span.deck__label.cap\` per look with \`--i\`, text \`{01}&nbsp;&nbsp;{Name}\` (two non-breaking spaces). \`absolute; top:0; left:0; colour --muted; nowrap; opacity:0; transition: opacity .4s\`; the active label \`.is-on\` is black. Placed at \`translate3d(x, y + 12, 0) translateX(-50%)\` (centred 12px under each figure). In grid they fade in: \`opacity .8s var(--ease)\` with delay \`0.9s + i × 50ms\`.
- In grid: title and ring fade out, dock now/pieces/shop fade out, the follow cursor shows "View" on every model, clicking any model opens focus on it, arrow keys move by 1 (left/right) or 3 (up/down), autoplay is suspended. Ring layout is skipped while grid is on (the spring still updates \`pos\`).

---

## 17. Focus view (open look)

### 17.1 Layout

- \`.focus#focus\` (aria-hidden toggled): \`absolute; inset:0; z-index:40; visibility:hidden; pointer-events:none; transition: visibility 0s linear .95s\`. \`::before\` is a full studio-grey backdrop: \`opacity:0; transition: opacity .6s var(--ease) .15s\` (fade out when closing). Open (\`.deck.is-focus\`): visible, interactive, no visibility delay; backdrop opacity 1 over \`.45s\`.
- While focus is open the crowd, dock, now block, QR, Looks button and view toggle fade to 0 over \`.35s\` and become non-interactive.
- \`.focus__stage#focusStage\`: \`absolute; top:calc(var(--bar-h) + 16px); right:calc(var(--slip-room) + 24px)\` (= 408px, leaving room for the slip); \`bottom:96px; left:48px; display:flex; align-items:flex-end; justify-content:center; cursor:zoom-out\`.
- \`.focus__top\`: \`absolute; top:0; left:0; right:0; flex; align-items:flex-start; justify-content:space-between; gap:16px; padding: calc(var(--bar-h) + 16px) calc(var(--slip-room) + 8px) 0 48px\`; resting \`opacity:0; translateY(-10px)\`; when open \`opacity .8s .35s\` and \`transform 1s var(--ease) .35s\` to visible/none.
  - \`p.focus__cap\`: \`flex; gap:12px; margin:0; 40px/40px; weight 300; letter-spacing:-.05em; uppercase\` containing \`span#focusNum\` = **\`01.\`** (padded number + dot) and \`i#focusName\` = look name in italic.
  - \`button.focus__close#focusClose\` (\`aria-label="Close look"\`): \`48×48\` circle, \`1px dashed #000\`, white, ✕ icon 16px (\`stroke-width 1.6\`, round caps, \`M5 5l14 14M19 5L5 19\`); \`transition: transform .6s var(--ease)\`; hover rotates **90°**.
- \`p.focus__hint.cap\`: **\`Tap a dot to shop this item\`** — \`absolute; left:0; right:var(--slip-room); bottom:16px; text-align:center; opacity:0; pointer-events:none\`; when open fades in \`opacity 1s var(--ease) 1.1s\`. Hidden on mobile.

### 17.2 Opening — FLIP morph

\`openFocus()\` (no-op if already open): \`stopAuto()\`, clear hot, close the drawer if open. Take the active look and the **front model's** \`.model__fig\` (\`bodies[mod(round(goal), 9)]\`) as the source. Fill the number/name. Measure the focus stage rect; figure height \`h = max(160, min(rect.height, rect.width / (4/7)))\`. Create \`div.focus__model\` (\`position:relative; flex:none; cursor:default; transform-origin:0 100%; transition: transform .95s var(--ease)\`) with \`--model-h: h px\` and \`--foot\`, containing a \`.model__fig\` with the same shadow + image markup (no hit button) plus a \`div.tags\` layer. Append, set \`focusOpen\`, add \`.deck.is-focus\`, set aria-hidden false on focus and slip. Unless reduced motion: set \`transition:none\`, set transform to the FLIP inverse \`translate3d(src.left − dst.left px, src.bottom − dst.bottom px, 0) scale(src.height / dst.height)\` (bottom-left anchored because of \`transform-origin:0 100%\`), force reflow, restore the transition and clear the transform — the small ring figure grows smoothly into the big focus figure over .95s. Focus the close button (\`preventScroll\`).

### 17.3 Closing

\`closeFocus()\`: (unless reduced) set the focus model's transform to the FLIP from the **current** front figure (so it shrinks back to where the ring/grid figure is), clear \`focusOpen\`, remove \`.is-focus\`, set aria-hidden true, clear hot, remove the element after **950 ms** (0 reduced). If focus was inside the focus view or slip, move focus back to the stage. Triggers: close button, click on the focus stage outside the figure, \`Escape\`, any non-quiet look change, opening the drawer.

### 17.4 Shop dots (tags)

- \`div.tags\`: \`absolute; inset:0; transform:translateY(calc(var(--foot,0) * 100%))\` — shifted with the image so dots stay on the garments.
- One \`button.tag\` per item: \`data-p\` (1..3), inline \`left:{x}%; top:{y}%; --pi:{1..3}\`, \`aria-label="01: Ribbed Tank Top, $36"\`. \`absolute; display:grid; place-items:center; 48×48; margin:-24px 0 0 -24px\` (centred on the point).
  - \`span.dotnum\`: \`32×32\` black circle, white \`12px/16px\` tabular text **\`01\`/\`02\`/\`03\`**. Entry \`pop .9s var(--spring) backwards\` with delay \`pi × .11s + .6s\`, \`pop\` = \`from {opacity:0; transform:scale(0)}\`. \`transition: transform .5s cubic-bezier(.2,1.6,.4,1), background-color .25s, color .25s, box-shadow .4s\`. Hover / \`.is-hot\` → white fill, black text, \`box-shadow:0 0 0 1px #000\`, \`scale(1.15)\`.
  - \`span.tag__tip\` (pill tooltip): \`absolute; top:50%; left:calc(100% − 4px); flex; align-items:baseline; gap:12px; padding:8px 16px; nowrap; white; 1px dashed #000; radius 999px; opacity:0; pointer-events:none; transform-origin:0 50%; transform:translate(-8px,-50%) scale(.96); transition: opacity .35s, transform .6s var(--ease)\`. Content: \`<b>\` item name (\`12px/16px\` 400 uppercase) + \`<span>\` price (\`12px/16px\` italic tabular). Visible on hover / \`.is-hot\` / focus-visible → \`opacity:1; translateY(-50%)\`.
  - **Tip fitting** \`fitTip(tag)\` (run when a tag becomes hot): reset classes; if \`tag.right + tipWidth ≤ stage.right − 8\` keep it on the right; else if \`tag.left − tipWidth ≥ stage.left + 8\` add \`.is-flip\` (tip on the left: \`left:auto; right:calc(100% − 4px); transform-origin:100% 50%\`, hidden offset \`translate(8px,-50%) scale(.96)\`); else add \`.is-below\` (tip centred under the dot: \`top:calc(100% + 8px); left:50%; max-width:calc(100vw − 48px)\`, \`transform-origin:50% 0\`, hidden \`translate(calc(-50% + var(--dx)), -8px) scale(.96)\`, shown \`translate(calc(-50% + var(--dx)), 0)\`, name ellipsised) with \`--dx\` = horizontal nudge in px that clamps the tip's centre into \`[stage.left + 8 + half, stage.right − 8 − half]\`, \`half = min(tipWidth, stage.width − 16)/2\`.
- **Hot linking** \`setHot(p, scroll)\`: removes \`.is-hot\` from everything, then (p ≠ 0) fits and marks tag \`p\` hot and marks receipt line \`p\` hot; with \`scroll\` the line is \`scrollIntoView({block:'nearest', behavior: 'smooth'})\` (\`'auto'\` reduced). Triggered by: mouse \`pointerover\` on a tag, \`focusin\` on a tag, clicking a tag (with scroll), mouse \`pointerover\` on a receipt line, clicking a dock piece (with scroll); \`pointerleave\` from the receipt list clears it; opening/closing focus clears it.
- Clicks inside the focus stage: on a tag → hot (with scroll); anywhere outside \`.model__fig\` → close focus; on the figure itself → nothing.

---

## 18. The slip (receipt drawer)

### 18.1 Shape and print animation

- \`aside.slip#slip\` (\`aria-label="In this fit"\`, aria-hidden toggled): \`absolute; top:0; right:var(--slip-r)\` (24px); \`z-index:70; flex column; width:336px; max-height:calc(100% − 32px); padding-bottom:8px; background:#fff\`; hidden: \`visibility:hidden; opacity:0; transition: opacity .35s, visibility 0s .35s\`.
- **Zig-zag torn bottom edge** via mask (and \`-webkit-mask\`): \`conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 0 0 / 16px 100%\` — repeating 16px-wide tiles whose bottom forms a row of 8px-deep triangular teeth, like a till receipt.
- Open (\`.deck.is-focus .slip\`): visible, opacity 1, no transition, \`animation: print 1.3s steps(18, end) .3s both\` with \`print\` = \`translateY(-100%) → none\` — the receipt is fed down from the very top edge of the screen in 18 discrete stepped jerks, like a thermal printer.
- It hangs from the top of the viewport and overlays the status bar's right side (z 70 > 60).

### 18.2 Header

\`.slip__head\`: \`flex column; align-items:center; gap:4px; margin:0 24px; padding:32px 0 16px; text-align:center; border-bottom:1px dashed #000\`.
- \`.slip__logo\`: **\`Nowhere\`**\`<i>®</i>\` — \`40px/40px\`, weight 300, \`-.05em\`, uppercase, \`margin-bottom:8px\`; ® \`12px\`, tracking 0, \`vertical-align:top\`, normal style.
- \`.cap\` **\`Vol. 01 · Till 0004 · Lisbon\`**
- \`.cap#slipLook\` **\`Look 01 — Somewhere Else\`** (updates to \`Look {pad n} — {name}\`).

### 18.3 Lines

- \`ul.slip__lines#lines\` (\`role="list"\`): \`flex:1 1 auto; min-height:0; margin:0; padding:0 24px; list-style:none; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin\`.
- Each \`li.line\` (\`data-p\` 1..3; \`.is-added\` when in bag): \`position:relative; display:grid; grid-template-columns:24px minmax(0,1fr) auto; grid-template-areas:"n name price" "n kind add"; align-items:center; gap:4px 8px; padding:12px 0; border-bottom:1px dashed #000\`.
  - \`::before\` content \`"0" attr(data-p)\` → **\`01\`** in area \`n\`, \`align-self:start\`, \`12px/16px\` tabular.
  - \`::after\` hot underline: \`absolute; left:0; right:0; bottom:-1px; height:1px; black; transform-origin:0 50%; scaleX(0); transition: transform .9s var(--ease)\`; \`.is-hot\` → \`scaleX(1)\` (a solid line draws left→right over the dashed border).
  - \`.line__name\` (area name) item name \`12px/16px\` uppercase; \`.line__price\` (area price) right-aligned tabular money; \`.line__kind.cap\` (area kind) muted kind (\`Top\`, \`Outerwear\`…).
  - \`button.line__add\` (area add, \`justify-self:end\`, \`aria-expanded\`, \`aria-label="Add to bag: {name}"\` or \`"In bag: {name}"\`): \`height:24px; padding:0 8px; 1px dashed #000; radius 999px; 12px/16px uppercase; transition: background-color .3s, color .3s\`. Its label comes from \`::after\`: **\`Add\`**; while the picker is open (\`.line.is-picking\`) **\`Close\`**; when added (\`.line.is-added\`) **\`In bag\`** with black fill, white text, solid border, \`cursor:default\`.
  - \`div.pick\` (hidden by default; \`grid-column:1/-1; flex column; gap:8px; padding-top:8px; animation: drop .7s var(--ease)\`, \`drop\` = \`from {opacity:0; translateY(-8px)}\`):
    - \`div.pick__sizes\` (\`role="group"\`, \`aria-label="Size"\`, \`flex; wrap; gap:8px\`): one \`button.size\` per size (\`data-s\`, \`aria-pressed\`): \`min-width:40px; min-height:28px; padding:0 12px; 1px dashed #000; radius 999px; 12px/16px uppercase; transition: background-color .3s, color .3s, transform .45s var(--spring)\`; pressed → black/white/solid; \`:active\` → \`scale(.94)\`.
    - \`button.pick__ok\` **\`Add to bag\`**: full width, \`min-height:32px\`, black, white \`12px/16px\` uppercase.

### 18.4 Bundle / totals

\`.slip__bundle\`: \`flex column; gap:12px; padding:16px 24px\`.
- \`p.slip__msg#msg\` (\`role="status"\`, polite): \`12px/16px\`, margin 0, hidden when empty.
- \`dl.sum\` (\`flex column; gap:4px; margin:0\`), rows are \`div\`s with \`flex; align-items:baseline; justify-content:space-between; gap:16px\`; \`dt\`/\`dd\` margin 0 tabular:
  - \`.cap\` **\`Subtotal\`** / \`#sumSub\`
  - \`.cap\` **\`Whole fit −10%\`** / \`#sumOff\` (e.g. \`−$14.20\`)
  - \`.sum__total\`: **\`Total\`** / \`#sumTotal\` — \`margin-top:8px; padding-top:12px; border-top:1px dashed #000; 40px/40px; weight 300; -.05em; uppercase\`.
- \`button.slip__cta#cta\`: \`flex; centred; gap:12px; width:100%; min-height:48px; black; white; 12px/16px uppercase; transition: background-color .45s, color .45s\`. Content: **\`Add whole fit to bag\`** (\`.t-add\`), hidden **\`Whole fit in your bag\`** (\`.t-done\`), and an arrow SVG (22×12 on viewBox 26×14, stroke 1.5, round caps/joins, \`M1 7h24M19 1l6 6-6 6\`) with \`transition: transform .5s cubic-bezier(.2,1.6,.4,1)\`, hover \`translateX(4px)\`. When \`.slip.is-complete\` (every item of the look in bag): white background, black text, \`box-shadow: inset 0 0 0 1px #000\`, \`.t-add\` and arrow hidden, \`.t-done\` shown.

### 18.5 Footer

\`.slip__foot\` (aria-hidden): \`flex column; align-items:center; gap:8px; padding:8px 24px 24px\`:
- \`.slip__code\` fake barcode: \`width:100%; height:40px; background: repeating-linear-gradient(90deg, #000 0 2px, transparent 2px 4px, #000 4px 5px, transparent 5px 8px, #000 8px 11px, transparent 11px 12px, #000 12px 13px, transparent 13px 17px)\` (17px repeating bar pattern).
- \`.cap\` **\`Thanks for going nowhere.\`**

### 18.6 Bag / receipt logic

- Cart state per look per item: \`{added:false, size: sizes[1] if more than one size else sizes[0], touched: sizes.length === 1}\` — clothes default to **M**, shoes to **41**, accessories to **One size**; only one-size items count as "touched" (size confirmed) by default. State persists per look while browsing; \`bagCount\` is global.
- \`renderSlip()\` (on every active change): header look line, rebuild the three lines (keeping \`.is-added\`), pickers closed, sizes pressed per state; subtotal = sum of prices, off = \`'−' + money(sub × .1)\`, total = \`money(sub × .9)\`; clear message; toggle \`.is-complete\`.
- Clicks in the lines list (each calls \`stopAuto()\`):
  - **Add** button: if already added → nothing. If one size → add immediately. Otherwise toggle the picker (\`.is-picking\`, \`aria-expanded\`).
  - **Size** button: set that size, mark touched, update \`aria-pressed\` (does not add).
  - **Add to bag** (pick__ok): mark touched, add.
- \`addToBag(ks)\`: mark each added, set \`.is-added\`, remove \`.is-picking\`, hide picker, update aria-label to \`In bag: …\`; \`bagCount += ks.length\`; every \`[data-tally]\` shows the count and re-triggers \`.bump\`; toast **\`Fit added to your bag.\`** if more than one item was added at once, else **\`Item added to your bag.\`**; toggle \`.is-complete\`.
- **CTA** ("Add whole fit to bag"): if all added → nothing. \`stopAuto()\`. Among not-yet-added items, add every touched one at once (one toast); for the untouched ones open their pickers (\`.is-picking\`, visible) — on mobile only the first one — and set the message **\`Choose size for: {Name A}, {Name B}\`** (comma-separated item names). The user then picks sizes / presses Add to bag per line (or presses the CTA again after picking sizes).
- The discount line is informational ("whole fit −10%"); the total always shows the 10%-off price of the full fit.

### 18.7 Toast

\`div.toast#toast\` (\`role="status"\`, polite, outside main): \`position:fixed; left:50%; bottom:24px; z-index:2000; padding:12px 20px; radius 999px; black; white; 12px/16px uppercase; opacity:0; pointer-events:none; transform:translate(-50%,16px); transition: opacity .25s, transform .5s var(--spring)\`; \`.is-on\` → opacity 1, \`translate(-50%,0)\`. Shown for **2500 ms** (timer restarts on each toast).

---

## 19. Looks drawer

- \`div.drawer#drawer\` (aria-hidden toggled): \`absolute; top:0; bottom:0; left:0; z-index:80; flex column; width:min(560px,100%); padding:24px 32px 32px\` (16px 16px 24px mobile); \`overflow-y:auto; overscroll-behavior:contain; background:#fff; border-right:1px solid #000; visibility:hidden; transform:translateX(-101%); box-shadow:0 0 0 200vmax rgba(0,0,0,0)\`; closing \`transition: transform .8s var(--ease), box-shadow .6s, visibility 0s .8s\`.
- Open (\`.deck.is-drawer\`): visible, \`transform:none\`, \`box-shadow:0 0 0 200vmax rgba(0,0,0,.14)\` (huge spread shadow dims the rest of the page 14%), \`transition: transform 1s var(--ease), box-shadow .6s\`.
- \`.drawer__top\` (\`flex; space-between; centred; min-height:40px\`): \`.cap\` **\`Looks · Vol. 01\`** + \`button.pill#drawerClose\` **\`Close\`**.
- \`ol.drawer__list#drawerList\` (\`margin:32px 0 auto; padding:0; no list style\`), nine \`li\` (\`--i\` = index 0..8), each \`button.drawer__item\` (\`data-i\`): \`display:grid; grid-template-columns:32px minmax(0,1fr) auto; align-items:baseline; gap:16px; width:100%; padding:16px 0; border-top:1px dashed #000; text-align:left\`; the last item also has a dashed bottom border. Content:
  - \`.cap\` padded number \`01\`
  - \`.drawer__name\` look name — \`40px/40px\` (32px mobile), weight 300, \`-.05em\`, uppercase, nowrap, ellipsis, \`transition: transform .7s var(--ease)\`; current (\`aria-current="true"\`) → italic; hover → italic + \`translateX(8px)\`.
  - \`.drawer__meta.cap\` — muted, italic, **not uppercase** (\`text-transform:none\` overrides \`.cap\`): \`{3} pieces · {subtotal}\`, e.g. **\`3 pieces · $142\`**, \`3 pieces · $324\`, \`3 pieces · $274\`, \`3 pieces · $284\`, \`3 pieces · $358\`, \`3 pieces · $400\`, \`3 pieces · $296\`, \`3 pieces · $206\`, \`3 pieces · $294\`. On mobile the grid is \`24px minmax(0,1fr)\` and the meta wraps to column 2 on its own row.
  - When the drawer opens, each li plays \`rise 1s var(--ease) backwards\` with delay \`.12s + i × 50ms\`.
- \`nav.drawer__nav\` (\`aria-label="Main"\`, \`flex; wrap; gap:8px; margin-top:32px\`): four \`a.pill href="#"\` — **\`Vol. 01\`**, **\`Places\`**, **\`Letters\`**, **\`Postcards\`**.
- While the drawer is open the QR code and dock now block fade out.
- \`setDrawer(open)\`: toggle class, aria-hidden, \`aria-expanded\` on the Looks button. On open: \`stopAuto()\`, close focus if open, focus the active drawer item. On close, if focus was inside the drawer, return it to the Looks button. Clicking an item → \`jumpTo(i)\` (shortest rotation) and close. Close button / Looks button toggle / \`Escape\` close it.

---

## 20. z-order summary

| layer | z-index |
|---|---|
| loop ring, loop title (inside stage) | 0 |
| crowd (models inside: \`round(depth×1000)+10\`, i.e. 10…1010 in ring; \`10+row\` in grid) | 1 |
| grid labels | 2 |
| dock | 5 |
| QR, Looks button, view toggle | 30 |
| focus view | 40 |
| status bar | 60 |
| slip (receipt) | 70 |
| drawer | 80 |
| glint overlay (stage is not a stacking context, so it competes at deck level) | 1550 |
| follow cursor | 1700 |
| toast (fixed) | 2000 |

---

## 21. Responsive rules

- **≤1199px**: dock name \`24px/24px\`; dock pieces show thumbnails only (text hidden, padding 4px — round 48px chips).
- **≤809px (mobile; JS uses \`innerWidth < 810\`)**:
  - \`--bar-h: 64px\`; bar gap 8px, padding 0 16px; battery, "Low signal" and QR hidden; bag pill compact.
  - Deck \`min-height:560px\`; Looks button \`left:12px\`; view toggle \`right:12px\`, buttons 32px wide / padding 12px 0.
  - Dock padding \`0 16px 24px\`; name \`16px/16px\`, \`letter-spacing:-.02em\`; pieces raised to \`bottom:96px\` (above the name/shop row), thumbs 40px; "Shop this fit" label hidden; dot 56px.
  - Ring maths: bottomPad 168, \`ry\` factor .34, \`rx = min(W×.30, ry×1.15)\`, front height 19% of H, dragPx min 90, swipe = exactly one look.
  - Grid: top 72, bottom reserve 104.
  - Focus: stage \`top: calc(var(--bar-h) + 48px); right:16px; bottom:calc(46svh + 16px); left:16px\` (figure in the upper half); top bar padding \`calc(var(--bar-h) + 8px) 16px 0\`; caption \`32px/32px\`; hint hidden.
  - Slip becomes a bottom sheet: \`inset:auto 16px 0; width:auto; max-height:46svh\`, animation \`print-up\` (\`translateY(100%) → none\`, same 1.3s steps(18)) — it prints **up** from the bottom; head, foot and the Subtotal/−10% rows are hidden; total \`32px/32px\`, no top margin. CTA opens only the first missing size picker.
  - Drawer padding \`16px 16px 24px\`, names 32px.
- Image \`sizes\`: 240px on mobile, 360px otherwise.

## 22. Reduced motion (\`prefers-reduced-motion: reduce\`)

- CSS: \`*, *::before, *::after { animation:none !important; transition:none !important }\`.
- JS: \`pos\` starts at 0 (no intro spin), spring snaps instantly, autoplay off by default, no glint/name-swap/pieces animation restarts, follow cursor lerp 1 (no lag), no FLIP transforms, focus model removed immediately on close, grid \`is-anim\` removed immediately, line scroll \`auto\`.

## 23. Boot sequence

1. Build the nine model elements into \`#crowd\`, the nine drawer items, the nine grid labels.
2. Draw the QR; start the clock.
3. Observe the stage with a ResizeObserver (\`measure\`) and an IntersectionObserver; listen for \`visibilitychange\`.
4. \`#nowTotal\` = \`09\`; \`measure()\`; \`setActive(0, quiet=true)\` (renders slip and pieces without animation, no glint); \`setAutoplay(autoplay)\`; \`kick()\` — the ring springs from −1.15 to 0, the nine figures swinging around the ellipse until **Somewhere Else** stands at the front-bottom.

---

## 24. Acceptance checklist

- [ ] Single HTML file; Inter Tight (300/400 roman + 300 italic) and Instrument Serif 400 are embedded as woff2 base64 data URIs; no external CSS/JS/fonts.
- [ ] Colours exactly \`#ececec\` / \`#fff\` / \`#000\` / \`#6f6f6f\`; the three named curves \`--ease (.16,1,.3,1)\`, \`--spring (.34,1.56,.64,1)\`, \`--morph (.7,0,.15,1)\` exist and are used where specified.
- [ ] Every image URL is \`https://images.higgs.ai/?default=1&output=webp&url={encodeURIComponent(CDN+file)}&w={w}&q=85\` with the CDN base \`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/\`; nine CUTS at 914/571 with srcset; three SHEETS at 600.
- [ ] Item thumbnails crop the correct sheet cell: sheet = floor((n−1)/3), row = (n−1)%3, column = item index; \`background-size:300% 300%\`, positions in 50% steps, scale 1.18 (1.32 on hover).
- [ ] Status bar: live clock (initial 06:00), 4 grey signal bars + "Low signal", centred "NOWHERE®", battery 12%, "Bag (0)" pill.
- [ ] Nine models stand upright on an ellipse centred at (W/2, topPad + (H−topPad−bottomPad)/2 + 6); \`ry\` = 37% (34% mobile) of the inner height; \`rx = min(W·.28, ry·1.7)\` (mobile \`min(W·.3, ry·1.15)\`); depth \`(1+cos a)/2\`; scale \`front·(.5+.5·depth)·(1+.14·near)\` with front = 25.5% (19% mobile) of H; feet offset \`+modelH·s·.08\`; blur \`max(0,(1−depth)·2.2−.3)\`; z \`round(depth·1000)+10\`; off-screen culling.
- [ ] Cut-outs shifted down by their \`foot\` fraction; soft three-layer contact shadow under every figure.
- [ ] Serif title "Stay out / of the loop" + "Vol. 01 — Nine looks" sits at \`cy − frontH/2 − 6\`, between the nearest head and the farthest feet, behind the models; faint dashed ellipse (rgba(0,0,0,.14)) exactly 2rx × 2ry at cy; both fade out (title also scales .94) in grid and focus.
- [ ] Spring: stiffness 95, damping 2√95, 3 substeps, dt ≤ 34 ms, settle at 5e-4; intro spin from −1.15.
- [ ] Drag thresholds (8px horizontal / 10px vertical abandonment, 1.2 ratio), dragPx = max(120 (90), .3W), fling rule (v·160/dragPx, ±1 on |v|>.3, clamp ±2; mobile one step on >30px or |v|>.3); 60 ms click suppression after drag.
- [ ] Horizontal wheel accumulates to 45 and locks 520 ms; arrows rotate; grid up/down jumps 3; Enter opens; Escape closes focus then drawer.
- [ ] Autoplay advances every 5 s under the listed conditions; any manual interaction turns it off; play/pause icon button toggles it.
- [ ] Glint: soft-light white band sweeping left→right in 1.5s on every look change; dock name blur-rises in; item pills rise in staggered 70 ms.
- [ ] Follow cursor (fine pointers only): 80px frosted dashed circle "DRAG", lerp .18; black "VIEW" on the front model (and all models in grid); tiny black dot on other models; black scale .74 while dragging; hidden in focus.
- [ ] Clicking a side model rotates it to the front; clicking the front model, "Shop this fit", a dock piece or pressing Enter opens focus.
- [ ] Grid: 3×3 morph with \`--morph\` 1.25s and ring-distance stagger (.32s in / .24s out), labels "01  Name" fading in after .9s + i·50ms, hover dims others to .35.
- [ ] Focus: FLIP from the ring/grid figure (transform-origin bottom-left, .95s ease) into a big figure; caption "01. *Name*", rotating ✕ close, hint "Tap a dot to shop this item"; three black numbered dots popping in (.6s + k·.11s) at the tabulated positions; pill tooltips that flip left or drop below to stay inside the stage; hover/focus/click links dots and receipt lines.
- [ ] Slip: 336px white receipt with zig-zag mask bottom, printed down from the top in 18 steps (up from the bottom on mobile), header "NOWHERE® / Vol. 01 · Till 0004 · Lisbon / Look 01 — Somewhere Else", three lines with 01/02/03, name, price, kind and Add/Close/In bag pill, size picker (default M / 41 / One size), Subtotal / Whole fit −10% / Total, CTA "Add whole fit to bag" → "Whole fit in your bag", barcode and "Thanks for going nowhere."
- [ ] Bag logic: one-size items add instantly; others require a size confirmation; CTA adds confirmed items and opens pickers + "Choose size for: …" for the rest; bag tally updates and springs; toasts "Item added to your bag." / "Fit added to your bag." for 2.5 s.
- [ ] Drawer: 560px white panel sliding from the left with 14% page dim, "Looks · Vol. 01" + Close, nine 40px uppercase names with "3 pieces · $…" meta (current italic, hover italic + 8px shift), nav pills Vol. 01 / Places / Letters / Postcards; clicking a look rotates the ring the shortest way.
- [ ] Decorative 25×25 QR from the seeded LCG (seed 7, ×16807 mod 2³¹−1, threshold .52) with three finder squares, top-left under the bar (hidden on mobile).
- [ ] Vertical "Looks" pill on the left and "Ring | Grid" vertical toggle on the right, both reading bottom→top.
- [ ] All responsive breakpoints (1199 / 809) and the reduced-motion behaviour match §21–22; no horizontal scroll at phone width.`;

export const HIVEN_HONEY_PROMPT = `# HIVEN Raw Honey: four-scene pinned-product story (recreation brief)

Build a single-page, full-screen product story for a fictional raw-honey brand, **HIVEN**. One honey jar stays on screen the whole time while four scenes change around it: a misty lake hero, an ingredients ring, a hand presenting the jar beside three benefits, and a dark kitchen with the jar on a wooden pedestal. The page never scrolls natively. Each wheel flick, swipe or arrow key plays **one complete, time-based transition** to the next scene, with soft, fast-start, long-settle curves. The feel is calm, warm and premium, like a high-end skincare site.

Everything below is exact. Use these asset URLs as given, never re-hosted.

---

## 1. Assets (use exactly these links)

All images load through the Higgsfield image proxy. All of them send \`Access-Control-Allow-Origin: *\`, which the cutout step needs.

| Role | URL | Native size | How it is used |
|---|---|---|---|
| Hero plate (still) | \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_060932_bb1e06e4-8bd5-45a0-b4a4-24854cffb528.png&w=2048&q=85\` | 1024×688 source | Warm off-white haze over still pale water, with a dark basalt rock centred. Shown under the video and before it starts. |
| Hero water video | \`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261123_070127_46bf2fe6-4037-462d-aa6a-55d52b357a2d.mp4\` | 1168×784, 24 fps, 5.04 s, H.264, no audio | Same framing as the plate (pixel-aligned). Water ripples and mist drift while the rock stays fixed. The first and last frames equal the plate. Two copies of it are used for a crossfade loop. |
| Final scene plate | \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_060933_bddedf90-ba56-477b-9c32-901bc025bdb0.png&w=2048&q=85\` | 1024×688 source | Dark terracotta kitchen at dusk: an empty round wooden pedestal centred on a terracotta table, a light beam from the right, dried wheat in a clay vase at the right edge and a small potted plant in a bowl at the left. |
| Jar cutout | \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_061027_50e61758-34cf-4e20-b115-380d40ae9a87.png&w=1024&q=85\` | 1024×1024, transparent | Squat clear glass jar of amber honey with a light wood lid. Its cream label reads HIVEN / RAW HONEY, with a line bee icon and PURE / NATURAL / REAL. Crop rectangle (x, y, w, h) = **214, 158, 592, 680**. |
| Hand cutout | \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_061028_dd300bd1-4172-4809-abac-c1b9e7660381.png&w=1024&q=85\` | 1024×688, transparent | A slim female hand and bare forearm entering from the left, palm open and flat, facing up. Crop rectangle = **0, 240, 858, 262**. |
| Sheet 1 (2×2) | \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_060932_f7a02a74-f897-4398-b9ab-96ef9898e8bc.png&w=1024&q=85\` | 1024×1024 | Macro photos on cream: top-left acacia blossoms, top-right lavender, bottom-left honeycomb, bottom-right bee pollen. |
| Sheet 2 (2×2) | \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_060932_90850cb3-1ec6-4622-b548-a8ca88dd30f0.png&w=1024&q=85\` | 1024×1024 | Top-left propolis resin chunks, top-right a honey drop falling from a spoon, bottom-left glossy honeycomb cells, bottom-right a ribbon of honey folding on itself. |

**Sheet crops.** Every round photo is an \`<i>\` filling its circle, with \`background-size: 204.8% 204.8%\` and \`background-repeat: no-repeat\`. The quadrant positions are:
- top-left: \`1.15% 1.15%\`
- top-right: \`98.85% 1.15%\`
- bottom-left: \`1.15% 98.85%\`
- bottom-right: \`98.85% 98.85%\`

Together these show a 500 px window inside each 512 px quadrant, offset 6 px, which hides the thin gaps between quadrants.

**Cutout clean-up, done in the browser before the intro starts.**
1. Load each cutout as an \`Image\` with \`crossOrigin = 'anonymous'\`.
2. Draw only its crop rectangle onto a canvas of the crop size.
3. Erode the alpha channel twice with a 4-neighbour minimum filter (2 px in total).
4. Feather it once. Each pixel's new alpha is (4 × own alpha + the 4 neighbours' alphas) ÷ the number of samples.
5. Export the canvas to a WebP blob at quality 0.92 and set it as the \`<img>\` src.

This removes the background remover's pale halo. The jar ends up 592×680 (aspect ratio \`JAR_R = 680/592\`) and the hand 858×262 (\`HAND_R = 262/858\`). If anything fails, fall back to the raw URL.

---

## 2. Fonts

- **Outfit** (Google Fonts, variable, weight 100–900). Used for the nav, ingredient names and lines, body copy and the button. Weights used: 400 and 500.
- **Playfair Display** (Google Fonts, variable, weight 400–900). Used for the giant wordmark (400), benefit titles (500) and the tagline (400).

Load the latin subsets with \`font-display: swap\`, for example \`https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Playfair+Display:wght@400;500&display=swap\`. Body text uses \`-webkit-font-smoothing: antialiased\`.

---

## 3. Head and colour tokens

- Title: \`Hiven — Raw Honey\`, \`lang="en"\`, standard viewport meta.
- Add \`<link rel="preconnect" href="https://images.higgs.ai" crossorigin>\`.

| Token | Value | Use |
|---|---|---|
| \`--bg\` | \`#FAF4EC\` | Page cream, ingredients background, chip ring fill |
| hero background | \`#FBF4E9\` | Hero layer fill: the exact colour of the plate's top haze, so the intro rise shows no seam |
| \`--bg3\` | \`#F2E6D3\` | Benefits panel |
| \`--accent\` | \`#C79A67\` | Reserved honey accent |
| \`--ink\` | \`#2A2118\` | Nav and headings |
| secondary text | \`#4a3d30\` | Ingredient benefit lines and benefit paragraphs |
| \`--mark\` | \`#EDE3D4\` | Giant wordmark, very pale |
| \`--dark\` | \`#2B1F14\` | Final scene fill |
| light text | \`#F6EEE2\` | Nav over the dark scene, tagline, button border (at 70% alpha), button hover fill |
| hairlines | \`rgba(42,33,24,.18)\` on chips, \`rgba(42,33,24,.16)\` on benefit thumbnails | 1 px ring around each round photo |

\`html\` and \`body\` both get \`height: 100%\`, \`overflow: hidden\`, \`overscroll-behavior: none\`, background \`--bg\`, colour \`--ink\`, font Outfit. \`box-sizing: border-box\` and zero margin and padding everywhere. Images are \`display: block; height: auto\`, not selectable and not draggable.

---

## 4. Scaling system (two units, recomputed on every resize)

The design frame is **1440×900**. Read \`vw = innerWidth\` and \`vh =\` the stage's \`clientHeight\` (100svh).

- **Plate unit \`s\` = max(vw/1440, vh/900).** This is a cover fit. A \`.frame\` box of 1440s × 900s is centred in the viewport at \`left = fl = (vw − 1440s)/2\` and \`top = ft = (vh − 900s)/2\`. Both background plates sit inside it. \`F(x, y, w)\` maps frame coordinates to the screen: \`{x: fl + x·s, y: ft + y·s, w: w·s}\`.
- **UI unit \`c\` = min(vw/1440, vh/900).** This is a contain fit, with offsets \`ul = (vw − 1440c)/2\` and \`ut = (vh − 900c)/2\`. \`U(x, y, w)\` maps the same way. All UI (chips, rows, CTA) and the jar's middle positions use \`U\`.
- **Portrait mode** applies when \`vw/vh < 0.9\`. It has its own layout (section 8).

Write \`--s\`, \`--c\`, \`--fl\` and \`--ft\` as CSS variables, in px.

**Plate placement inside \`.frame\`:**
- Hero image and both hero videos: \`position: absolute; width: 102.78%; left: −0.14%; top: −5.22%\`. This centres the rock exactly at frame x = 720. The videos also get \`aspect-ratio: 1168/784\` and start at opacity 0.
- Scene image: \`width: 100%; left: 0; top: −3.75%\`.

**Jar keyframes**, positioned by bottom-centre point (x, y) and width w:

| Key | Desktop / landscape | Meaning |
|---|---|---|
| K0 | \`F(720, 490, 290)\` | Standing on the flat top of the rock (portrait: w capped at 0.48·vw) |
| K1 | \`U(720, 1012, 466)\`, then y += dy (see chips) | Enlarged and cropped by the bottom edge: its top sits at about 477c |
| K2 | \`U(465, 640, 300)\`, then x is recomputed from the hand | In the palm |
| K4 | \`F(720, 697, 183)\` | On the wooden pedestal |

The jar \`<img>\` is given a fixed CSS width \`W\` = the largest keyframe width. It is drawn with \`transform: translate3d(x − W/2, y − W·JAR_R + introOffset, 0) scale(w/W)\` and \`transform-origin: 50% 100%\`. It also gets \`filter: drop-shadow(0 18px 24px rgba(42,33,24,.18))\`, \`z-index: 5\`, and \`will-change: transform\`.

---

## 5. Layers and DOM (in order, all inside a fixed 100svh stage with \`overflow: hidden\`)

1. **Nav**: \`position: fixed\`, z-index 20, a flex row with \`justify-content: space-between\` and padding \`28c 42c 0\`. Font size \`max(12px, 17c)\`, Outfit 400, letter-spacing .01em, colour \`--ink\`, with a 0.5 s colour transition. Five plain text links: **Home, Products, About, Reviews, Contact**. Each link has \`padding: 6px 2px\`. On hover, a 1 px underline in \`currentColor\` grows from the left (\`scaleX\` 0 → 1 over .35 s). The nav gets class \`light\` (colour \`#F6EEE2\`) once the dark scene covers more than 96% of the screen. There is no logo and no button. Links jump to scenes: Home → 0, Products → 1, About → 2, Reviews → 2, Contact → 3.
2. **Hero layer**, fill \`#FBF4E9\`. It holds the \`.frame\` (plate, then video A, then video B) and the \`<h1>\` wordmark.
   - **Wordmark:** the word **HIVEN** in Playfair Display 400, colour \`#EDE3D4\`, line-height 1, letter-spacing −.01em, centred, never wrapped or split.
   - **Wordmark size:** set the font size so the rendered word measures \`min(960s, 0.9·vw)\` wide on desktop, or \`0.9·vw\` in portrait. Measure it with a \`Range\` around the text node.
   - **Wordmark position:** its cap height is 0.708 em, and the visible cap top sits 0.2 em below the element top. Put the cap centre at \`jarTop + 0.25·jarHeight\`, using the jar at K0, so the word runs behind the upper quarter of the jar. If the cap top would come within 12 px of the nav's bottom edge, move it down to stay 12 px clear.
3. **Ingredients layer**, transparent, \`pointer-events: none\`. It holds five \`.chip\` elements, each placed by its circle centre with \`transform: translate(−50%, −chip/2)\`.
   - **Circle:** a \`--chip\` diameter disc with a 1 px hairline ring, 4% inner padding and a \`--bg\` fill, holding the round sheet crop.
   - **Under each circle:** the name in Outfit 500 at \`--cn\`, with a margin-top of 0.2·chip and no wrapping. Then a one-line benefit in \`#4a3d30\` at \`--cs\`, line-height 1.3, max-width 2.3·chip.
   - **Contents, in DOM order:**
     - **Wild Acacia** / Floral & light (sheet 1, top-left)
     - **Lavender** / Calms and soothes (sheet 1, top-right)
     - **Honeycomb** / Seals in the flavor (sheet 1, bottom-left)
     - **Bee Pollen** / Protein & Zinc (sheet 1, bottom-right)
     - **Bee Resin** / Supports your defences (sheet 2, top-left)
4. **Benefits layer**: a full-screen panel filled \`#F2E6D3\`, resting at \`translateY(100%)\`. It holds \`.rows\`, three \`.row\` elements.
   - **Thumbnail:** a \`--rt\` disc with a 1 px hairline ring, 4% padding and a \`--bg3\` fill, holding a sheet crop.
   - **Text block:** an \`<h3>\` in Playfair Display 500 at \`--rh\`, line-height 1.2, then a \`<p>\` in Outfit at \`--rp\`, line-height 1.45, colour \`#4a3d30\`, margin-top .25em, max-width \`--rw\`.
   - **Spacing:** the gap between thumbnail and text is 0.28·rt. Rows are \`--rg\` apart.
   - **Rows, in order:**
     - **Clean Energy**: "Natural sugars give steady energy that lasts all through the day." (sheet 2, top-right)
     - **Soothes Throat**: "One warm spoonful coats and calms a dry, tired throat." (sheet 2, bottom-left)
     - **Raw & Unfiltered**: "Never heated or filtered, so each enzyme and pollen grain is kept." (sheet 2, bottom-right)
5. **Scene layer**, filled \`#2B1F14\`, resting at \`translateY(100%)\`. It holds the \`.frame\` with the scene plate and a centred \`.cta\` column in \`#F6EEE2\`.
   - **Tagline:** an \`<h2>\` reading **FROM THE HIVE,** / **STRAIGHT TO YOU.** on two lines (a \`<br>\`). Playfair Display 400 at \`--th\`, letter-spacing .2em, line-height 1.3.
   - **Button:** below it, a pill link **Discover** with a 1 px \`rgba(246,238,226,.7)\` border, radius 999 px, padding .7em 2.2em, font size \`--tf\`, letter-spacing .04em, and margin-top \`--tb\`. On hover, the fill turns \`#F6EEE2\` and the text \`#2B1F14\` (.3 s). It returns to scene 0.
6. **Jar** \`<img>\` (z 5), followed by the **hand** \`<img>\` (z 6, \`transform-origin: 0 0\`). The hand is deliberately drawn **in front of** the jar, so its palm and fingers cover the jar's base.

---

## 6. Desktop / landscape measurements (UI unit c)

**Chips.** The circle diameter is \`max(44px, 116c)\`. The name is \`max(12px, 21c)\` and the benefit line \`max(11px, 17.5c)\`. Circle centres in UI-box coordinates:

| Chip | Position (x, y) |
|---|---|
| Acacia | (230, 421) |
| Lavender | (454, 268) |
| Honeycomb | (720, 196) |
| Pollen | (988, 278) |
| Resin | (1212, 439) |

The five circles form an arch around the jar.
- **x on screen:** \`vw/2 + (x − 720)·kx\`, with \`kx = max(c, 0.96·vw/1440)\`. On wide but short screens this spreads the chips across the width.
- **y on screen:** \`ut + y·c + dy\`, where \`dy = max(0, navBottom + 6 − (ut + 196c − chip/2))\`. This keeps the top chip clear of the nav, and the same dy is added to K1.y so the cropped jar drops with the chips.

**Benefits.**

| Element | Size |
|---|---|
| Thumbnail | \`max(48px, 96c)\` |
| Title | \`max(14px, 25c)\` |
| Paragraph | \`max(11px, 16.5c)\` |
| Row gap | \`max(14px, 40c)\` |
| Text max-width | \`max(200px, 330c)\` |

The rows block starts at \`left = ul + 915c\`, with \`top: 50%\` and \`transform: translateY(−44%)\`.

**Hand and jar in the palm.**
- **Hand width:** \`hw = K2.w × 3.05\`.
- **Hand left edge:** \`hx0 = K2.x − 0.56·hw\`, with K2.x starting at 465c.
- **Jar re-anchored to the palm:** \`K2.x = hx0 + 0.63·hw\`. The jar always lands 63% along the hand, in the centre of the palm.
- **Hand top:** \`K2.y + 0.13·(K2.w·JAR_R) − 0.30·(hw·HAND_R)\`. The fingers then cover roughly the bottom 10% of the jar.

**CTA.** The tagline is \`max(17px, 34c)\`, the button text \`max(12px, 16c)\`, and the button gap \`max(16px, 30c)\`. The column top is \`ut + 150c\`.

---

## 7. Motion: measured from the reference, frame by frame

### 7a. Load intro (only on first load)
- **What happens:** the whole hero scene rises from below. The hero plate, both videos and the jar share one vertical offset, \`introOffset\`. The jar keeps its size the whole time.
- **Start:** \`0.276 × vh\` lower than rest.
- **Curve:** it settles to 0 over **1600 ms** on **cubic-bezier(.5, 0, 0, 1)**. It holds still for a beat, accelerates through the middle and has a long soft finish. This curve was fitted to the reference with 0.8% RMS error.
- **Wordmark and nav:** they do not move. They fade in: the wordmark 0 → 1 over 450 ms (60 ms delay, ease-out), the nav over 350 ms (ease-out).
- **Waiting state:** until fonts and both cutouts are ready, \`html.intro\` hides the nav, wordmark, hero frame and jar (opacity 0). A 3.5 s failsafe removes the class.
- **Reduced motion:** no rise, no fades.

### 7b. Stepped scenes
There are four states: **0 hero, 1 ingredients, 2 benefits, 3 scene**. Every animated value is a *channel* (tween). A new target always starts from the channel's live value, so interrupting is seamless. A channel holds a queue of segments \`{to, delay, dur, ease}\`. Array channels can give each axis its own duration and ease, which bends the path instead of chaining moves.

**Curves:**

| Name | Curve | Use |
|---|---|---|
| **EJ** | \`cubic-bezier(.3, 0, .05, 1)\` | Jar moves. Fast start, very long settle. Fitted to the reference's jar scale and position, 1.2–1.8% RMS. |
| **EP** | \`cubic-bezier(.3, 0, .15, 1)\` | Panels and fades. Fitted to the reference panel slide, 2.9% RMS. |
| **EF** | \`cubic-bezier(.25, .1, .25, 1)\` | Opacity |
| **EY** | \`cubic-bezier(.5, 0, .1, 1)\` | Delayed drop |

**Channels:**

| Channel | Values | What it drives |
|---|---|---|
| \`jar\` | [x, y, w] | The jar transform |
| \`hero\` | 1 → 0 | Hero layer opacity. The hero frame also scales \`1 + (1 − hero)·0.06\`, so the plate zooms 6% as it fades. |
| \`bene\` | 0 → 1 | Panel \`translateY((1 − bene)·100%)\` |
| \`handOut\` | 0 → 1 | Hand slides out to the left |
| \`rows\` | 0 → 1 | Rows opacity |
| \`scene\` | 0 → 1 | Scene \`translateY((1 − scene)·100%)\`. The nav turns light when scene > 0.96. |

**Hand transform:** \`translate3d(hx0 − handOut·(hx0 + 1.05·hw), handTop + (1 − bene)·vh, 0)\`. The hand rides up with the benefits panel and leaves to the left.

**Transitions (milliseconds):**

| To state | Jar | Other channels | Class timing |
|---|---|---|---|
| 0 (hero) | → K0, 1150, EJ | hero → 1, 700, EP. bene → 0, 650, EP. handOut → 0. rows → 0. scene → 0. | All \`.on\` classes removed at once |
| 1 (ingredients) | → K1, 1150, EJ | hero → 0, 700, EP. bene → 0, 650, EP. | \`.ingr.on\` after **1000 ms** going forward (600 ms coming back): chips pop in as the jar settles |
| 2 (benefits) | → K2, 1150, EJ (the jar is caught by the rising hand) | bene → 1, 650, EP. rows → 1, 500, EF. Coming back from 3: handOut → 0 with a 150 ms delay over 650 ms, and rows with a 300 ms delay. | \`.bene.on\` after **550 ms** (350 ms coming back) |
| 3 (scene) | From 2, one continuous path to K4 with per-axis durations: **x over 700 ms (EJ), y over 1600 ms (EY), w over 1600 ms (EJ)**. The jar glides off the palm to centre and sinks onto the pedestal without stopping. From elsewhere: → K4, 1150, EJ. | handOut → 1, 600, EP. rows → 0, 400, EF. scene → 1, delay 350, 650, EP. | \`.scene.on\` after **1350 ms** |

**CSS entrances triggered by those classes:**
- **Chips:** \`.in-w\` goes from opacity 0 and \`scale(.7)\` to 1 and none. Opacity runs .5 s on cubic-bezier(.25,.1,.25,1), transform .7 s on cubic-bezier(.3,0,.15,1). There is no overshoot, and all five chips come in together.
- **Rows:** from opacity 0 and \`translateX(60px)\` to rest. Opacity runs .6 s on cubic-bezier(.25,.1,.25,1), transform 1 s on cubic-bezier(.3,0,.05,1). Rows 2 and 3 are delayed .12 s and .24 s.
- **Tagline:** rises 24 px and fades in, opacity .9 s ease and transform 1 s cubic-bezier(.22,1,.36,1).
- **Button:** does the same from 18 px, .15 s later.

Every channel is evaluated once per \`requestAnimationFrame\`.

### 7c. Input (one gesture = one step)
- **Wheel** (\`passive: false\`, \`preventDefault\`):
  - **Fresh gesture:** a gap of more than 160 ms since the last wheel event, or a delta stronger than 1.6 × the previous one + 4. This catches a new push during trackpad inertia.
  - **Stepping:** deltas add up, and when the total passes 24 px, step by its sign.
  - **Lock:** after a step, input is locked for 1000 ms. During that lock, input is ignored rather than queued, so a scene is never skipped.
- **Touch:** \`touchmove\` is prevented, and a vertical swipe longer than 40 px steps.
- **Keys:** ArrowDown, PageDown and Space go forward. ArrowUp and PageUp go back. Home and End jump to the first and last scene.
- **Nav links** jump straight to their scene.
- **Hook for testing:** expose \`window.hiven = {go(n, instant), state}\`.
- **Resize:** recompute the layout and snap every channel to the current state.

### 7d. Hero water loop
- **Start:** video A plays muted inline from 0 when the page starts and switches to opacity 1 once playing.
- **Crossfade:** 0.6 s before A ends, B restarts from 0 above A (z-index 2 over 1) and fades in over 600 ms. Then A pauses and goes transparent, and the two swap roles.
- **Pausing:** both videos pause while the hero is hidden (not in state 0 and hero opacity under 0.01).
- **Reduced motion:** the videos never play, and the still plate shows.

---

## 8. Portrait layout (vw/vh < 0.9: phones and portrait tablets)

**Jar keyframes:**

| Key | Portrait value |
|---|---|
| K0 | \`F(720, 490, 290)\` with w capped at 0.48·vw |
| K1 | w1 = min(0.72·vw, 0.42·vh), x = vw/2, y = max(vh + 0.16·w1·JAR_R, bottom of the lowest chip label + 10 + w1·JAR_R). It is always cropped by the bottom edge and never overlaps a label. |
| K2 | w = min(0.40·vw, 0.22·vh), y = 0.80·vh. The hand is 3.2 × that width, placed so the jar centre (63% along the hand) is at vw/2. |
| K4 | \`F(720, 697, 183)\` |

**Chips.**
- Circle size: \`min(max(58px, 0.17·vw), 96px)\`.
- Name size: \`min(max(12px, 0.034·vw), 17px)\`. Benefit line: \`min(max(11px, 0.029·vw), 15px)\`.
- Rows: \`top = max(64, 0.06·vh) + chip/2 + 8\` and \`row2 = top + chip + max(84, 0.10·vh)\`.
- Positions as (fraction of vw, y), each with 0.55·chip added to y:

| Chip | Position |
|---|---|
| Lavender | (0.20, top + 0.35·chip) |
| Honeycomb | (0.50, top) |
| Pollen | (0.80, top + 0.35·chip) |
| Acacia | (0.25, row2) |
| Resin | (0.75, row2) |

**Benefits.**
- Stacked at the top: \`left\` and \`right\` = max(18px, 0.06·vw), \`top\` = max(64, 0.07·vh) + 10.
- Thumbnail \`min(max(48px, 0.13·vw), 76px)\`. Title \`min(max(15px, 0.042·vw), 22px)\`. Paragraph \`min(max(12px, 0.033·vw), 16px)\`. Row gap \`min(max(12px, 0.022·vh), 26px)\`. No max-width.
- The hand and jar sit in the lower part of the screen.

**CTA.** The tagline is \`min(max(16px, 0.052·vw), 34px)\`, the button text 14px, and the gap 20px. The column top is max(84, 0.13·vh).

**Wordmark.** 0.9·vw wide.

---

## 9. Acceptance checklist
- On load, the misty lake, rock and jar rise together from 27.6% lower and settle softly in 1.6 s. The pale HIVEN wordmark fades in behind the jar's upper quarter, and the water ripples in a seamless loop.
- One wheel flick:
  - The jar grows and drops to bottom-centre, cropped, in about 1.15 s.
  - The lake fades to cream while the plate zooms slightly.
  - Five round ingredient chips fade and scale in around the jar about 1 s in.
- Next flick:
  - The warm beige panel slides up in 0.65 s with the hand, and the jar lands in the palm, behind the fingers and centred on the palm.
  - The three benefit rows glide in from the right, staggered.
- Next flick:
  - The rows fade and the hand slides away left.
  - The jar glides to the centre and keeps sinking onto the wooden pedestal as the dark kitchen rises from below.
  - The nav turns light, and the two-line tagline and Discover pill rise in after about 1.35 s.
- Scrolling back reverses every scene with the same softness. A gesture during a transition never skips a scene.
- At every size from 320×568 to 2560×1440, including landscape phones and portrait tablets:
  - no UI leaves the viewport;
  - no chip, label, row, tagline or button overlaps another, the nav or the jar;
  - the nav stays on one row;
  - text is at least 11 px and tap targets at least 24 px.
- Reduced motion: every scene still changes by input, instantly, and the video stays still.`;

export const FOLIO_ROOM_PROMPT = `# FOLIO ROOM: interactive 3D book-orbit hero for a digital design-book library

Build a single-file, fully responsive, **highly interactive hero** for an invented digital library of design books, **"Folio Room"**.

The page is one 100vh screen on warm paper (#f4f1ea). Its parts:

- **Top bar:**
  - centred stacked wordmark;
  - a pill search bar;
  - the counter "2,400 books · 186 curators" on the left;
  - a "My Shelf" pill on the right.
- **Centre:**
  - the headline "One Shelf for / Every [mini book] Curious Mind.";
  - a grey subline;
  - a black "View Collections" pill;
  - four category chips.
- **Twelve CSS-3D hardcover books.** Each has a real cover, spine, page edges and back.
  - They orbit around the headline on an evenly spaced rounded-rectangle ring.
  - They tilt with the cursor.
  - They can be dragged and thrown, and they spring back.
  - They open in a focus view, filter with search and categories, and morph into a grid.

All motion is spring physics in one requestAnimationFrame loop. Match every detail below.

---

## 1. Global

- **Fonts** (Google Fonts):
  - **Inter Tight** 500/600/700 for the headline, wordmark and titles;
  - **Inter** 400/500/600 for UI.
- **Tokens:**
  - \`--paper: #f4f1ea\`
  - \`--ink: #141414\`
  - \`--mute: #86827a\`
  - \`--line: rgba(20,20,20,.1)\`
  - \`--spring: cubic-bezier(.34,1.56,.64,1)\`
  - \`--out: cubic-bezier(.16,1,.3,1)\`
- **Stage:** \`html, body { height: 100%; overflow: hidden }\`.
- **Paper grain:** a fixed \`body::before\` holding an SVG feTurbulence noise (baseFrequency .9, warm brown tint, alpha .22) at opacity .35 with \`mix-blend-mode: multiply\`.
- **Book stage:** \`#stage\`, fixed, full-screen, with \`perspective: 1900px\` and \`touch-action: none\`.

## 2. Assets (exactly these URLs)

Every cover is a Higgsfield PNG with a **transparent background**: the cover's colour must be painted behind it with CSS \`background-color\`. Load the covers through:

\`https://images.higgs.ai/?default=1&output=webp&url=<encodeURIComponent(png)>&w=900&q=85\`

Use \`w=900\` for books, 300 for the fly animation, 200 for shelf thumbnails, 160 for the mini book and 120 for search thumbnails.

The PNG base is:

\`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_<id>.png\`

Twelve books, in order. Each line gives id, then title, author, category, pages, year and score, then the cover / spine / endpaper colours, then the note.

1. \`20261121_033327_214ed3f3-b77e-440f-aba1-a8f6bfef39e1\`
   - **GRID**, Ines Vahl, Layout, 248 pages, 2023, 4.9
   - Colours: #ecebe6 / #cfccc4 / #1a1a1a
   - Note: "The modular grid explained without dogma: 60 real layouts rebuilt column by column, from timetables to museum walls."
2. \`20261121_033326_84bf819c-5088-4118-894d-254c41530560\`
   - **LOUD**, Marco Teller, Posters, 192 pages, 2024, 4.7
   - Colours: #f26b1d / #c9520f / #141414
   - Note: "Posters that refuse to whisper. A field guide to scale, contrast and the courage to crop."
3. \`20261121_033326_08a6f155-e502-4d1d-95a6-60b7769e8b67\`
   - **Rules of Marks**, Juno Okafor, Branding, 212 pages, 2024, 4.8
   - Colours: #efe6d4 / #1f4fd6 / #f26b1d
   - Note: "How a circle becomes a company. Logos, symbols and the quiet grammar that makes a mark feel inevitable."
4. \`20261121_033326_c5a053e3-7715-4568-9125-10dbe94553a2\`
   - **Shaping Identity**, Elena Marsh, Branding, 304 pages, 2022, 4.9
   - Colours: #1f4a3a / #163629 / #efe6d4
   - Note: "Identity systems as places people want to belong to — with case files from twelve studios."
5. \`20261121_033326_55f0fe07-e4ee-4593-9f95-048d16d00ff6\`
   - **Make it Matter**, Theo Brandt, Typography, 176 pages, 2025, 4.6
   - Colours: #c9b8ee / #a995d8 / #f7d23e
   - Note: "Short essays on type that does a job: signage, protest, packaging and the kindness of legibility."
6. \`20261121_033326_6b08a110-3b3e-4ec5-bc4b-c74529c150d5\`
   - **Type Weather**, Ada Kowal, Typography, 228 pages, 2024, 4.8
   - Colours: #1d4fd6 / #153ba3 / #f4f1ea
   - Note: "Why some letters feel cold and others warm. A mood atlas of 400 typefaces, sorted by climate."
7. \`20261121_033327_682c9cb0-53ec-4295-be49-f580b5c227df\`
   - **Small Ideas, Big Change**, Rui Sato, Posters, 160 pages, 2023, 4.5
   - Colours: #f0491f / #c23612 / #141414
   - Note: "One idea per page. A pocket manifesto for designers who want to move people, not pixels."
8. \`20261121_033326_a0acd858-b948-4dfc-ab4e-1c231920b1d3\`
   - **Quiet Systems**, Noor Haddad, Layout, 196 pages, 2022, 4.7
   - Colours: #b9b7b2 / #8f8d88 / #141414
   - Note: "Restraint as a method. Whitespace, rhythm and the systems behind calm interfaces and books."
9. \`20261121_033349_28c091d1-780b-4588-a455-5005f6e8cf61\`
   - **Colour Is a Verb**, Lena Fosse, Posters, 184 pages, 2025, 4.6
   - Colours: #ec3d8c / #bf2a6c / #ffe066
   - Note: "Colour as action: 120 palettes that change how a room, a page or a brand behaves."
10. \`20261121_033349_daee32f0-2cba-4282-9a73-3a9867931dba\`
    - **Letters in Motion**, Kai Mendez, Typography, 220 pages, 2025, 4.8
    - Colours: #121212 / #000000 / #d7ff3a
    - Note: "The kinetic type handbook: timing, easing and how to make words move without losing their meaning."
11. \`20261121_033349_da8b7941-c1f0-47e8-b671-f0e1c4059711\`
    - **The Honest Page**, Clara Weiss, Layout, 264 pages, 2021, 4.9
    - Colours: #f4f0e6 / #d8d2c3 / #d62b20
    - Note: "Editorial layout without tricks — hierarchy, measure and the respect a reader deserves."
12. \`20261121_033348_9e021045-5de0-46f4-bc5d-c9dda64062c3\`
    - **Signal & Noise**, Omar Reyes, Branding, 236 pages, 2024, 4.7
    - Colours: #f5e72d / #d6c61b / #141414
    - Note: "Branding in a crowded world: how distinct brands cut through without shouting louder."

Base tilts per book (degrees): -16, 12, -8, 15, -13, 9, -18, 11, -6, 17, -12, 7. Each book also gets \`seed = sin(i×91.7)×.5 + .5\`.

## 3. The 3D hardcover (pure CSS 3D)

- **Sizes:**
  - book width \`BW = clamp(130px, 12.8vw, 230px)\`; on phones \`min(30vw, 140px)\`;
  - height \`BH = BW × 1.327\`;
  - depth \`D = BW × .085\`.
- **Wrapper:** each book is \`.book > .b3d\` with \`transform-style: preserve-3d\`, and every face is centred with negative margins.
- **Faces:**
  - **front:** \`translateZ(D/2) rotateY(var(--open) × -158deg)\`, \`transform-origin: left\`, radius 2px 5px 5px 2px.
    - It contains \`.cv\`: the cover colour plus the img, with a hinge crease (a 1.6% wide gradient strip at 3.2% from the left).
    - Over that sits a moving specular sheen: a 115° white gradient, soft-light blend, translated by \`--gx\` from the tilt.
    - Its reverse face, \`.inside\`, shows the endpaper colour.
  - **page1:** the first page, \`translateZ(D/2 - 1.5px)\`, #fbf8f1, with an inner gutter shadow. It holds the category label, title, note, author and year, sized relative to \`--w\`.
  - **back:** \`rotateY(180deg)\`, in the spine colour.
  - **spine:** \`rotateY(-90deg) translateZ(W/2)\`, spine colour with a highlight gradient.
  - **fore-edge, top and bottom:** cream page stripes made with 1px/2px \`repeating-linear-gradient\`.
- **Shadow:** a separate blurred floor shadow per book (rgba(58,44,28,.34), blur 16px). It moves further away and fades as the book lifts in z.

## 4. Physics and layouts

**State.** Every book holds a spring state \`p\` and velocity \`v\` for x, y, z, rx, ry, rz, s, o and open.

- Stiffness: x/y 120, z 140, rx/ry 160, rz 120, s 170, o 90, open 110.
- Damping: 17 / 20 / 18 / 15 / 21 / 19 / 20.
- Integrate with 4 substeps per frame (dt capped at .033).
- Transform: \`translate3d(x - BW/2, y - BH/2, z) rotateZ(rz) rotateX(rx) rotateY(ry) scale(s)\`.
- z-index is sorted by depth.

**Orbit (default):**

- **Ring path.** A superellipse with exponent .5 per axis (a rounded rectangle) and radii .42W × .43H around (W/2, .53H). It is sampled at 720 points and **parameterised by arc length**, so the 12 books are evenly spaced. Each book's position is \`phase/2π + k/n\`.
- **Rotation.** \`phase\` drifts at .035 rad/s. The wheel adds to \`phaseV\` (\`delta × .00009\`), dragging empty space spins it, and \`phaseV\` decays at .93 per frame.
- **Top clearance.** Books crossing the top centre (\`|x| < .2W\`) rise by up to \`.17H + .35BH\` and shrink 25%, so the logo and search stay clear.
- **Parallax:** \`x += (mx-.5)×-38×depth\` and \`y += (my-.5)×-26×depth\`, with \`depth = .6 + seed×.8\`. Add a bob of \`sin(t×.7 + i×1.7)×5px\` and a sway on rz.
- **Tilt:** \`rx = (my-.5)×-16\`, \`ry = (mx-.5)×22\`.
- **Cursor repel:** inside 1.25×BW, push away by up to .35×BW.
- **Hover:**
  - z 70, scale 1.07, rz straightens by 55%;
  - the cover cracks open (\`open\` .06);
  - a black pill tooltip with title and author follows the cursor.

**Intro.** Books start at the headline (scale .15, opacity 0) and are released one by one, staggered .25 s + i×.07 s, so they burst out.

**Grid.** "View Collections", or the Orbit/Grid switch at bottom right, changes layout:

- The headline block moves up 21vh and scales to .56.
- Active books form a centred grid: 6 columns (3 on mobile), scale \`min(.78, .24H/BH)\`, centred at .66H, with slight parallax.
- Each switch kicks every book's velocity (rz and z) so the layouts morph with energy.
- The CTA label toggles to "Back to Orbit".

**Filtering:**

- Search matches title, author or category; it is accent-insensitive.
- Chips filter by category and toggle.
- Inactive books fall below the screen (y = H + 1.2BH), rotating and fading.
- Active books re-space themselves around the ring.

**Drag to throw:**

- On pointerdown a book follows the pointer exactly, at z 110 and scale 1.1, tilting with velocity (\`rz = tilt + vx×2.2\`, \`ry = vx×3\`, \`rx = -vy×3\`).
- On release, its velocity is the pointer velocity ×60, so it flies and springs back home. A toast says one of "Nice throw." / "It always comes back." / "Gravity: optional.".
- A click without movement (under 6 px) opens the book.

## 5. Focus (open a book)

- \`body.focus\` fades the hero copy.
- **The chosen book:**
  - moves to \`x = max(BW×s×1.5 + 30, .53W - BW×s/2 - 24)\`, \`y = .5H\`;
  - scale \`min(1.6, .56H/BH)\`;
  - z 120, rz 0, ry -12 plus slight parallax.
  - After 650 ms the cover swings open to \`--open .92\`, showing the endpaper and the first page.
- **Other books** fly outward along their angle from the centre (×.62W / .62H) and fade out.
- **Side panel** at left 57%, fading up with staggered children:
  - category and year in uppercase;
  - the title in Inter Tight 600, clamp(34px, 4vw, 62px);
  - "by Author";
  - a meta row between hairlines: pages, edition, curator score;
  - the note;
  - buttons: black "Read sample" (toggles the cover between open and almost closed) and outlined "Add to shelf".
- **Controls:** a round black close button at top left, ← → buttons at the bottom centre, and keyboard arrows. Esc or clicking the background closes.
- **Add to shelf:**
  - a cover clone flies along an arc into the My Shelf counter (900 ms, rotating and scaling to .08);
  - the counter bumps;
  - the button turns green: "On your shelf ✓".
- **The My Shelf pill** opens a drop-down of saved mini covers; clicking one opens that book.

## 6. Hero copy

- **Wordmark:** "Folio / Room", stacked, Inter Tight 700 at 25px, line-height .86, letter-spacing -.04em.
- **Search:**
  - a 340px pill at \`rgba(251,250,246,.86)\` with backdrop blur, a search icon, the placeholder "Search 2,400 design books" and a \`/\` kbd;
  - a results drop-down with cover thumbnails, the match highlighted in \`#ffe066\`, arrow-key selection, Enter to open, and the empty state "No books match…";
  - the \`/\` key focuses it.
- **Headline:** Inter Tight 500, clamp(40px, 5.6vw, 92px), letter-spacing -.045em, line-height 1.02. The two lines rise in from masks.
- **Mini book:** an inline 3D book (.62em × .84em, rotated -9°) between "Every" and "Curious".
  - It flips on rotateY every 2.6 s to the next cover.
  - Hover scales it to 1.12.
  - Clicking it shuffles the ring, randomising tilts and kicking velocities, with the toast "Shelf shuffled".
- **Subline:** "A digital library of design books for curious creatives.", #86827a.
- **CTA:** a black 46px pill "View Collections" with an arrow that rotates -45° on hover.
- **Chips:** "Typography 3", "Branding 3", "Posters 3", "Layout 3"; the active chip turns black.
- **Corners:** the counter at top left, hints at bottom left ("Drag to throw · Scroll to spin · Click to open"), and the Orbit/Grid segmented switch at bottom right.
- **Toast:** a centred black pill at the bottom.

## 7. Responsive (<760px)

- Hide the counter and hints.
- The headline is 10.2vw.
- Book width is \`min(30vw, 140px)\`, and the ring radii are .5W × .42H.
- **Focus:** the book sits at top centre (\`.34H\`), and the panel moves to the bottom without the note.
- The grid uses 3 columns.
- The layout switch is centred at the bottom.`;

export const OSTRA_FOR_NOOR_PROMPT = `# Recreation prompt: "For Noor" pitch letter with a photo globe

Build a single-page personal pitch letter from a small brand studio called **ostra** to a future client called **Noor**, who is opening a natural wine and ceramics bar. The page is quiet, letter-like and editorial: one narrow centred column of small sans-serif type on warm paper, broken by one loud element, a large interactive 3D globe made of curved, rounded photo tiles. It ends with an auto-sliding row of work cards and a handwritten sign-off. Recreate it exactly as described below: every text string, colour, size, spacing value, asset URL, animation timing and interaction. Use plain HTML, CSS and JavaScript in one file, plus three.js 0.160.0 for the globe.

---

## 1. Assets

### Photo sheets

Every photo is a cell of a 2×2 photo sheet: one square image (2048×2048 originals) holding four separate photographs edge to edge, with no gutters. Load each sheet through the images.higgs.ai proxy exactly as listed (these responses send \`Access-Control-Allow-Origin: *\`, which WebGL textures require). Never re-host or crop the files: the page picks individual photos by UV rectangles (globe) or CSS background-position (cards).

| Key | Used for | URL |
|---|---|---|
| g1 | Globe | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_214908_972ea009-91d2-42a4-977a-ed382291fd28.png&w=1536&q=82 |
| g2 | Globe | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_214908_de043f21-7922-4703-a5c9-82046204cc89.png&w=1536&q=82 |
| g3 | Globe | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_214909_66badb95-f635-4a07-9c15-c67f5d88d0f7.png&w=1536&q=82 |
| g4 | Globe | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_214909_5507f81c-80cd-47a0-983d-4345ddeb8612.png&w=1536&q=82 |
| g5 | Globe | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_214909_606ced4c-e1f6-421f-b4e2-9bd156d968ce.png&w=1536&q=82 |
| g6 | Globe | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_214910_218c82bf-b1c3-4c6f-a423-5b3636edcc17.png&w=1536&q=82 |
| g7 | Globe | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_215016_855d2215-f3f5-4580-8a0f-9ba6087fc97f.png&w=1536&q=82 |
| g8 | Globe | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_214908_feb56792-db60-49c5-9158-c19319c26fc0.png&w=1536&q=82 |
| w1 | Work cards | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_214908_8a37af35-014e-49a3-9484-2ce21afdd77f.png&w=1400&q=85 |
| w2 | Work cards | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_215016_d92f187f-c236-48b9-8ac4-f85f5290624e.png&w=1400&q=85 |

All photos share one art direction: warm candlelight and low window light, oxblood wine red, terracotta clay, warm stone, cream linen and paper beige, with film grain and high contrast.

- **g1–g8 (globe):** red wine on linen; hands throwing clay on a wheel; halved figs on terracotta; a candle-lit stone wine bar; stacked speckled bowls; wine poured into a clay tumbler; a long candle-lit communal table; dark grapes on stone; a woman arranging ceramics on shelves; torn sourdough with olive oil; a row of natural wine bottles; dried flowers in a terracotta vase; an oxblood glaze close-up; two clinking glasses; a potter's drying shelf; cheese, figs and honey on clay; a wine bar doorway at dusk on cobblestones; a candle beside a glass; hands holding a clay cup; a vineyard at golden hour; a terracotta pitcher; olives and bread in small dishes; a cup dipped into glaze; a bottle and cups on a sunset windowsill; pomegranate seeds on a cream plate; a stack of oxblood cups; glasses hanging over a bar; a fig, knife and linen still life; roses in a stoneware jug; a wine glass rim macro; a courtyard table under string lights; plates drying on a rack.
- **w1:** top-left, a candle-lit stone-wall table with wine, a bottle with an olive branch and a clay bowl; top-right, figs on a terracotta plate with a wine glass; bottom-left, clay-covered hands on the wheel; bottom-right, an oxblood vase with a dried branch on a plaster plinth.
- **w2:** top-left, a bakery counter with croissants; top-right, a linen hotel bed with a ceramic lamp; bottom-left, an amber perfume bottle on travertine; bottom-right, a terracotta olive oil bottle on a sunlit table.

### Fonts

| Family name in CSS | Source | Weights |
|---|---|---|
| Inter | Google Fonts, latin subset, variable woff2: https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2 | declared as one face with weight range 100–900; the page uses 400, 450 and 500 |
| Signature | Google Fonts "Mrs Saint Delafield", latin woff2: https://fonts.gstatic.com/s/mrssaintdelafield/v14/v6-IGZDIOVXH9xtmTZfRagunqBw5WC62QKknLw.woff2 | 400 |

Both faces use \`font-display: swap\`. The body stack is Inter, then system-ui, -apple-system, "Segoe UI", sans-serif. Turn on the font features cv11 and ss01, and use antialiased font smoothing.

### Library

three.js 0.160.0 ES module from https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js, loaded in a \`type="module"\` script.

---

## 2. Head and tokens

- **Title:** "ostra · For Noor".
- **Meta description:** "A personal pitch letter from ostra, a small brand studio, to Noor about her upcoming natural wine and ceramics bar."
- **theme-color:** #E4DED3.
- **Motion gate:** a tiny inline script in the head adds the class \`anim\` to \`<html>\` only when all three hold: reduced motion is not requested, IntersectionObserver exists, and Element.animate exists. Every text-reveal starting state is scoped under \`html.anim\`, so without JavaScript or with reduced motion all text is simply visible.

Colour tokens:

| Token | Value | Use |
|---|---|---|
| paper | #E4DED3 | page background; also the colour globe tiles fade toward at the rim |
| stone | #C9C3B8 | card placeholder colour behind images |
| ink | #1B1815 | headings, logo, signature, name block |
| body | #5E574F | all paragraphs (about 5.8:1 contrast on paper) |
| oxblood | #8A0B12 | pull-quote, card index numbers, primary button, text selection |
| oxblood-deep | #6E070D | primary button hover |

- **Text selection:** oxblood background with #F4EEE6 text.
- **Base text:** 15px with line-height 1.45, and horizontal overflow on the body is hidden.
- **Content column:** \`clamp(300px, 43.2vw, 780px)\` wide, centred with auto margins. At 1440px this is 622px wide, from x = 409 to x = 1031.
- **Globe size:** \`clamp(300px, 45vw, 860px)\` square. At 1440px it is 648px.

---

## 3. Layout, top to bottom (desktop, 1440px wide)

### 3.1 Masthead

The masthead sits in the column with 72px of top padding and is a flex row. It holds only the logo link, aria-label "ostra, home". There is no divider line, no issue number and no navigation.

- **Logo mark:** an inline SVG 34×28 (viewBox 0 0 34 28) of a scallop shell, drawn with a 1.25px currentColor stroke, round caps and joins. The outline is a fan-shaped shell. Seven straight ribs radiate from the hinge point (17, 25.2) to the rim at x = 17, 10.8, 23.2, 5.6, 28.4, 2.3 and 31.7. A small filled trapezoid hinge sits under it, from (13.6, 25.6) to (20.4, 25.6), narrowing to (19.3, 27.4) and (14.7, 27.4).
- **Wordmark:** "ostra" sits 11px to the right, in Inter at 18px, weight 450, letter-spacing −0.01em, ink colour.

### 3.2 Letter

72px top padding.

- **Heading (h1):** two lines, "For Noor," and "and what comes next".
  - Type: Inter 500, \`clamp(25px, 2.12vw, 38px)\` (30.5px at 1440), line-height 1.13, letter-spacing −0.018em, ink.
  - Structure: each line is its own block-level mask span (overflow hidden, padding-bottom 0.08em balanced by margin-bottom −0.08em so descenders aren't clipped) holding an inner span. The h1 carries aria-label "For Noor, and what comes next" and the line spans are aria-hidden.
- **Paragraph:** 26px below the heading, max-width 88% of the column, body colour, \`clamp(14px, 1.04vw, 17px)\` (15px at 1440), line-height 1.5. Text: "Hi Noor, opening a natural wine and ceramics bar feels like the most natural next step for you. I put this page together because the way you set a table, glaze a cup and host a room already reads like a brand. It deserves a home that feels the same."

### 3.3 Globe

- **Wrapper:** a square of the globe size, centred, 70px below the letter, with \`position: relative\`.
  - **Canvas:** fills the wrapper, with \`touch-action: pan-y\` so phones still scroll vertically. The cursor is \`grab\`, and \`grabbing\` while dragging.
  - **Canvas accessibility:** role="img" with aria-label "A slowly turning globe of photographs: red wine by candlelight, clay cups on the wheel, figs on terracotta, linen tables and stone walls. Drag to spin it."
  - **Fallback:** behind the canvas sits a circular radial-gradient disc (#d3c8b8 to #c4b6a2), hidden by default. It shows only if WebGL can't start; the page adds \`no-webgl\` to \`<html>\`.
- At 1440×900 the top of the globe sits at about y = 437, so on load the upper half shows under the letter and the lower half is cut off by the bottom of the viewport.

### 3.4 Studio text

The studio text sits in the column with 56px top padding. Paragraphs are body colour, \`clamp(14px, 1.04vw, 17px)\`, line-height 1.5 and max-width 92%. Consecutive normal paragraphs are 28px apart.

1. "My name is Ines. Together with my partner Theo, I run a small studio called ostra. We make brands, websites and digital products for founder-led places. Most of these turn into years-long relationships, long after the doors first open."
2. **Pull-quote:** centred, full column width, oxblood, Inter 500 at \`clamp(20px, 1.62vw, 29px)\` (23.3px at 1440), line-height 1.18, letter-spacing −0.014em. Margins are 92px above and 88px below. It has two lines with a forced break: "A bar like yours only works when it" / "feels like a place, not a product."
3. "Anything less feels borrowed. We stay close to the craft, work side by side with founders and skip the templates, so what we make feels as handmade as the cups you throw. The work lasts because it starts from you."
4. "The projects below each show a different part of what a place like yours needs: warm, tactile storytelling for people who come back, not a shop that looks like it was set up in an afternoon."

### 3.5 Work row

- **Position:** 64px below the studio text. The row starts at the column's left edge and runs off the right edge of the viewport. The clipping rail is \`calc(100vw − (100vw − column) / 2)\` wide with an equal negative right margin, and hides overflow.
- **Track:** a flex row with a 17px gap.
- **Cards:** eight link cards, each \`clamp(240px, 22.1vw, 400px)\` wide (318px at 1440).
  - **Index number:** two digits (01–08) in oxblood, Inter 11.5px, letter-spacing 0.02em, tabular numerals, 10px above the image.
  - **Image box:** aspect-ratio 318/275, corner radius 2px, stone background.
  - **Photo:** the sheet set as background-image with \`background-size: 200% auto\` and no repeat, so each quadrant exactly covers the card width. Quadrant positions: top-left "0% 6%", top-right "100% 6%", bottom-left "0% 94%", bottom-right "100% 94%". The 6% and 94% centre the square quadrant vertically in the shorter card.
  - **"View Project" pill:** absolute, 12px from the right and bottom; background #FBF8F3, text #1B1815, Inter 500 12px, line-height 1, padding 9px 13px, fully rounded, shadow 0 1px 2px rgba(27,24,21,.12).
  - **Cursor and labels:** cards show the pointer cursor. Each card's aria-label is "View project NN: name".

Card order:

| No. | Sheet and quadrant | Name |
|---|---|---|
| 01 | w1 top-left | Vela, wine bar identity |
| 02 | w1 bottom-right | Ferro, ceramics studio |
| 03 | w2 top-left | Mattina, bakery website |
| 04 | w1 top-right | Fico, supper club |
| 05 | w2 bottom-left | Ambra, fragrance launch |
| 06 | w1 bottom-left | Tornio, pottery school |
| 07 | w2 top-right | Casa Lino, boutique hotel |
| 08 | w2 bottom-right | Oliva, olive oil shop |

### 3.6 Sign-off

The sign-off sits in the column with padding 62px top and 140px bottom.

- **Thank-you line:** body colour, \`clamp(14px, 1.04vw, 17px)\`. Text: "Thank you for reading this far, Noor. We'd love to hear from you, zero commitment."
- **Signature:** "Ines" in the Signature font, \`clamp(52px, 4.1vw, 70px)\` (59px at 1440), line-height 1, ink. It sits 34px below the thank-you line, nudged −4px left, with height 0.9em. It is aria-hidden.
- **Name block:** 26px below the signature, Inter 14px, line-height 1.5, ink, on two lines: "Ines Marlow" / "Co-founder, ostra".
- **Buttons:** a flex row 30px below the name block, with a 16px gap. Both buttons are 43px tall pills with 30px side padding, Inter 500 13.5px and letter-spacing −0.005em. Colour changes transition over 0.25s.
  - **"Book a call":** oxblood background with #FBF5EE text; hover changes the background to oxblood-deep.
  - **"About us":** transparent, with a 1px rgba(27,24,21,.42) border and #3A342E text; hover changes the border and text to ink.
- **Focus:** a visible focus ring on buttons and cards, 2px oxblood with a 3px offset.

---

## 4. The globe in detail (three.js)

### Renderer and camera

- **Renderer:** WebGLRenderer on the canvas with antialias and alpha on, pixel ratio \`min(devicePixelRatio, 2)\`, and output colour space LinearSRGB. The textures are left in their default colour space, so photo colours pass through untouched and match CSS.
- **Camera:** a perspective camera at z = 3.7 looking at a unit sphere (radius 1). The vertical field of view is \`2·asin(1/3.7)\` in degrees × 1.015, so the sphere exactly fills the square canvas with a hair of margin.
- **Resizing:** a ResizeObserver on the wrapper resizes the renderer and camera aspect.

### Tile layout

- **Latitude rings:** nine bands, with heights from top to bottom of 11, 14, 17, 21, 24, 21, 17, 14 and 11 degrees. There is a 2.1° gap between bands, and the whole stack is centred vertically on the sphere, so roughly 6° caps at each pole stay empty.
- **Random source:** a seeded Park–Miller generator with seed 20261113, where s = s·16807 mod 2147483647 and the value returned is s / 2147483647.
- **Tiles within a band:** each band is filled around the full 360° with tiles whose arc width is the band height × (0.82 + random × 0.62), divided by sin(band centre polar angle). That keeps tiles roughly square-ish to 1.4 wide on the surface.
  - Gaps between tiles in longitude are 2.1° / sin(centre).
  - All widths and gaps are scaled together so the ring closes exactly.
  - The ring starts at a random longitude.
- **Collage jitter:** 45% of tiles are shortened by a random 0–20% of the band height, flush to either the top or the bottom of the band at random.
- **Geometry:** each tile is its own SphereGeometry patch (radius 1, phiStart/phiLength from the longitude span, thetaStart/thetaLength from its polar span). Segments are about one per 3°, with a minimum of 6 each way. Tiles are truly curved with the sphere, not flat cards.

### Photo assignment

- **Order:** tiles are numbered in creation order, top band first and around each ring. Tile n uses sheet n mod 8 and quadrant floor(n/8) mod 4, so all 32 photos are used before any repeats.
- **Cropping:** each tile's photo is a UV sub-rectangle of its quadrant. Inset 3.5% from the quadrant edges, then centre-crop to the tile's on-surface aspect (arc width / arc height at the tile's mid-latitude).

### Material

The tiles use a custom ShaderMaterial: transparent, depth write on, front faces only, so the back of the sphere is culled and the paper shows through the gaps.

- **Vertex shader:** passes the UV and the facing factor (dot of the view-space normal with the direction to the camera, clamped 0–1).
- **Fragment shader:**
  - **Rounded corners:** a rounded-rectangle signed distance in tile space, scaled by the tile aspect, with corner radius 0.085 of the tile height. The edge is antialiased with smoothstep over ±1.2·fwidth.
  - **Colour:** sampled at rect.xy + uv·rect.zw.
  - **Rim fade:** the colour mixes toward paper (#E4DED3) by (1 − facing)^2.2 × 0.62, so tiles near the silhouette wash out softly into the page, as in a printed sphere.
  - **Opacity:** alpha is the mask × the per-tile opacity uniform. Fragments under 0.003 are discarded, and the output is premultiplied (colour × alpha, alpha).

### Base pose

- The sphere group's X rotation (tilt) rests at 0.2 rad, so the top cap shows. Its Y rotation starts at −0.6 rad.
- There is no idle auto-rotation: the globe stays still unless something moves it.

### Load intro

The intro starts when all 8 textures have loaded, or after a 4s safety timeout.

- **Shape (1.1s, ease-out cubic, p from 0 to 1):**
  - Uniform scale s = 0.42 + 0.58p, with the Y scale additionally multiplied by (0.22 + 0.78p). The globe starts as a wide, squashed band and inflates into a sphere.
  - Group y position = −(1 − p) × 0.62, so it rises from the bottom.
  - A spin-in adds (1 − p)² × 2.6 rad/s to the Y rotation.
- **Tile build-up (one by one, bottom to top):**
  - Each tile gets a start delay: (ring index counted from the bottom ring) × 0.2s, plus (its position in its ring sorted by longitude ÷ tiles in ring) × 0.42s.
  - From its delay, the tile fades in over 0.5s with ease-out cubic.
  - At the same time its mesh scale goes from 0.9 to 1.0, so it rises out from just inside the sphere onto the surface.
  - The bottom ring fills first, tile after tile around it. Each ring above starts 0.2s later, and the top ring finishes about 2.5s after the start.
  - Once the time passes the end of the sequence, all tiles are set to fully visible in one final pass, even if frames were skipped.

### Scroll coupling

- Every scroll event adds (scroll delta in px × 0.0042) rad/s to the angular velocity, clamped to ±6. Scrolling down spins one way and scrolling up spins the other.
- Each frame, the Y rotation advances by velocity × dt, then the velocity decays by exp(−2.6·dt). The globe coasts briefly and stops.
- Tilt eases back toward 0.2 with a factor of 1 − exp(−2.2·dt) per frame.

### Drag

- **Pointer down on the canvas:** capture the pointer, add the \`drag\` class (grabbing cursor) and zero the velocity.
- **Pointer move:** the Y rotation changes by dx × (2.6 / wrapper width), and the tilt changes by dy × (2.6 / wrapper width) × 0.8, clamped to −0.55…0.75. The horizontal velocity is tracked as a smoothed value (0.6 old + 0.4 new).
- **Release:** the tracked velocity becomes the spin velocity (clamped ±6), so the globe keeps spinning and slows with the same decay. The tilt then eases back to 0.2.

### Performance

An IntersectionObserver (120px root margin) pauses rendering while the globe is off screen, except during the intro and tile build-up.

---

## 5. Text reveals

Text reveals use the Web Animations API, so they can be scrubbed for recording. The easing for all of them except the h1 lines and the signature is cubic-bezier(.22,.8,.24,1).

| Element | Trigger | Animation | Duration | Delay |
|---|---|---|---|---|
| Logo link | on load (in view) | opacity 0→1, translateY 18px→0, blur 6px→0 | 1000ms | 0 |
| h1 line 1 | on load | inner span translateY 105%→0 inside its mask, easing cubic-bezier(.2,.75,.15,1) | 1100ms | 120ms |
| h1 line 2 | on load | same | 1100ms | 230ms |
| Letter paragraph | on load | rise and de-blur | 1000ms | 420ms |
| Each studio paragraph and the pull-quote | entering the viewport | rise and de-blur | 1000ms | 0 |
| Work cards | entering the viewport | rise and de-blur | 1000ms | 0, 110, 220, 330, 440ms for the first five; 440ms for the rest |
| Thank-you line | entering | rise and de-blur | 1000ms | 0 |
| Signature | entering | clip-path inset(0 100% 0 0) → inset(0 0 0 0), a left-to-right writing wipe, easing cubic-bezier(.6,.1,.3,1) | 1400ms | 180ms |
| Name block | entering | rise and de-blur | 1000ms | 350ms |
| Buttons row | entering | rise and de-blur | 1000ms | 480ms |

- **Triggers:** "Entering" uses one IntersectionObserver with rootMargin 0 0 −8% 0. Each element animates once and is then unobserved.
- **Starting states:** hidden states (opacity 0, the h1 spans at 105%, the signature fully clipped) apply only under \`html.anim\`. The script sets the final state inline and plays the animation with \`fill: backwards\`.
- **Errors:** if anything throws, the script removes \`anim\` so the text simply shows.

---

## 6. Work slider motion

- Every 2.4s, unless a slide is running or the tab is hidden, the track slides left by one card width plus the 17px gap.
- The slide is a Web Animation lasting 900ms with easing cubic-bezier(.65,0,.35,1).
- When it finishes, the first card moves to the end of the track and the transform resets. The loop is seamless and infinite; the index numbers travel with their cards.
- Hovering does not pause the slider.

---

## 7. Small screens (max-width 820px)

| Element | Change |
|---|---|
| Column | 100vw − 44px (22px side gutters) |
| Globe | 100vw − 24px, margin-top 46px |
| Masthead | top padding 34px; wordmark 17px |
| Letter | top padding 52px; h1 27px; paragraph full width at 15px |
| Studio text | top padding 40px; paragraphs full width at 15px |
| Pull-quote | 22px with balanced wrapping; its forced line break is hidden; margins 64px top and 60px bottom |
| Work row | margin-top 48px; cards 72vw wide; gap 12px |
| Sign-off | padding 48px top and 96px bottom; thank-you line 15px; signature 56px |

Nothing scrolls horizontally at 375px.

---

## 8. Reduced motion

With prefers-reduced-motion: reduce:
- No text reveals run; all text is visible immediately.
- The globe appears fully built, at full scale and with every tile opaque, with no intro and no scroll-driven spin. Dragging still works.
- The work slider doesn't auto-advance; its rail becomes horizontally scrollable instead.

---

## 9. Acceptance checklist

- At 1440×900 on load, the logo, the two masked heading lines and the letter reveal in sequence.
- The globe rises from a squashed band at the bottom of the viewport, grows and spins into a sphere, and its photos fill in one by one from the bottom ring to the top within about 2.5s.
- Tile corners are rounded and antialiased, and tiles near the edge fade toward the paper colour. No back-facing tiles are visible through the gaps.
- Scrolling spins the globe and it coasts to a stop. Dragging spins and tilts it with momentum, and the tilt settles back.
- The pull-quote is oxblood and centred on two lines. The paragraphs and quote rise in softly as they enter.
- The work row starts at the column edge, bleeds off the right edge, and advances one card every 2.4s forever.
- The signature wipes in left to right, followed by the name and the two pill buttons.
- At 375px wide: one column, the globe nearly full width, cards at 72vw, and no horizontal scroll.
- With reduced motion, everything is static and visible.
- No real brands, people or logos appear anywhere. The studio "ostra", the client "Noor", the people "Ines Marlow" and "Theo", and every project name are fictional.`;

export const REELMARK_HERO_PROMPT = `# Prompt: Reelmark hero

Build a single-file, one-screen **landing hero for a short-form video creator marketplace**, **Reelmark** ("Captivate Crowds with Snackable Reels"). Use plain HTML, CSS and vanilla JS, with no framework and no build step. The look is soft mint studio: a warm off-white page \`#F5F8EF\`, deep forest-green accents \`#08482D\`, a mint badge \`#DAE7C7\`, a big bold black headline, and an arched row of seven tall video cards playing bright sage-green product clips, with hand-drawn green notes and arrows.

## Frame

- **Frame:** one **1440×1080** frame, contained and centred: \`--u = min(100vw/1440, 100vh/1080)\`. Every element is placed in frame units.

## Type

- **Headline:** **Inter Tight 700**, 88u on a 92u line, tracking −0.035em (−0.022em on line 2), ink \`#101410\`.
- **UI:** **Inter** 400/500. The subline is \`#5E5E61\`.
- **Notes:** **Caveat 600** for the hand-drawn notes, in forest green.

## Layout (1440×1080)

- **Top bar:**
  - **Logo:** a green leaf mark with "Reelmark", at (37, 36).
  - **Nav:** Brands · Creators · Pricing · Use Cases · Contact, Inter 16.4u, starting at x = 505 with a 31u gap.
  - **Buttons:** a white "Log in" pill, 92×40 at (1211, 29), and a forest-green "Sign up" pill, 97×40 at (1304, 29).
- **Badge:** a mint pill, 292×37 at (575, 115): "Trusted by 120,000+ indie makers", Inter 500 16.6u in green.
- **Headline:** centred, top 176: **"Captivate Crowds / with Snackable Reels"**.
- **Subline:** centred, top 394, 20.8u / 32u, three lines: "Grow your brand with short, snappy product clips by / our handpicked video makers. Our crew is ready to / lift your next launch higher."
- **Notes:**
  - a "//" doodle at (263, 377)
  - a handwritten "Be seen / with clips" rotated 16° at (1212, 310), with a long curving arrow down to the cards
  - "Zero cost" rotated 24° at (521, 937), with a small arrow pointing to the button
  - the doodle strokes draw themselves in
  - the "Be seen" arrow starts **below** the note (it never crosses the words) and curls down to the cards
- **Card row: a curved video carousel.** Ten tall cards scroll continuously **right → left** (about 50u per second, looping seamlessly). The row is draggable with the pointer or touch: it follows the drag 1:1, coasts with momentum after release (velocity decays about 95% per second), then the slow auto-scroll carries on. The cursor is grab / grabbing.
  - **Curve:** each card's geometry comes from its x position relative to the centre, like the inside of a cylinder.
    - Normalised distance d = |x − 720| / 706.
    - Width = (170 + 48·d²)u. Cards sit on an even 196u pitch, then each centre is pushed outward: x = 720 + t·(1 + 0.083·(t/706)²), where t is the unpushed offset from the centre. This keeps about a 26u gap even at the edges.
    - Each vertical edge's height = (280 + 92·q^2.6)u, where q is that edge's own normalised distance.
    - The vertical centre sits at (687 − 12·d²)u.
  - **Result:** centre cards are upright 170×280 rectangles, and cards near the screen edges grow to about 370u tall with their outer edge taller than the inner edge.
  - **Drawing:** each card is a rounded quad (\`clip-path: path()\`, 15u corners) recomputed every frame.
  - **Details:** no drop shadow, a small frosted round play icon at each card's bottom-left, and cards clipped by the frame edges.
- **Button:** a forest-green "Make a Reel" pill (172×58) inside a dashed green outline ring (190×74) at (626, 901).

## Card media (one video for all ten)

- **Grid:** all card clips live in ONE 16:9 **5×2 grid** (10 tiles of 384×540, edge to edge):
  - **Still poster:** \`https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b7ebb74a-8c8a-4f7e-8f80-55e2d74ecd05.webp\`
  - **Loop:** \`https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/04fd3d5f-99d7-476e-98a4-46c08518ffb3.mp4\` (1280×720, 5s, muted, loops)
- **Tiles** (row-major) are the sneaker, skincare splash, latte pour, headphones, plant shop, florist bouquet, pottery wheel, serum splash, latte top-down and headphones on a stand. Each tile animates on its own.
- **Each card:** shows its own tile, cover-fitted. Inside the clipped card, place a \`<video>\` and a poster layer sized 5 × tile width by 2 × tile height, offset to that tile, where the tile height is max(card height, card width / 0.7111).
- **Sync:** every card uses the same src, so it downloads once. Keep all ten on the same timestamp, and fade each in when its first frame is ready.
- **Clock:** drive the carousel from a long-running Web Animations clock (\`document.documentElement.animate(…, {duration: 1e9})\`) so the scroll is time-based.

## Motion (UI)

- **Entrance:** a one-time Web Animations sequence.
  - The nav drops in, the badge pops, each headline line rises out of a blur, then the subline.
  - The card row rises in, the button scales in, the doodle strokes draw, and the notes fade in.
- **Reduced motion:** no entrance and no video.

## Phones (≤ 820px)

- **Top:** the logo and a Sign up pill.
- **Copy:** stacked and centred: the badge, the headline (clamp 38–56px) and the subline.
- **Cards:** the same auto-scrolling, draggable curved carousel, scaled to the screen width (640-unit scale), in a 250px-tall band.
- **Bottom:** the button and the "Zero cost" note.

## Acceptance check (1440×1080)

- The headline sits centred above the arched card row, matching the coordinates above.
- The card row keeps drifting left and can be flung by dragging.
- Each card plays a different clip in motion, and the edge cards are taller and lean like the inside of a cylinder.
- **Content:** no real brand logos.`;

export const SOLENE_PRODUCT_MODAL_PROMPT = `# SOLÈNE — Luxury Botanical Product Modal, Hover-Lifting Key Benefits & Professional Add to Cart

Build a single-file, responsive luxury botanical skincare storefront and interactive product quick-view modal called **SOLÈNE** using plain HTML, CSS, and vanilla JavaScript (no frameworks, no build step).

## 1. Visual System & Typography
- **Fonts (Google Fonts):** \`Cormorant Garamond\` (500/600 italic & regular for display headings and wordmark), \`Plus Jakarta Sans\` (500/600/700 for buttons, prices, badges and benefit titles), \`Inter\` (400/500/600 for body copy).
- **Palette:**
  - Page Alabaster: \`#F7F4EE\`
  - Card Surface: \`#FDFBF7\`
  - Espresso Ink: \`#1C1917\`
  - Muted Stone: \`#6E675F\`
  - Botanical Sage Accent: \`#244035\` (hover \`#193027\`)
  - Soft Sage Hover Surface: \`#E9F0E6\`
  - Gilded Amber Badge: \`#C49356\`
  - Hairline: \`rgba(28, 25, 23, 0.11)\`

## 2. Storefront Shelf & Sticky Navbar
- Sticky blurred navbar (\`height: 68px\`) with \`SOLÈNE\` tracked serif wordmark, navigation links (\`Formulas\`, \`Ritual\`, \`Botanicals\`, \`Journal\`), and a dark pill **Bag** button with an amber live item count badge.
- Three curated small-batch products in a responsive 3-column grid (1-column on \`<= 860px\`):
  1. **No. 01 Cellular Dew Serum** ($88 · 30 ml / $128 · 50 ml)
  2. **No. 02 Bakuchiol Night Elixir** ($112 · 30 ml / $156 · 50 ml)
  3. **No. 03 Mineral Barrier Balm** ($74 · 50 ml / $118 · 100 ml)
- Each card includes a handcrafted layered CSS glass apothecary bottle illustration, an **Inspect Formula** button (opens the Product Modal), and a **+ Bag** quick-add button.

## 3. Product Modal & Hover-Lifting "Key Benefits" List
- Centered 2-column modal (\`max-width: 940px\`, \`border-radius: 24px\`, blurred backdrop) displaying the large glass bottle, 5-star review pill, batch code, volume selector pills (live price update), and a 2×2 **Key Benefits** grid.
- **Key Benefits Hover Interaction:**
  - Apply a subtle scaling hover effect to every \`Key Benefits\` list item (\`.benefit-item\`) so each item smoothly lifts and shifts colour on hover or keyboard focus:
  - Rest state: \`background: #F7F4EE\`, \`border: 1px solid rgba(28,25,23,0.11)\`, \`transform: translateY(0) scale(1)\`.
  - Hover / Focus state (\`280ms cubic-bezier(0.22, 1, 0.36, 1)\`): \`transform: translateY(-4px) scale(1.024)\`, \`background-color: #E9F0E6\`, \`border-color: #244035\`, \`color: #244035\`, \`box-shadow: 0 12px 24px rgba(36, 64, 53, 0.12)\`.
  - Inside each item, the 30×30 linear icon badge smoothly fills botanical sage (\`#244035\`) with ivory stroke and scales \`1.08\`, while the secondary line deepens to \`#2E4C40\`.

## 4. Professional Add to Cart Flow & Slide-In Cart Drawer
- **Modal Cart Bar:** Pill quantity stepper (\`− / + \`, 1–9) beside a full-width primary **Add to Bag — $XX.XX** button.
- **Multi-Stage Feedback:**
  1. Clicking switches the button into a \`520ms\` spinner state (\`Adding to bag…\`).
  2. Launches a parabolic flying product dot arc from the button to the navbar Bag icon (\`640ms\`).
  3. Button shifts to botanical confirmation (\`✓ Added to Bag\`), the navbar badge pops (\`scale 1 -> 1.42 -> 1\`), and a floating bottom toast offers 1-click **View Bag →**.
- **Slide-In Cart Drawer:** Right-anchored \`420px\` drawer with a live **Complimentary Express Shipping** progress meter ($100 threshold), item rows with mini bottle thumbnails, volume labels, inline \`− / +\` steppers, remove controls, live shipping/subtotal calculation, and a **Proceed to Checkout** reservation state.`;

export const TARGO_HERO_PROMPT = `# Prompt: Recreate the Targo hero + about sections

Build a single-page site with exactly two sections. Font: **Quantico** (Google Fonts, weights 400 + 700), fallback 'Arial Narrow', sans-serif. Accent color: **#15BCDF** (hover #3fd0ef, border #0fa3c2). Page/body background: **#F2F1F0**. Text colors: headings #2b3033, nav links #3a3a3a, body gray #6b6f72. All headings uppercase, letter-spacing 0.01em, line-height 0.98.

## Section 1 — Hero (min-height: 100svh, background #F2F1F0, overflow hidden)

**Background video** (absolutely positioned, pointer-events none, no crop — objectFit: contain, height auto):
\`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_050407_500d0339-ab28-41c1-9688-132a74a3b5aa.mp4\`
- Desktop: top 0, right -20%, width 99%.
- Mobile (≤700px): top 0, left -12%, width 119%.
- Attributes: autoplay, muted, loop, playsinline, preload auto. Robustness: retry \`video.play()\` every 1s and on first document click/touchstart (always set muted before play, swallow rejections).
- Desktop only: a scrim overlay on the left 70% of the section, \`linear-gradient(90deg, #F2F1F0 0%, #F2F1F0 55%, rgba(242,241,240,0.85) 78%, rgba(242,241,240,0) 100%)\`, no scrim on mobile.

**Navbar** (relative, flex, wrap, gap clamp(20px,5vw,56px), padding clamp(20px,3vw,38px) clamp(20px,4vw,48px) 0):
- Logo: 38px dark (#111) circle containing a white 20×8px ellipse rotated -25°, next to lowercase word "targo" (font-size clamp(22px,5vw,30px), weight 400, color #111, letter-spacing -0.5px).
- Links HOME / ABOUT / CONTACT US: bold 700, font-size clamp(12px,2.4vw,15px), letter-spacing 0.06em, color #3a3a3a, nowrap, gap 34px. Hidden on mobile.
- Right-aligned "Contact us" button (desktop only): transparent, **no border**, white text, uppercase, letter-spacing 0.14em, padding 14px 26px, chamfered corners via \`clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))\`, with a white stroked mail-envelope SVG icon (17×13, stroke-width 1.4). Hover: background rgba(255,255,255,0.14).
- Mobile: hamburger button (3 white 22×2px bars, gap 5px) replacing links + contact button; tapping toggles a stacked menu of the 3 links (dark #1a1c1e, bold, gap 18px).

**Headline** (h1, 6 staircase lines, uppercase, weight 700):
\`\`\`
SCALING
THE
PLATFORM
        FOR
        YOUR
        BUSINESS   ← this line in #15BCDF
\`\`\`
Last three lines indented by \`min(238px, 28vw)\`.
- Desktop: padding \`min(clamp(40px,9vw,120px),9vh) 20px min(clamp(24px,4vw,44px),5vh) clamp(20px,9vw,118px)\`; font-size \`min(clamp(34px,7.6vw,80px), 9.2vh)\` (vh caps keep headline + button inside 100vh on short monitors).
- Mobile: margin-top 360px (text sits below the video), padding \`0 20px 28px 20px\`, font-size \`clamp(34px,10vw,56px)\`.

**CTA button** "GET STARTED" under the headline, left edge aligned with the FOR/YOUR/BUSINESS indent (left padding \`calc(clamp(20px,9vw,118px) + min(238px,28vw))\`, bottom padding \`min(clamp(36px,6vw,80px),7vh)\`). Style: background #15BCDF, border 1px solid #0fa3c2, dark text #1a1c1e, uppercase, weight 700, letter-spacing 0.14em, padding 18px 34px, font-size clamp(13px,2.2vw,16px), chamfered corners \`clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))\`, glow \`box-shadow: 0 0 0 1px rgba(21,188,223,0.35), 0 10px 30px -12px rgba(15,163,194,0.6)\`, trailing 22×1px dark line. Hover: background #3fd0ef, stronger glow.

## Section 2 — About (flex, wrap, align center, gap 40px)

Background: \`linear-gradient(180deg, #F2F1F0 0%, #F7F6F8 18%, #F7F6F8 100%)\` (smooth handoff from hero). Padding: \`clamp(60px,10vw,140px) 0 clamp(30px,5vw,70px) clamp(20px,9vw,118px)\` — **no right padding** so the media touches the right screen edge.

**Left column** (flex 1 1 420px, min-width 300px):
- h2, two staircase lines: "ABOUT" then "BUSINESS" in #15BCDF indented by \`min(160px,18vw)\`. Font-size clamp(34px,6.5vw,72px), weight 700, uppercase.
- Paragraph (max-width 520px, margin 32px 0 0 min(160px,18vw), font-size clamp(14px,1.6vw,17px), line-height 1.7, color #6b6f72), text verbatim:
  "Targo builds the testing infrastructure modern teams rely on. From automated pipelines to full-scale QA audits, we make sure your software ships fast and breaks nothing. Hundreds of releases, zero surprises."
- "LEARN MORE" button, identical style to the hero CTA, margin 36px 0 0 min(160px,18vw).

**Right column** (flex 1 1 360px, min-width 280px, justify-content flex-end, position relative):
- Video, width 100%, max-width 644px, height auto, flush to the right edge:
  \`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_063501_2e2c8971-de1e-473a-8611-a0c9ae7ee186.mp4\`
  Same attributes + autoplay-retry logic as the hero video.
- Overlay rectangle exactly covering the video (absolute, top 0, right 0, width 100%, max-width 644px, height 100%): background **#15BCDF** with \`mix-blend-mode: hue\`, pointer-events none, z-index 1 (tints the video cyan).

## Global
- \`body { margin: 0; background: #F2F1F0; }\`; links: color #3a3a3a, no underline, hover #000.
- Mobile breakpoint: 700px (JS-driven via window.innerWidth + resize listener, or media queries).
- No other sections, no footer.`;

export const VAULT_PASSWORD_HERO_PROMPT = `Build a password manager landing page hero section using React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React icons. Here is every specification:

---

### Fonts

- **Heading font:** "Helvetica Now Display Bold" -- load via this stylesheet in \`index.html\`:
  \`\`\`
  <link href="https://db.onlinewebfonts.com/c/04e6981992c0e2e7642af2074ebe3901?family=Helvetica+Now+Display+Bold" rel="stylesheet">
  \`\`\`
- **Body font:** "Inter" (weights 300-900) -- load via Google Fonts in \`index.css\`:
  \`\`\`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
  \`\`\`

### CSS Variables (defined in \`:root\` in \`index.css\`)

\`\`\`
--font-heading: 'Helvetica Now Display Bold', sans-serif;
--font-body: 'Inter', sans-serif;
--color-text: #192837;
--color-accent: #7342E2;
--color-login-bg: #F2F2EE;
\`\`\`

Global reset: \`* { box-sizing: border-box; }\`, body uses \`var(--font-body)\`, \`var(--color-text)\`, margin/padding 0.

---

### Background

Full-viewport looping background video, absolutely positioned, covering the entire page with \`object-cover\`. URL:

\`\`\`
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_131516_eca35265-ea66-4fbd-8d52-22aae6e1a503.mp4
\`\`\`

Attributes: \`autoPlay\`, \`muted\`, \`loop\`, \`playsInline\`. Classes: \`absolute inset-0 z-0 w-full h-full object-cover\`.

---

### Logo (inline SVG component)

A custom geometric SVG logo, 32x32, viewBox \`0 0 256 256\`, fill \`#192837\`:

\`\`\`
M 64 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 L 128 64 L 128 64.5 L 161 32 L 192 0 L 256 0 L 256 64 L 192 128 L 128 128 L 128 192 L 96 223 L 63.5 256 L 0 256 L 0 192 Z M 256 192 L 224 223 L 191.5 256 L 128 256 L 128 192 L 192 128 L 256 128 Z
\`\`\`

---

### Navbar

- Max-width \`1280px\`, centered with \`margin: 0 auto\`.
- Padding: \`px-5 sm:px-8 py-4 sm:py-5\`.
- \`relative z-10\`, flexbox with \`justify-between\`, \`items-center\`.
- **Left:** Logo component.
- **Center (desktop, hidden on mobile \`md:flex\`):** 5 nav links -- "Vault", "Plans", "Install", "News", "Help". Each is \`text-sm font-medium\`, color \`var(--color-text)\`, \`transition-opacity hover:opacity-70\`, gap-8.
- **Right (desktop, hidden on mobile \`md:flex\`):** Two pill buttons with \`gap-3\`:
  - "Start For Free": background \`#7342E2\`, white text, \`text-sm font-semibold px-5 py-2.5 rounded-full\`, hover shadow, active scale-95.
  - "Sign In": background \`#F2F2EE\`, text \`var(--color-text)\`, same sizing/rounding.
- **Mobile (\`md:hidden\`):** Hamburger button using Lucide \`Menu\` icon (24px). Toggles to \`X\` icon when open.

---

### Mobile Menu (slide-in sheet)

Uses Framer Motion \`AnimatePresence\`. Two layers:

1. **Backdrop:** Fixed overlay, \`rgba(25,40,55,0.35)\` background, \`backdrop-blur(4px)\`. Fades in/out over 0.3s. Clicking dismisses the menu.

2. **Sheet:** Fixed, right-aligned, \`width: min(88vw, 360px)\`, \`height: 100dvh\`, background \`#CFC8C5\`, box-shadow \`-12px 0 48px rgba(25,40,55,0.18)\`. Slides in from right with custom cubic bezier \`[0.22, 1, 0.36, 1]\` over 0.45s; exits with \`[0.55, 0, 1, 0.45]\` over 0.35s.

   Contents:
   - **Header:** Logo + circular close button (40x40, background \`rgba(25,40,55,0.1)\`, X icon 20px), with \`whileTap={{ scale: 0.9 }}\`.
   - **Divider:** 1px line, \`rgba(25,40,55,0.12)\`, margin \`0 24px\`.
   - **Nav links:** Each link staggers in from right (x: 24 to 0, delay \`0.18 + i * 0.07\`, duration 0.4s). Font size \`1.1rem\`, rounded-xl, hover \`bg-black/10\`.
   - **CTA buttons:** Same "Start For Free" (\`#7342E2\`) and "Sign In" (\`#F2F2EE\`) as desktop, full-width, \`py-3.5 rounded-full\`, font size \`0.95rem\`.

---

### Hero Content

- Centered container, max-width \`1280px\`, \`relative z-10\`.
- Padding top: \`clamp(40px, 8vw, 72px)\`, bottom \`48px\`.
- Inner content wrapper: max-width \`660px\`, centered.

**Heading (\`<h1>\`):**
- Font: \`var(--font-heading)\`.
- Size: \`clamp(1.65rem, 5vw, 3rem)\`.
- Line-height: \`1.05\`, letter-spacing: \`-0.01em\`.
- Color: \`var(--color-text)\`.
- Text-align: center.
- Two lines:
  - Line 1 (nowrap): \`Lock\` [Zap icon 24px] \`Down Your\` [LockKeyhole icon 24px] \`Passwords\`
  - Line 2: \`with Ironclad Security\` [Fingerprint icon 24px]
- All inline icons: color \`#192837\`, \`display: inline\`, \`verticalAlign: middle\`, \`position: relative\`, \`top: -2px\`, margin \`0 4px\` (Fingerprint has \`marginLeft: 6px\` only).
- Animates: fade-up from \`y: 28\`, \`opacity: 0\`, duration 0.6s, ease \`[0.22, 1, 0.36, 1]\`, delay \`0 * 0.15\`.

**Subtext (\`<p>\`):**
- Font: \`var(--font-body)\`.
- Size: \`clamp(0.9rem, 2.5vw, 1.1rem)\`.
- Color: \`var(--color-text)\` at \`opacity: 0.8\`.
- Max-width: \`560px\`, line-height \`1.65\`, text-align center.
- Copy: "Zero stress, total control. Unbreakable storage, one-tap access, and pro-grade tools for your non-stop world."
- Animates: same fade-up, delay \`1 * 0.15\`.

**CTA Button:**
- Pill button (\`borderRadius: 50px\`), background \`#7342E2\`, white text.
- Size: \`clamp(0.9rem, 2vw, 1rem)\`, padding \`17px 24px\`, min-width \`210px\`.
- Box-shadow: \`0 4px 24px rgba(115,66,226,0.28)\`.
- Flexbox with \`justify-between\`, gap \`32px\`.
- Label: "Get It Free" with \`ArrowRightCircle\` icon (20px) on right.
- Hover: \`scale: 1.04, brightness(1.1)\`. Tap: \`scale: 0.96\`.
- Animates: same fade-up, delay \`2 * 0.15\`.

---

### Animation System (Framer Motion variants)

All hero elements use a shared \`fadeUp\` variant:
\`\`\`
hidden: { opacity: 0, y: 28 }
visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] } })
\`\`\`

---

### Dependencies

- \`react\`, \`react-dom\` (v18)
- \`framer-motion\`
- \`lucide-react\` (icons: ArrowRightCircle, Zap, LockKeyhole, Fingerprint, Menu, X)
- Tailwind CSS 3 with default config, no custom theme extensions
- Vite + TypeScript`;

export const NOA_SEA_RING_PROMPT = `# Noa Ellsworth — Sea Ring Portfolio: exact recreation prompt

Build a two-view, single-file portfolio site (one \`index.html\`, vanilla HTML/CSS/JS, no frameworks, no build step) for a fictional product engineer called **Noa Ellsworth**. View one, **Home**, is a full-screen stage: a serif sentence and three stats across the top, and below it a large rounded panel showing a looping video of a sunlit turquoise sea with white flowers, inside which a 3D cylindrical ring of 16 landscape website-preview video cards surrounds the viewer and spins with the wheel, drag and touch. View two, **Build**, is a rounded panel with the same sea video behind a centred two-line headline and a fill-in-the-blanks project brief card. A full-screen loader opens the site: the name "Noa." rises letter by letter, a percentage odometer counts up while the card posters load, the cards assemble into a small tilted ring, then the ring expands to wrap the viewer while the loader fades, the panel's clip closes to its rounded frame and "Noa." flies into the nav wordmark. Every value below is taken from the shipped source; reproduce it exactly.

---

## 1. Media (all remote, use these exact URLs)

Image proxy wrapper used for every still image: \`https://images.higgs.ai/?default=1&output=webp&url=<URL-encoded source>&w=<width>&q=85\`.

Base for generated media: \`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/\` (call it CF). Base for preview videos: \`https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/\` (call it R2).

| Asset | Source | Used as |
|---|---|---|
| Sea plate (still) | CF + \`hf_20261111_224417_17e8d78c-9384-4a50-93b4-92510f1957db.png\` (2688×1520, 16:9), through the proxy at w=2048 | Poster/fallback image of the scene on both views |
| Sea loop video | CF + \`hf_20261111_232613_bf108dd9-dc98-4729-9163-748475f20b61.mp4\` (1276×720, h264, 24 fps, 5.04 s, no audio; Kling 3 loop: waves rolling, sun glitter flickering, white flowers swaying; first frame = last frame) | Scene video on both views, played over the still |

The 16 ring cards, in this exact order (slot data). Poster = CF + \`<poster id>.png\` through the proxy at w=720. Video = R2 + path. Link = \`https://motionsites.ai/?prompt=<slug>\`. Ratio = native video width ÷ height.

| # | Title | Slug | Video path | Poster id | Native size | World |
|---|---|---|---|---|---|---|
| 01 | Look Circle | look-circle | aaaf/look-circle-hero.mp4 | hf_20261111_034848_928e6733-ce60-48f4-9a65-14dc76a1d74b | 1600×900 | brand |
| 02 | Video Studio | video-studio | aaaf/kolibrie-landing.mp4 | hf_20261110_232427_5e9a291a-5c3e-4f0e-9506-06fedc0020f4 | 1440×810 | build |
| 03 | Balloon Drop | balloon-drop | aaaf/balloon-drop-hero-edge.mp4 | hf_20261109_030427_0961b20a-ba6b-4094-8ea2-de5916dfa0b3 | 1600×900 | brand |
| 04 | Fox Couture | fox-couture | aaaf/fox-couture-hero.mp4 | hf_20261107_154307_13b28214-7ca8-4b2a-b8aa-a2f84e7cfcec | 1440×900 | brand |
| 05 | Laptop Portfolio | laptop-portfolio | aaaf/laptop-portfolio.mp4 | hf_20261111_030305_aa366bc0-85e3-4f61-82c1-cbf8ae8217a3 | 1440×810 | build |
| 06 | Ink Portfolio | ink-portfolio | aaaf/ink-portfolio.mp4 | hf_20261111_001348_8bc89068-e31a-4ccf-a6cb-893ff11c134f | 1440×810 | build |
| 07 | Clothing Rail | clothing-rail | aaaf/clothing-rail-hero.mp4 | hf_20261108_064619_5aab2bf3-3e14-41b3-9421-250f3c9eac47 | 1500×1000 | brand |
| 08 | Spin Product | spin-product | aaaf/spin-product-hero.mp4 | hf_20261107_113531_66f5b631-47f4-45da-8094-29dc04544d61 | 1500×1000 | brand |
| 09 | Sphere Gallery | sphere-gallery | aaaf/sphere-gallery.mp4 | hf_20261111_011719_6594eb98-1eff-4903-9888-f4617764070d | 1440×810 | learn |
| 10 | Video Editor | video-editor | aaaf/glaze-motion.mp4 | hf_20261110_223913_74dc89fd-5948-4da9-8749-3bcd3f40fd8d | 1440×810 | build |
| 11 | Card Story | card-story | aaaf/kinestra-card-story-v2.mp4 | hf_20261108_020030_b8d50a01-c927-44a4-ad51-ab48c283c9d5 | 1440×900 | learn |
| 12 | Year Recap | year-recap | aaaf/halftone-recap.mp4 | hf_20261107_001441_a517a376-cfaa-415e-95d8-ea8b61c1727c | 1440×900 | learn |
| 13 | Future Fashion | future-fashion | aaaf/orbe-future-mode.mp4 | hf_20261106_084953_1d74b316-6fa3-4558-a532-462e7ae8d559 | 1440×900 | brand |
| 14 | VHS Archive | vhs-archive | aaaf/vhs-arc-hero.mp4 | hf_20261105_045553_51e4ba42-a8a4-4702-ad5f-18c0e2a5ba85 | 1600×900 | learn |
| 15 | Moss Island | moss-island | aaaf/mossline-hero.mp4 | hf_20261106_032528_99eb9a00-a553-40b6-8b97-017e918971c6 | 1600×900 | build |
| 16 | Outfit Carousel | outfit-carousel | aaaf/try-the-look-hero.mp4 | hf_20261105_051536_4f458170-47a1-440e-a08c-8ed434394ce8 | 1600×900 | brand |

The three "worlds" (one per sentence choice) and their colours:

| World | Label | Colour (\`--world\`) | Text on it (\`--on\`) | Preview blurb |
|---|---|---|---|---|
| build | BUILD | #3AA8D0 | #04121A | Software for startups, from first sketch to a shipped product. |
| brand | BRAND | #EEF4F6 | #0A0E11 | Showreels and launch sites for labels that want to move. |
| learn | LEARN | #9ED8E4 | #0E2A3B | Free toolkits and breakdowns for learners, one site at a time. |
| ai (4th choice) | NOA'S ASSISTANT | marker #9ED8E4 with #0A0E11 text; preview card #05090C | white | Answers about projects, rates and timelines, in Noa's own words. |

## 2. Fonts

Load from Google Fonts or self-host the latin woff2 files (the shipped standalone embeds them as base64):

- **Newsreader**, variable, weight axis 300–500, normal style (\`https://fonts.gstatic.com/s/newsreader/v26/cY9AfjOCX1hbuyalUrK4397yjA.woff2\`). Serif for the wordmark, the sentence, stats numbers, card titles, preview text, headline, brief sentence and logos.
- **Geist Mono**, variable 100–900 (\`https://fonts.gstatic.com/s/geistmono/v6/or3nQ6H-1_WfwkMZI_qYFrcdmg.woff2\`). Nav links, labels, kickers, loader caption and odometer, card chips, send button.
- **Geist**, variable 100–900 (\`https://fonts.gstatic.com/s/geist/v5/gyByhwUxId8gMEwcGFU.woff2\`). Body default and small preview paragraph.

All with \`font-display: swap\`. Stacks: serif = "Newsreader", Georgia, serif; mono = "Geist Mono", ui-monospace, monospace; sans = "Geist", system-ui, sans-serif.

## 3. Head and tokens

- Title: \`Noa Ellsworth | Product engineer, site builder, creator\`. Meta description: "Noa Ellsworth builds software for startups, showreels for labels and free toolkits for learners. A ring of recent motion sites floating over a sunlit sea." Viewport \`width=device-width, initial-scale=1\`.
- Favicon: inline SVG data URI, 32×32 rounded square (rx 8) filled #0A0E11 with a Georgia "N." 17px in #EEF4F6 centred at y 22.
- **Dark mode.** \`html { color-scheme: dark }\`. Colour tokens: paper (page background) #0A0E11, paper-deep #111920, surface #141C22, ink (main text) #EEF4F6, ink-soft #9FB4BF, ink-muted #647C8A, line rgba(238,244,246,.14), accent (underlines, focus, links; "clay" token) #3AA8D0, button blue ("btn" token) #1E86AC (hover #2597C0), aqua ("sage" token) #9ED8E4, night #05090C, on-sky text #0E2A3B (used only where text sits directly on the bright sky image). The sea image and video are unchanged; only the UI around them is dark.
- Main ease: cubic-bezier(.22,1,.36,1).
- Grain: an inline SVG data URI, 160×160, \`feTurbulence type=fractalNoise baseFrequency=.9 numOctaves=3 stitchTiles=stitch\` on a full rect. Used twice: a fixed full-page overlay (\`body::before\`, inset −50%, opacity .045, blend mode screen, z 200, no pointer events) and inside each scene layer (see 6).
- Page: background paper, text ink, Geist, antialiased. \`html, body { overflow-x: clip; max-width: 100% }\` so nothing can ever create a horizontal scrollbar. While the Home view is shown the body is \`overflow: hidden; overscroll-behavior: none; height: 100svh\` (the wheel spins the ring instead of scrolling).

## 4. Scaling system

One design unit: \`--u = min(100vw, 160svh) / 1440\` (a 1440×900 frame). Every desktop measurement below is "N u" = N × --u. At ≤820 px the unit becomes \`100vw / 390\` and the phone rules in section 9 apply.

## 5. Nav (both views)

A 92u-tall flex row, space-between, padding 0 46u 0 45u, z 50.

- Left: the wordmark link "Noa Ellsworth." (href #home, goes to Home). Newsreader 40u, letter-spacing −0.02em, line-height 1. It is two inline-block spans: "Noa" (class wmFirst, the fly-in target) and "&nbsp;Ellsworth." (fades in).
- Right: "HOME / BUILD". Geist Mono 13u, letter-spacing .1em, uppercase, ink-soft, gap 10u between items; the "/" is ink-muted. Each link has 3px bottom padding and a 1.5px accent underline (scaleX 0 → 1 from the left, .5s main ease) shown on hover and on the current page (aria-current="page"), which is also ink coloured. Home is current on load.
- During the intro, everything except "Noa" is at opacity 0 and fades in over .9s when the intro ends; "Noa" is hidden until the flying loader name lands on it.

## 6. Home view (desktop 1440×900)

The stage is a flex column, height 100svh − 92u.

**6a. Top row.** Grid with columns \`1fr auto\`, column gap 40u, padding 8u 46u 26u 45u, z 4.

- Sentence (left): Newsreader 400, 45u, line-height 50u, letter-spacing −0.005em, max-width 800u, three lines with forced breaks: "I craft products for **startups**⁰¹," / "showreels for **labels**⁰² and free toolkits" / "for **learners**⁰³. Or just **chat with Noa**⁰⁴." Each plain word is wrapped in a word mask (inline-block, overflow hidden, 0.08em bottom padding offset by −0.08em margin) whose inner span starts at translateY(110%). The four bold items are "choices": inline, nowrap links (startups → Build view; the others stay on Home), each containing a marker (absolute, inset .1em −.12em −.02em, background = its world colour, scaleX 0 from the left), the masked words, an underline bar (absolute, bottom .02em, height max(2px, .05em), accent colour, scaleX 0 from the left), and a superscript number 01–04 (Newsreader, max(10px, .34em), vertical-align top, nudged up .05em, ink). Punctuation directly after a choice (",", ".") is placed inside that choice so it can never wrap to the start of the next line. Each word gets a stagger delay of 0.05 s + 0.035 s × its index across the whole sentence; underlines and superscripts reuse the index at that point.
- Stats (right): a definition list with a 1px line on its left and 39u left padding; three columns, each with 28u side padding (none on the outer edges) and 1px lines between them. Each column is number above label: number Newsreader 38u, line-height 1, letter-spacing −0.02em, tabular figures; label Geist Mono 12u, letter-spacing .14em, uppercase, ink-soft, 14u gap. Values: **11.4M+** PLAYS, **38.2K** COMMUNITY, **24.9K** MEMBERS. Each column starts at opacity 0 and translateY(14px) and fades up over .9 s main ease with delays .35 s, .45 s, .55 s.

**6b. World frame (the rounded scene panel).** Fills the rest of the stage: flex 1, margin 0 16u 22u, border-radius 22u, clip-path inset(0 round 22u), background paper-deep, isolation isolate. On a 1440×900 screen it runs from about y 255 to y 878. The clip-path animates over 1.1 s cubic-bezier(.5,0,.1,1). During the intro it carries an "open" state whose clip-path is a negative inset reaching the viewport edges (top/left/right/bottom distances measured in JS and set as --ft/--fl/--fr/--fb), with no rounding, so the forming ring is never clipped; at reveal the open state is removed and the clip shrinks to the rounded frame. While entering it has z 101 and a transparent background; once not open it is overflow hidden. Layers inside, back to front:

1. Scene layer (z 0, inset −4%, so it can drift with the pointer): the sea still (object-fit cover, object-position 50% 62%) and over it the sea loop video (same fit and position, muted, loop, playsinline, preload none, opacity 0 → 1 over .8 s once it fires "playing"). A grain overlay sits on top (inset −4%, opacity .07, a 0.9 s steps(5) jitter loop through translate (0,0) → (−3%,2%) → (2%,−3%) → (−1%,−2%) → (3%,1%) → (0,0)).
2. Back petals (z 1).
3. The ring wall (z 2), see 6c.
4. Mist layer (z 3): left/right −6%, bottom −4%, height 46%, two white radial gradients (60%×70% at 18% 100%, rgba(250,252,253,.78) fading by 70%; 55%×60% at 82% 100%, rgba(250,252,253,.7) by 72%) plus a linear gradient to top from rgba(246,250,251,.55) to transparent at 75%. It starts at opacity 0 and translateY(18%) and rises to opacity .92 over 1.6 s (opacity over .9 s) at reveal.
5. Front petals (z 3) and light motes (z 4).

The scene layers (sky, mist, both petal layers, motes) stay at opacity 0 until reveal and then fade in over .9 s.

**Petals** (same data as the reference): leaf-shaped spans (border-radius 80% 0, height = 0.62 × width, opacity .85, shadow 0 1px 3px rgba(14,42,59,.18)), colours alternating white #FFFFFF and pale aqua #D6EEF3. Each item is [left %, top %, width px, duration s, delay s, layer]: back layer — [4,14,9,29,0], [14,4,7,34,−12], [24,26,8,31,−21], [36,10,6,37,−5], [46,30,9,27,−16], [56,6,7,33,−27], [66,20,8,30,−9], [76,2,6,36,−24], [86,24,9,28,−3], [94,12,7,35,−18], [30,44,6,39,−31], [60,40,7,32,−13]; front layer — [10,50,14,23,−6], [40,62,12,26,−19], [70,56,16,21,−11], [88,46,13,24,−2], [52,70,11,28,−23]. Colours by list position: white, aqua, white, aqua… (the original alternation: back items 1,3,5,7,9,11 white, 2,4,6,8,10,12 aqua; front items aqua, white, white, aqua, aqua). Every third petal (index % 3 = 0 within its layer) uses the mirrored keyframes. Drift keyframes (linear, infinite): 0% opacity 0, translate(−6vw,−12vh) rotate 0; 8% opacity .85; 50% translate(14vw,18vh) rotate 260deg; 92% opacity .85; 100% opacity 0, translate(34vw,46vh) rotate 540deg. Mirrored: 0% (6vw,−12vh); 50% (−12vw,16vh) rotate −240deg; 100% (−28vw,44vh) rotate −500deg.

**Motes**: 14 round glows (radial-gradient white f2 → #bfeaf3 at 45% → transparent at 70%), items [left %, top %, size px, duration s, delay s]: [8,62,10,14,−2], [18,40,6,18,−9], [27,70,14,16,−5], [36,52,8,20,−13], [44,30,5,17,−3], [53,66,12,15,−11], [61,44,7,19,−7], [69,74,16,14,−1], [77,36,6,21,−15], [85,58,11,16,−8], [92,46,7,18,−4], [13,82,9,22,−17], [48,84,13,17,−6], [72,22,5,23,−19]. Keyframes ease-in-out infinite: 0% opacity 0 scale .6; 20% opacity .9; 50% opacity .55, translate(14px,−9vh) scale 1; 80% opacity .85; 100% opacity 0, translate(−6px,−20vh) scale .7.

**Pointer parallax**: on fine pointers only (and not with reduced motion), pointer x and y are mapped to −1…1 across the window and smoothed by a spring (stiffness 40, damping 18, mass 1). Each layer is translated by (−x × depth, −y × depth × 0.5) px with depths: scene 10, back petals 22, mist 34, motes 40, front petals 48. The Build panel's scene and petals use the same parallax.

**6c. The ring of cards.**

Structure: the wall fills the frame (cursor grab, touch-action pinch-zoom, no text selection). Inside it a "lens" box (absolute, inset −100vh 0, carries the CSS perspective) contains the ring centre: a zero-size element at 50%/50% with preserve-3d and transform translate(--intro-x, --intro-offset) rotateZ(--intro-roll) rotateX(--intro-tilt) scale3d(s, s, --intro-sz), where s = wall-scale × --intro-scale and wall-scale = 1.1 on desktop (0.9 when the viewport is ≤760px tall, 0.8 on phones).

Cards: 16 slots, one per site. Each card is an anchor (opens the motionsites link in a new tab), height 160 px and width 160 × the site's ratio (so 284 px for 16:9, 256 px for 16:10, 240 px for 3:2), positioned with its centre on the ring centre (top −80 px, left −width/2), preserve-3d, starting at opacity 0. Inside: a tilt wrapper (preserve-3d), a frame (inset −9px, 3px border in the world colour, radius 24px, glow 0 40px 80px −30px world colour, clip-path inset(0 100% 0 0 round 24px) that opens to full in .55 s on hover), and the face (radius 16px, overflow hidden, backface hidden, navy #0E2A3B fill, shadow 0 18px 36px −24px rgba(0,0,0,.45), and a reflection below it: \`-webkit-box-reflect: below 10px linear-gradient(transparent 52%, rgba(255,255,255,.32))\`). The face holds the poster image (cover), the preview video (cover, muted, loop, playsinline, preload none, opacity 0 → 1 over .4 s on "playing"), a chip at bottom-left (14px in, pill, rgba(0,0,0,.45) background, white Geist Mono 13px, a 6px dot in the world colour, text "No. 01" … "No. 16"; it fades out on hover), and a label bar (12px from left/right/bottom, padding 11px 14px, radius 12px, world colour background, \`--on\` text; contents: world label in Geist Mono 500 12px .12em tracking, the site title in Newsreader 22px truncated, and an "↗" that springs from translate(−6px,6px) to 0 over .5s cubic-bezier(.34,1.56,.64,1) with .15 s delay; the bar is revealed by clip-path from the left over .5 s with 50 ms delay on hover). A paper-coloured overlay on the face rises to opacity .6 on cards whose world is not the one currently focused by the sentence hover.

Slot → site mapping: slot e shows site \`((e − a·16 + min(3, N−1)) mod N + N) mod N\`, where a = floor((360e/16 + rotation + 180) / 360) and N = 16 (with exactly 16 sites this is a stable offset of 3; during the intro rotation is treated as 0). Slot angle: \`angle(e) = ((((360e/16 + rotation + 180) mod 360) + 360) mod 360) − 180\`.

Ring geometry for expansion e ∈ [0,1] (e = 0 small intro ring, e = 1 final ring):
- tilt = −22 × (1 − e) degrees
- radius = 460 + 1340 × e
- anchor = −radius × sin(tilt) + 460 × sin(−22°) × (1 − e)
- perspective = 1000 + (760 − 1000) × e (final camera distance 760)
- roll = −20 × (1 − e) degrees
- card scale = 0.52 + (2.3 − 0.52) × e²

Card placement for a slot with angle r and formation f ∈ [0,1]: n = ((r + 180) mod 360), a = n/360, i = clamp((f − 0.7a)/0.3, 0, 1), s = 1 − (1 − i)³, yaw l = −180 + n × s, effective radius c = radius − (1 − s) × a × 24, x = −sin(l) × c, z = −cos(l) × c, appear = min(1, 2.5 i). The card transform is translate3d(x, 0, z) rotateY(l deg) scale(card scale) and its opacity = appear. A card is hidden if z × cos(tilt) ≥ perspective − 70 (behind the camera), or, once the intro is complete, if |r| > 96°. If z > radius² / perspective, the face is flipped with rotateY(180deg).

Per-frame camera values (A = wall-scale × (fit + (1 − fit) × e), fit = min(1.05, (innerWidth − 32)/1240, 0.66 × innerHeight/800) ÷ wall-scale, introOff = 0.44 × innerHeight − frame centre y): --intro-offset = introOff × (1 − e) + anchor × A px; lens perspective = perspective × A px; lens perspective-origin = 50% calc(50% + introOff × (1 − e) px); --intro-tilt, --intro-roll in degrees; --intro-x = 160 × sin(roll) × A px; --intro-sz = A; --intro-scale = fit + (1 − fit) × e. (So during the intro the small ring sits centred at 44% of the viewport height, tilted and rolled, slightly to one side, and it grows into the frame.)

Rotation: a target value m and a displayed value g that follows m with a spring (stiffness 150, damping 27, mass 1). Every frame (frame factor k = dt in ms ÷ 16.67, capped at 3): an easing factor E moves toward 0.2 when the mouse is over a card (checked every third frame with elementFromPoint) and toward 1 otherwise, by min(1, 0.08 k) of the gap. If not dragging, not focused inside the wall and not reduced motion, m increases by 0.3 × E × k degrees once the intro is complete; during the intro by 0.3 × (0.5 + 0.5e) × clamp((78 − m)/20, 0, 1) × E × k (so it spins until about 78° and eases off).
- Wheel (window listener, non-passive, Home view only, ignored over inputs or with Ctrl/Meta; it always prevents page scroll): delta = the larger of deltaY/deltaX, ×16 for line mode or ×innerHeight for page mode, then m += 0.5 × clamp(delta, −480, 480). Only after the intro completes.
- Drag (mouse button 0 on the wall, after the intro): m = start m + 0.2 × (the larger-magnitude of dx, dy); moving more than 4 px marks it a drag, and a click right after a drag (within 50 ms) is cancelled; cursor shows "grabbing".
- Touch (one finger, not starting on a card or input): same 0.2 factor.
- With reduced motion the spring jumps straight to the target.
- Card hover tilt: on mouse move over a card, normalised x/y in −0.5…0.5 set targets rotateX = −20 × y, rotateY = 24 × x, translateZ = 45 px, each on its own spring (stiffness 180, damping 24); leaving resets them to 0. Applied to the tilt wrapper.
- Videos: a card's preview video plays only when formation > 0.5, |angle| ≤ 78°, the tab is visible, the Home view is shown and reduced motion is off; its src is set the first time it needs to play; it pauses otherwise. When a slot's site changes, the video is paused, its src removed and reloaded.

**6d. Sentence hover and preview card.** Only after the intro has entered. Hovering a choice marks it active and the sentence "hovering": all words drop to opacity .28 except the active choice, whose words turn the \`--on\` colour while its marker sweeps in (scaleX 0 → 1, .5 s main ease) behind it in the world colour. For build/brand/learn the stage gets a focus attribute that dims every card of another world (a page-black overlay to .6). A preview card follows the pointer: a fixed anchor translated to the pointer by springs (stiffness 260, damping 28, mass 0.6), holding a 260 px card (radius 16px, surface background #141C22, shadow 0 30px 60px −28px #000 and a 1px rgba(238,244,246,.1) ring), placed so it always stays fully on screen: by default its bottom-left corner sits 18 px right of and 22 px above the pointer; if there is not room above (it would come closer than 12 px to the top edge) it flips to 22 px below the pointer, and if there is not room on the right it flips to the left side (18 px gap); a 24 px hysteresis stops it flickering on the threshold, and the final position is clamped 12 px inside every viewport edge; its transform-origin follows the corner nearest the pointer; opacity 0/scale .85 → 1/1 (.25 s / .35 s). Its media area is 146 px tall, shows that site’s poster as its background (and as the video poster) straight away, and plays the first site of that world (Look Circle for brand, Video Studio for build, Sphere Gallery for learn); below it a meta block (12px padding 14px, 12px Geist, line-height 1.5): a Geist Mono 500 11px .1em line with an 8px world-coloured square, "BRAND · LOOK CIRCLE" style text, then the world blurb. For "chat with Noa" the card turns night (#05090C), the media hides, and it shows "Ask me anything" in Newsreader 28px white with a 2px aqua caret blinking every 1 s (step-end), label "NOA'S ASSISTANT", blurb in #9fb4bf. Leaving the sentence clears everything and pauses the preview video. Clicking "startups" opens the Build view.

## 7. Build view (desktop)

A flex column, min-height 100svh − 92u.

- Panel: margin −15u 22u 0 24u (it starts at about y 77), height 716u, radius 24u, clip-path inset(0 round 24u), overflow hidden, background paper-deep, flex column centred. Inside: the same scene layer (sea still + sea video, object-position 50% 70%, grain, parallax depth 10) and a back petal layer containing all 17 petals.
- Headline: two lines "I take startups" / "from sketch to ship.", centred, Newsreader weight 460, 88u, line-height 76u, letter-spacing −0.015em, colour #0E2A3B (dark navy: it sits directly on the bright sky, so it stays dark in dark mode for contrast), margin-top 86u. Each word is masked and rises from translateY(110%) over .8 s main ease with delay 0.15 s + 0.06 s × index when the view is entered. A visually hidden line reads "Build: software for startups".
- Brief card: margin-top 60u, width 542u, padding 28u 30u 25u, radius 16u, dark glass: surface #141C22 at 86% (color-mix) with 10px backdrop blur, shadow 0 40px 80px −40px rgba(0,0,0,.8) plus an inset 1px rgba(238,244,246,.08) ring; all its text uses the light ink tokens, column gap 14u. It fades up (opacity 0, translateY 16px → 0 over .9 s, delay .45 s). Contents:
  - Kicker "SHARE WHAT YOU'RE CREATING": Geist Mono 11u, .1em, uppercase, ink-soft.
  - Sentence in Newsreader 25.5u, line-height 41u, three lines on desktop: "I'm creating [a booking app for gyms]" / "for [coaches in Porto], and I want it" / "[in 6 weeks] by next May / when it's ready." The blanks are text inputs styled as underlines (width = characters × 0.5em, with 23 and 17 characters; 1.5px ink-muted bottom border that turns accent on focus; placeholder ink-muted). The timeline is a radiogroup of three buttons ("in 6 weeks" checked by default, "by next May", "when it's ready", with a space before the second and " / " before the third); each button is ink-muted with a button-blue (#1E86AC) highlight behind it (inset .12em −.1em .04em, radius .22em, scaleX 0 → 1 from the left over .5 s) shown on hover and when checked, which also turns its text white; clicking selects it.
  - Note "GOES TO ME@NOAELLSWORTH.COM. NOA REPLIES, ALWAYS." in the kicker style.
  - Actions row (gap 14u): two 44u round ghost buttons (inset 1px line ring, ink-soft icon 20u, ring 1.5px ink on hover) — an eight-ray asterisk ("Copy this brief": copies the composed sentence to the clipboard and shows "Brief copied" in accent mono 11u for 1.6 s) and a target/orbit icon ("Share this brief": the Web Share API, or copy as a fallback) — then the send button "Send to Noa ↗": 40u tall pill, padding 0 22u, button-blue #1E86AC background (hover #2597C0), white Geist Mono 13u. The button is magnetic: on mouse move it translates by 0.3 × the x offset and 0.4 × the y offset from its centre, resetting on leave. Submitting opens \`mailto:me@noaellsworth.com\` with subject "A new brief" and body "Hi Noa, I'm creating <what> for <who>, and I want it <when>. Could we talk?" (empty blanks fall back to their placeholders).
- Under the panel: "WORKED AT" kicker (padding 24u 53u 26u) and two wordmarks 48u apart, Newsreader 27u: a wave line icon + "Fernway" and a peak line icon + "Quill Labs" (icons 42u wide, ink-soft, 1.6px strokes). Fades up with .7 s delay.

## 8. Opening sequence (Home)

| Time | What happens |
|---|---|
| 0 | Full-screen loader (fixed, z 100, page-black #0A0E11 background, light #EEF4F6 text). Top-left (3.2vh, 4vw), "Noa." in Newsreader clamp(64px, 9vw, 150px), line-height .95, −0.03em: each letter is in a mask and rises from translateY(105%) rotate(8deg) to rest over 1 s main ease with delays 0.10 / 0.18 / 0.26 / 0.34 s. Bottom-right (4vh, 5vw): the caption types "LOADING SITES" one character every 45 ms starting at 350 ms (Geist Mono 12px, .14em, ink-soft); below it a three-digit odometer (Geist Mono clamp(80px, 12vw, 180px), −0.09em tracking, each digit a column of 0–9 that slides .7 s main ease; unused leading digits hidden) rises into its mask over .9 s with .2 s delay, followed by a small "%". Bottom-left: a 44px round skip button "↗". |
| 0–2.6 s | Formation goes 0 → 1 linearly over 2.6 s: cards sweep around the small tilted ring one after another (placement formula above) above the loader (the wall and frame are z 101 with the frame clip open and its scene layers hidden). Meanwhile the odometer counts to (posters loaded ÷ 16) × 100, each change tweened over .65 s main ease; a 9 s failsafe forces 100%. |
| reveal (formation done and all posters loaded) | The loader fades out over .9 s and is removed after 1 s; the odometer slides up out of its mask (.5 s, cubic-bezier(.6,0,.8,.4)); the frame drops its open clip and animates to the rounded frame (1.1 s); its scene layers fade in (.9 s) and the mist rises (1.6 s); expansion goes 0 → 1 over 1.9 s with cubic-bezier(.5,0,.15,1); the loader "Noa." flies to the nav's "Noa" over 1.3 s with cubic-bezier(.65,0,.35,1) (translate to the target's top-left and scale by the ratio of font sizes) while its "." fades out over .5 s; when it lands, the real wordmark and nav fade in and the flying copy is removed. |
| reveal + 1.05 s | The page is marked "entered": sentence words rise (staggered), underlines draw in (1 s, delayed .35 s after each word), superscripts fade in, stats fade up. |
| reveal + 1.9 s | Expansion complete: the ring becomes interactive (wheel, drag, hover), its slot mapping follows rotation, and the constant 0.3°/frame auto-spin starts. |

Escape, Tab or the skip button (1px rgba(238,244,246,.16) ring) jumps straight to the final state. With reduced motion, or when the page is opened directly on #build, the intro is skipped entirely.

## 9. Views and routing

The two views are sections with ids view-home and view-build (not "home"/"build", so the #build hash never scroll-jumps). Links carry data-go="home"/"build"; clicking one shows that view, hides the other, plays a .6 s opacity fade-in on the shown one, updates aria-current in the nav, pushes #home or #build to history (back/forward work), scrolls to top, re-runs the Build entrance when entering Build, and switches the sea video so only the visible view's video plays (it starts loading the first time its view is shown). Opening the URL with #build lands on Build.

## 10. Phone and tablet (≤ 820 px)

Unit becomes 100vw/390. Nav 64 px tall, padding 0 16px, wordmark 24px, links 11px with 7px gap. Home: top row becomes one column (14px row gap, padding 4px 16px 16px); the sentence is clamp(26px, 7.4vw, 32px) with line-height 1.12, the forced line breaks and superscripts are removed so it reflows naturally; stats lose the outer line, columns get 16px side padding and a 6px gap, numbers 26px, labels 10px. The frame gets margin 0 10px 10px and radius 20px; the ring's wall-scale is 0.8. Build: panel margin 0 10px, auto height with min-height 100svh − 170px, bottom padding 22px, radius 20px; headline 46px/42px with 34px top margin and 12px side padding; the brief is full width minus 24px, padding 20px 18px, radius 14px, gap 12px, kicker 10px, sentence 22px/36px with its desktop line breaks removed and blanks at 0.44em per character; ghost buttons 40px (18px icons); send 40px tall, 12px text, padding 0 18px, never wrapping; "worked at" padding 18px 20px 24px, wordmarks 22px with 34px icons and 28px gap. There is no horizontal scrolling at any width from 320 px up.

## 11. Reduced motion

\`prefers-reduced-motion: reduce\` hides the loader, stops the petals, motes and grain jitter, shows all text instantly with no transitions on masks, underlines, markers, frames or labels, keeps the scene as the still image (videos never play), keeps the ring static at its final shape, and makes wheel/drag move it directly without the spring. Changing the setting live re-applies this.

## 12. Acceptance checklist

- At 1440×900 after the intro: the sentence occupies three lines between about y 100 and y 225, the stats sit at the right behind a vertical line, the frame starts near y 255, and about seven landscape cards are visible in a gently curved row over the water with reflections, the outer ones larger and cut by the frame edge.
- The intro reads in order: name rises, count runs to 100, ring forms tilted above the loader, loader fades while the ring opens around you, the clip closes to the rounded frame and "Noa." lands in the nav.
- Wheel and drag spin the ring with spring easing; hovering a card slows the spin, tilts the card toward the cursor and reveals its frame and label; clicking opens the motionsites page.
- Hovering each sentence choice dims the rest, sweeps its marker, dims other worlds' cards and shows the matching preview; "chat with Noa" shows the dark assistant card.
- Build shows the centred headline, the brief with working blanks, radio chips, copy, share, magnetic send and mailto.
- The sea video loops on whichever view is showing; the still shows until it plays.
- No horizontal scrollbar at any size; layouts hold at 320, 390, 768, 1024×768 and 1440×900.`;

export const HINA_WARDROBE_PROMPT = `# HINA — Little Wardrobe: interactive garment-rail hero

Build a single-page, full-screen hero for a fictional children's clothing label called **HINA**. The page is one quiet studio wall with a steep diagonal clothes rail running from the top-left corner down towards the centre-right. Twelve small garments hang on it; the first one hangs large at the front-left, the other eleven hang behind it on the rail at full width, each one tucked behind the piece in front so that only its right-hand side shows, and they get smaller as they recede. A thin, very airy info column sits on the right. Visitors browse the rail (wheel, arrow keys, arrow buttons, swipe), hover a piece on the rail to see it pulled out like someone lifting a hanger to look at it, click a rail piece to bring it to the front, and click the front piece to open a detail view in which the rest of the rail closes up into a soft blurred stack behind it while a detail panel with three photo tabs slides in. Everything must feel calm, soft and premium — pastel, thin type, very wide letter-spacing, slow eased motion. Use a single HTML file with inline CSS and inline JavaScript, no frameworks, no build step.

## 1. Assets (use these exact URLs)

All images are loaded straight from their Higgsfield result links through the images.higgs.ai proxy, which converts them to WebP. Build each proxied URL as: \`https://images.higgs.ai/?default=1&output=webp&url=\` + the URL-encoded result link + \`&w=<width>&q=85\`. Do not download, crop or re-host any of them; every piece is shown with CSS background-size and background-position crops of the sheets below.

| Asset | Result link (encode it into the proxy URL) | Proxy width | Native size | What it is |
|---|---|---|---|---|
| Garment sprite sheet (transparent) | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_121624_09fa35c4-680e-46a5-b6a9-8acd429bce67.png | 3312 | 3312 × 2480 | A 4 × 3 grid of twelve children's garments, each on a small natural-wood hanger with a silver hook, background removed (true alpha). Used for every rail piece and for the "On hanger" tab of pieces 2–12. |
| Smock-dress detail sheet | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_121448_68442996-20c3-4f65-8f3d-56d2b6df8152.png | 2048 | 2048 × 2048 | A 2 × 2 grid of photos of piece 1 (the periwinkle smock dress): top-left back view on its hanger, top-right smocking close-up, bottom-left fabric weave macro, bottom-right a flat lay (unused). Cells are about 1007 px with ~34 px white gutters; cell origins are (0,0), (1041,0), (0,1041), (1041,1041). |
| Fabric close-up sheet | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_132947_dc18692c-66e4-447b-a11e-167b3bcadefb.png | 3312 | 3312 × 2480 | A 4 × 3 grid of square fabric macros, one per piece, in the same order as the sprite sheet. Column x-ranges: 0–805, 836–1638, 1668–2476, 2506–3311. Row y-ranges: 0–803, 834–1633, 1664–2479. |
| Detail close-up sheet | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261113_132948_27322be0-e8d1-436a-a229-09ef6371cb98.png | 3312 | 3312 × 2480 | A 4 × 3 grid of square detail close-ups (collars, buttons, frills, straps, smocking), one per piece, same order. Column x-ranges: 0–811, 842–1640, 1671–2470, 2501–3311. Row y-ranges: 0–804, 835–1635, 1668–2479. |

**Sprite boxes on the garment sheet** (x, y, width, height of the visible garment including its hook, plus the x of the hook stem). Pieces are numbered in reading order, left to right, top to bottom.

| # | Piece | x | y | w | h | hook x |
|---|---|---|---|---|---|---|
| 1 | Smock dress (periwinkle, Peter Pan collar) | 120 | 54 | 560 | 742 | 404 |
| 2 | Muslin dress (white, flutter sleeves) | 982 | 56 | 508 | 708 | 1244 |
| 3 | Pointelle cardigan (blush) | 1792 | 62 | 558 | 588 | 2067 |
| 4 | Denim dungaree dress (periwinkle wash) | 2638 | 54 | 514 | 726 | 2893 |
| 5 | Ruffle blouse (lilac grey) | 110 | 865 | 596 | 652 | 406 |
| 6 | Broderie smock (white) | 938 | 869 | 610 | 650 | 1234 |
| 7 | Linen pinafore (blush) | 1844 | 855 | 456 | 718 | 2067 |
| 8 | Soft knit jumper (periwinkle) | 2614 | 861 | 570 | 630 | 2895 |
| 9 | Frill dress (white) | 112 | 1661 | 592 | 712 | 407 |
| 10 | Pocket pinafore (lilac grey) | 996 | 1661 | 492 | 716 | 1237 |
| 11 | Gingham dress (blush / cream) | 1832 | 1663 | 478 | 714 | 2067 |
| 12 | Quilted vest (pale periwinkle) | 2682 | 1673 | 434 | 630 | 2894 |

## 2. Font

One family only: **Noto Sans** (Google Fonts, https://fonts.google.com/specimen/Noto+Sans), the latin variable WOFF2 file covering weights 100–900: https://fonts.gstatic.com/s/notosans/v42/o-0bIpQlx3QUlC5A4PNB6Ryti20_6n1iPHjc5a7duw.woff2 . Declare it with @font-face (font-weight 100 900, font-display swap) and use it for everything with a system-ui fallback. Weights used: 300 for the logo and the product title, 400 for everything else. Turn on antialiased font smoothing. Almost all text is uppercase with very wide letter-spacing; only the product description and the panel caption are sentence case.

## 3. Head, colours and global rules

- Title "HINA — Little Wardrobe"; meta description "HINA little wardrobe: an interactive rail of soft children's clothing."; an empty data: favicon; viewport width=device-width, initial-scale=1.
- A tiny inline script in the head adds the class \`pre\` to the html element unless the visitor prefers reduced motion (this hides elements before the entrance animation).
- Colour tokens: wall #ECE6EB, ink #32333F (all main text and lines), muted #6A6B80 (secondary text), value #7173A6 (the spec values, a soft periwinkle-grey), periwinkle accent #9D9FE4, blush accent #E9ACA9. Main easing curve: cubic-bezier(.2,.75,.2,1).
- box-sizing border-box everywhere, no margins; html and body full height; body background is the wall colour and on desktop the body does not scroll (overflow hidden). Buttons inherit font and colour with no background or border.

## 4. Background wall

A fixed full-viewport layer behind everything. Two stacked backgrounds: a radial highlight (70 % × 80 % ellipse centred at 80 % / 40 %) going from #F1EBEF to transparent at 70 %, over a horizontal linear gradient #DED7DD (0 %) → #E6E0E5 (30 %) → #ECE6EB (60 %) → #EFE9ED (100 %). The effect is a soft lilac-grey studio wall that is slightly darker on the left and lightest just right of centre. There are no props, no floor and no other scenery.

## 5. Scaling system

All hero content (rail, garments and info UI) lives in one fixed **1440 × 900 px frame**, absolutely positioned at 50 % / 50 % of a fixed full-viewport stage with transform-origin top-left. Every coordinate in this brief is in frame pixels. On screens wider than 820 px the frame is scaled by \`min(max(vw/1440, vh/900), vh/870, vw/1380)\` and translated by −720 × scale and −450 × scale, so it covers the viewport but never crops the UI at the edges on unusual aspect ratios. The nav is not inside the frame: it is pinned to the viewport edges with its own unit \`--ns\` = max(0.62, min(1, vw/1440)), by which its font size, offsets, gaps and the burger width are all multiplied. Recompute both on resize.

## 6. Top navigation (fixed, viewport edges)

Height 42 px × ns, z-index above everything except the frame UI; 10.5 px × ns, letter-spacing 0.19em, ink colour.
- Left: the wordmark "HINA" at left 57 px × ns, top 9 px × ns, 24 px × ns, weight 300, letter-spacing 0.56em, line-height 1. It is a link to "/".
- Centre (horizontally centred, top 14 px × ns): four links CLOTHING, ACCESSORY, JOURNAL, ABOUT, with 35 px × ns between them. CLOTHING is active, with a 1 px ink underline 2 px below the text (stopping 0.2em short of the right end). Only CLOTHING has an href; the others are plain labels.
- Right (right 54 px × ns, top 14 px × ns): "SEARCH", then 34 px × ns gap, "MENU" followed 21 px × ns later by a three-line burger icon (25 px × ns wide, three 1 px ink lines at 0, 6 and 12 px).
- No buttons, pills, CTAs or extra items.

## 7. The rail (inside the frame)

**Rail line.** The rail is a straight line through frame space with y = 5 + 0.641 × (x − 330). Draw it as an SVG polygon in a 1440 × 900 viewBox, behind the garments: a tapered tube from x = 250 to x = 1062, 18 px thick at the left end (railY − 9 to railY + 9) narrowing to about 5.4 px at the right end (railY − 2.6 to railY + 2.8, with the bottom-right corner at x 1065). Fill it with a vertical gradient #FFFFFF → #F3F1F5 (55 %) → #C9C5D0, so it reads as a white powder-coated tube catching light from above. It runs off the top-left corner of the frame.

**Garment elements.** Create twelve absolutely positioned divs, one per piece, each sized to its sprite box (w × h), with the garment sheet as a non-repeating background at its native size (3312 × 2480 px) shifted by (−x, −y). Set each element's transform-origin to (hookX − x, 0), i.e. the top of its hook, so every scale and rotation pivots on the hook. Transitions on each piece: transform 0.55 s with the main easing curve, opacity 0.35 s ease, filter 0.55 s ease. Pieces never receive pointer events; all hit-testing is done mathematically (section 10).

**Slots.** The piece currently shown is "cur"; each piece's slot is (index − cur) mod 12, so slot 0 is the front and slots 1–11 run back along the rail. The hook x of each slot is: 352, 440, 505, 565, 620, 670, 716, 758, 796, 831, 863, 893. Fractional and negative slots interpolate linearly (a negative slot is 352 + slot × 120). The z-index is 100 − slot, so nearer pieces cover farther ones.

**Scale.** The front piece is drawn at scale 0.93. A piece behind is scaled by the hook x through this piecewise-linear table: 352 → 0.94, 435 → 0.905, 545 → 0.83, 670 → 0.70, 778 → 0.57, 878 → 0.445, 958 → 0.33, 1045 → 0.19. Scaling is uniform: never squash or skew a garment horizontally.

**Placement.** For a piece at slot j with hook x X and scale S: translate it to (X − (hookX − x) + dx, railY(X) − 9 × S + dy), then rotate(rot), then scale(S). dx, dy and rot are 0 except during the hover pull-out. The hook therefore sits just on top of the rail, and each garment hangs at full width from it. Because the pieces are drawn at full width and overlap, the viewer sees the whole front piece (its left sleeve near x 100 and its hem around y 700) and only the right-hand sides and hems of the pieces behind, getting smaller up to about x 1000. Their hems may hang slightly below the front piece's hem.

**Floor shadow.** A 600 × 60 px ellipse (radial gradient rgba(70,60,90,.14) fading to transparent) placed behind all pieces at x 52 and y = railY(352) + frontSpriteHeight × 0.93 − 26, so it sits under the front garment's hem.

## 8. Right-hand info column (desktop)

Absolutely positioned at left 1118, top 198, width 310 px. From top to bottom:
1. Counter "01 / 12": 11 px, letter-spacing 0.18em, muted, 18 px tall.
2. Product title in two lines (for example "SMOCK" / "DRESS"): 28 px below, 31 px, weight 300, letter-spacing 0.14em, line-height 35 px, minimum height 70 px, no wrapping.
3. A short rule: 36 px below, 20 × 1 px, muted at 70 % opacity.
4. Description in two lines: 24 px below, 13 px, letter-spacing 0.088em, line-height 24 px, muted, 300 px wide (for example "Soft brushed cotton with hand" / "smocking. Made for play and naps.").
5. Spec list: 54 px below, 10 px, letter-spacing 0.16em, line-height 27 px. Three rows with no wrapping: label column 117 px wide in ink (MATERIAL, COLOUR, SIZE), value in #7173A6 with letter-spacing 0.14em.
6. "VIEW DETAILS" button: 50 px below, 11 px, letter-spacing 0.2em, 7 px bottom padding and a 1 px ink underline, followed 14 px later by a 10 × 10 thin diagonal arrow icon (an up-right arrow, 1 px stroke).

**Pager** at left 1118, top 752, 270 px wide, spread with space-between: a thin left arrow (a 36 × 12 svg with a 1 px line and open arrowhead, at 55 % opacity), the counter "01 / 12" (11 px, 0.18em), and a matching right arrow. The buttons are 38 × 24 px.

**Left index** at left 40, top 250 (10 px, letter-spacing 0.18em, muted): the current number "01"; then 12 px below a 1 × 77 px track (ink at 18 %) with a solid ink fill that scales from the top to (current / 12) with the main easing over 0.55 s; then 19 px below it "12".

**Footer** at left 53, top 866: "HINA · LITTLE WARDROBE | 07", 10 px, letter-spacing 0.225em, muted.

**Hint** at left 723, top 866: "CLICK TO PEEK", a 20 × 10 double-headed thin arrow with 14 px margins, then "CLICK AGAIN TO FOLLOW", 9.2 px, letter-spacing 0.2em, muted.

The whole UI layer sits above the garments (z-index 300) but lets clicks pass through except on its own children.

## 9. Product data (12 pieces, in sprite order)

| # | Title line 1 | Title line 2 | Description line 1 | Description line 2 | Material | Colour | Size |
|---|---|---|---|---|---|---|---|
| 1 | SMOCK | DRESS | Soft brushed cotton with hand | smocking. Made for play and naps. | ORGANIC COTTON | PERIWINKLE / BLUSH / CLOUD | 2Y / 4Y / 6Y |
| 2 | MUSLIN | DRESS | Airy double gauze with little | flutter sleeves for warm days. | COTTON MUSLIN | CLOUD WHITE | 2Y / 4Y / 6Y |
| 3 | POINTELLE | CARDIGAN | Fine pointelle knit with wooden | buttons. Light and easy to layer. | COTTON KNIT | BLUSH | 1Y / 2Y / 4Y |
| 4 | DENIM | DUNGAREE | Washed soft denim with a full | skirt and adjustable straps. | COTTON DENIM | PERIWINKLE WASH | 2Y / 4Y / 6Y |
| 5 | RUFFLE | BLOUSE | Crinkled cotton with a wide | ruffle collar and puff sleeves. | COTTON CRINKLE | LILAC GREY | 2Y / 4Y / 6Y |
| 6 | BRODERIE | SMOCK | Broderie anglaise with frilled | shoulders and a roomy cut. | COTTON BRODERIE | CLOUD WHITE | 2Y / 4Y / 6Y |
| 7 | LINEN | PINAFORE | Washed linen with button straps | and two deep patch pockets. | LINEN 100% | BLUSH | 2Y / 4Y / 6Y |
| 8 | SOFT KNIT | JUMPER | Open-stitch cotton knit with a | gentle, easy round neck. | COTTON KNIT | PERIWINKLE | 1Y / 2Y / 4Y |
| 9 | FRILL | DRESS | Pintucked cotton with frilled | shoulders and elastic cuffs. | ORGANIC COTTON | CLOUD WHITE | 2Y / 4Y / 6Y |
| 10 | POCKET | PINAFORE | Soft twill with frilled straps | and pockets for small treasures. | COTTON TWILL | LILAC GREY | 2Y / 4Y / 6Y |
| 11 | GINGHAM | DRESS | Smocked gingham with short | puff sleeves for sunny days. | COTTON GINGHAM | BLUSH / CREAM | 2Y / 4Y / 6Y |
| 12 | QUILTED | VEST | Lightly quilted with wooden | buttons. Warm, never bulky. | COTTON QUILT | PALE PERIWINKLE | 1Y / 2Y / 4Y |

## 10. Interactions

**Browsing (next).** Triggered by a mouse wheel (deltaY + deltaX accumulated; one step each time the total passes ±40, desktop only, and the page's own scrolling is prevented), the Right or Down arrow keys, the right pager arrow, or a left swipe of more than 36 px on touch. Steps are throttled to one every 95 ms, so a fast wheel flick runs through several pieces quickly, like flicking hangers. On a step forward:
- the front piece moves to slot −1.3 (back up the rail to the upper left, about 156 px left of the front hook) and fades to opacity 0, using its normal transitions;
- every other piece moves one slot forward with the 0.55 s eased transform, growing as it comes forward, and the new front piece lands at scale 0.93;
- after 360 ms the old front piece is jumped, with transitions switched off for one frame, to the last slot at the far end of the rail, then fades back in there;
- the hover pull-out is cleared.

**Browsing (previous).** Left or Up arrow keys, the left pager arrow, or a right swipe. The piece in the last slot is jumped invisibly to slot −1.3 with a z-index above everything, then on the next frame everything is laid out again: that piece slides down the rail into the front slot while fading in, and the others step back one slot.

**Text swap.** On every step all changing texts (counter, both title lines, both description lines, the three spec values, the pager counter) fade out with a 5 px downward shift (opacity 0.22 s, transform 0.32 s eased). After 140 ms they are replaced and fade back up. The left index number and the index fill update at the same time.

**Hover pull-out (mouse only).** Track mousemove over the stage and convert the pointer into frame coordinates (subtract the frame's on-screen left/top and divide by the frame scale). For each piece compute its span: left = hookX − (hookX − x) × S, right = hookX + (x + w − hookX) × S, top = railY(hookX) − 9 × S, bottom = top + h × S. The pointer is on the front piece if it lies between its left + 30 and right − 20 and between its top + 60 and bottom. Otherwise walk the slots from 1 to 11 and take the first piece whose right − 6 is at or past the pointer's x; that piece is hovered only if the pointer is between its top + 40 and bottom − 10 and to the right of the front piece's right − 20. The hovered rail piece is drawn pulled out: dx = 38 × S, dy = +6 px, rotate −6° (its hem swings out to the right around the hook) and scale × 1.035. Every piece behind it shifts right by 18 × its scale to make room, and the pieces in front stay still. All of this animates with the normal 0.55 s eased transitions, and moving off the pieces (or leaving the stage) settles everything back. The cursor becomes a pointer over the front piece or a hoverable rail piece. Nothing happens while the detail view is open, or on devices without hover.

**Click a rail piece ("click again to follow").** Show the pull-out on that piece (this is what a tap shows on touch screens), then after 260 ms step forward as many times as its slot number, 120 ms apart, so the rail runs and that piece arrives at the front.

**Click the front piece, or VIEW DETAILS: the detail view.** Add the class \`detail\` to the body. For 0.76 s every piece uses slower transitions (transform 0.7 s cubic-bezier(.65,0,.25,1), opacity 0.55 s, filter 0.55 s), then goes back to normal.
- The front piece does not move.
- The rail closes up behind it. Every piece behind is re-placed with its rail x compressed to 352 + (x − 352) × 0.36, scaled for that new x, and drawn at opacity 0.62 with filter blur(7px) saturate(.55) brightness(1.04). The result is a soft, blurred, faded wedge of garments hugging the right side of the front piece and receding up along the rail. Nothing flies away or disappears.
- The rail tube is clipped from the right (clip-path inset(0 46% 0 0), 0.7 s same curve), so it ends just behind the wedge.
- The info column and the pager slide 328 px left (0.75 s cubic-bezier(.65,0,.2,1)), and the pager widens to 596 px so its arrows sit at x 790 and about 1386 with the counter centred between them.
- After a 0.32 s delay the detail panel fades in from 46 px to the right (opacity 0.45 s ease, transform 0.7 s eased).
- Clicking the front piece again, the BACK TO COLLECTION button or pressing Escape reverses all of it. Browsing still works while the detail view is open: the front piece changes and the stack stays blurred.

**Detail panel** at left 1098, top 118, 292 × 700 px:
- "BACK TO COLLECTION" with a 9 × 9 thin × icon, top-right, 9.5 px, letter-spacing 0.2em, with a 12 px gap before the icon.
- At top 52 (spanning the width minus 22 px): the tab name on the left (for example "ON HANGER") and "01 / 03" on the right, 9.5 px, letter-spacing 0.2em, muted.
- At top 80, three equal tab buttons, 8.5 px, letter-spacing 0.16em, muted, with a 1 px ink line at 14 % along the bottom: "01 / ON HANGER", "02 / FABRIC", "03 / DETAIL". The active tab is in ink with a 1 px ink underline that stops 14 px short of the tab's right edge.
- At top 110, a 270 × 470 px image box (full width minus 22 px) with background #F0EAF0 and hidden overflow, holding three stacked layers that cross-fade (opacity 0.45 s). The active layer also settles from scale 1.03 to 1 over 0.9 s.
- A caption at top 596, 11 px, letter-spacing 0.06em, line-height 20 px, muted: "Hung on a little wooden hanger." / "Soft to the touch, washed for comfort." / "Small touches, sewn to last." for the three tabs.
- A 1 × 520 px scroll track at the far right (from top 80, ink at 12 %) with a 3 × 120 px rounded thumb (ink at 45 %) that slides to top 0 / 200 / 400 for tabs 1 / 2 / 3 (0.5 s eased).
- Opening the panel always resets it to tab 1.

**What each tab shows:**
- Piece 1, ON HANGER: the back-view cell of the smock-dress detail sheet, fitted to the box width (scale = boxWidth / 990), and the layer itself is sized to that cell's height and centred vertically so the neighbouring cell never shows. The box colour matches the photo's background.
- Piece 1, FABRIC and DETAIL: the bottom-left (fabric weave) and top-right (smocking) cells of that sheet, each scaled to cover the box (scale = max(boxW, boxH) / 995), centred, starting 6 px inside the cell to trim the white gutters.
- Pieces 2–12, ON HANGER: the piece's own transparent sprite, contained in 90 % of the box width and 88 % of its height, centred. The layer is sized exactly to the sprite box so no neighbouring garment ever shows.
- Pieces 2–12, FABRIC and DETAIL: that piece's cell (column = index mod 4, row = index div 4) on the fabric and detail close-up sheets, inset 6 px from the measured gutters, scaled to cover the box and centred.
- Recompute all of these when the panel opens, when the front piece changes, and on resize while the panel is open (the box size differs on phones).

## 11. Opening animation (one Web Animations timeline, runs once)

While the html element has the class \`pre\`, the garments, tube, nav, index, footer, hint, pager, rule and VIEW DETAILS are hidden, and every text line inside a reveal wrapper sits 105 % below its overflow-hidden mask. On load the script removes \`pre\` and runs these animations with fill backwards and easing cubic-bezier(.2,.75,.2,1). A 4-second failsafe removes \`pre\` regardless. With reduced motion none of it runs and everything shows at once.

| Element | Keyframes | Duration | Delay |
|---|---|---|---|
| Rail tube | opacity 0 → 1 and clip-path inset(0 100% 0 0) → inset(0) (it draws in from the left) | 1000 ms | 100 ms |
| Nav | opacity 0 → 1 | 900 ms | 200 ms |
| Each garment, front first | opacity 0 → 1 while dropping from 14 px above (CSS translate) | 900 ms | 250 ms + slot × 35 ms |
| Text lines (counter, title 1, title 2, description 1, description 2, the three spec rows), in order | translateY(105%) and opacity 0 → in place, opacity 1 (a line-by-line reveal) | 1000 ms | from 650 ms, +70 ms per line |
| Index, rule, VIEW DETAILS, pager, footer, hint, in order | opacity 0 → 1 | 900 ms | from 900 ms, +70 ms each |

## 12. Phone and small screens (≤ 820 px)

- The body scrolls. The stage becomes a normal block 64vh tall (minimum 430 px) showing a cropped view of the same frame: the frame scale is stageHeight / 780 and it is shifted so the front piece and the first few rail pieces fill the width (x = min(0, max(vw − 1100 × scale, (vw − 760 × scale)/2 − 40 × scale)), y = −stageHeight/2 − 20 × scale with the frame's top at 50 %).
- The nav is absolute and 52 px tall. The wordmark sits at 18 / 16 px, 19 px, letter-spacing 0.5em. The centre links and SEARCH are hidden; MENU and the burger sit at right 18, top 20.
- The left index, footer and hint are hidden. The info column, pager and detail panel are moved by script into a section below the stage (padding 8 / 22 / 40 px) and flow normally there: title 26 px with line-height 30 px; tighter gaps (title 14, rule 18, description 18, specs 24, button 26, pager 34 px); the pager spans the full width.
- In the detail view the panel opens below the pager (34 px gap) at full width, with its image box at a 4 : 5 aspect ratio, and the page smooth-scrolls to it. The scroll track is hidden.
- On touch, swiping left or right on the stage browses, and tapping the front piece toggles the detail view. A tap on a rail piece shows its pull-out, then brings it to the front.
- When the script moves those blocks back on resize to desktop, they return into the frame UI in their original order. Nothing may cause sideways scrolling at any width (check 390, 768 and 844 × 390 landscape).

## 13. Reduced motion

With prefers-reduced-motion: reduce, all CSS transitions and animations are switched off (every state change is instant), the entrance timeline is skipped, and the phone scroll to the panel is instant.

## 14. Acceptance checklist

- At 1440 × 900 the front smock dress fills the left 40 % of the screen. The diagonal white rail runs from the top-left corner to about (1062, 470). Eleven garments hang behind at full width, never squashed, showing only their right sides and shrinking into the distance. The info column reads 01 / 12, SMOCK DRESS, etc., in thin wide-tracked caps.
- The wheel, arrow keys and arrows each move one piece: the front piece slides off up the rail and fades, and the next glides forward and grows. Fast wheel flicks run through several pieces.
- Hovering a rail piece pulls it out with a small outward swing while the pieces behind make room. Clicking it runs the rail until it is at the front.
- Clicking the front piece leaves it in place, closes the rail into a blurred, faded stack right behind it, shortens the rail, slides the text left and fades in the panel. All three tabs show sharp photos of that exact piece, with no neighbouring images visible. Clicking again, Back or Escape restores the rail.
- No horizontal scroll on phones, and the phone detail panel is reachable by scroll.
- No console errors. All four images load from images.higgs.ai, and the font loads.`;

export const PERLE_BOUTIQUE_PROMPT = `# PERLÉ — boutique rail hero: exact recreation brief

Build a single-file, one-screen fashion hero for a fictional evening-wear label called **PERLÉ**. The whole page is a photo-real blush boutique room seen straight on. A thin rose-gold clothing rail carries twelve satin and tulle dresses on wire hangers, each turned three-quarters to the side. Hovering a dress turns it to face front, pulls it forward and pushes its neighbours apart. Clicking opens a product window. "Put in bag" flies the dress, shrinking, into a glossy shopping bag that stands in the room. There is no scroll on desktop. Everything below is exact; do not add anything that is not listed.

---

## 1. Fonts (self-hosted latin WOFF2, or the Google Fonts equivalents)

| Role | Family | Weight | Google Fonts URL |
|---|---|---|---|
| Headline | Anton | 400 | https://fonts.googleapis.com/css2?family=Anton&display=swap |
| UI and body | Inter (variable) | 400–700 | https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap |
| Wordmark "PERLÉ" | Cormorant Garamond | 500 | https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&display=swap |

Use \`font-display: swap\`. Body text is Inter with \`-webkit-font-smoothing: antialiased\`.

## 2. Colour tokens

- \`--ink #3A2620\` (cocoa, main text and the bag pill)
- \`--ink-2 #2B1813\` (headline)
- \`--muted #8A6F66\` (secondary text)
- \`--pink #F2BDB6\` (the sticker)
- \`--rose-gold #B88068\` (the wordmark)
- \`--line #E3CFC6\` (hairlines in the panels)
- Darkest UI ink \`#1E1310\` (buttons, product titles, the toast, close buttons)
- Page background behind everything \`#F2E1D8\`
- Ease used everywhere: \`--ease: cubic-bezier(.2,.8,.2,1)\`

## 3. Assets (use these direct links; never re-host or crop locally)

Wrap every image as \`https://images.higgs.ai/?default=1&output=webp&url=<URL-encoded result URL>&w=<width>&q=85\`.

| Asset | Result URL | Size | \`w=\` |
|---|---|---|---|
| Room plate (empty blush room: wall, three ceiling spotlights, satin curtains at both edges, glossy floor) | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261114_132815_809092cb-b72d-4f4f-b41c-c1d24681acef.png | 2048×1360 | 2048 |
| Rail (transparent PNG, full frame, rail only) | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261114_132917_2cb0e896-2d1e-4f5b-a87a-dfee64cda3d0.png | 2048×1360 | 2048 |
| Shopping bag (transparent PNG, full frame, bag only) | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261114_134055_faa0ec42-af98-4a01-80bc-75e40bdfc913.png | 2048×1360 | 2048 |
| Front-view dress sheet, white background (12 dresses in a 6×2 grid) | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261114_132814_4a2e9efb-446a-436a-b8ae-acb9fa4959b8.png | 3504×2336 | 3504 (2400 on screens < 820 px), q=92 |
| Front-view dress sheet, background removed | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261114_134057_ddd9f637-f6ca-4795-a12f-431d48a5db96.png | 3504×2336 | same, q=92 |
| Side-view (three-quarter) dress sheet, white background | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261114_142625_d5ac8927-7f44-44ea-8f4f-5f2f0ca3229b.png | 3504×2336 | same, q=92 |
| Side-view dress sheet, background removed | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261114_142706_368ff44a-f116-4ce4-9dd5-39f17c18c484.png | 3504×2336 | same, q=92 |
| Model photo sheet (one model wearing each dress, 6×2 cells of 584×1168, cream backdrop) | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261114_132918_bcc5f03d-708a-463b-9f37-f300600b9c7a.png | 3504×2336 | 3504 |
| Model re-shot for dresses 2 and 7 (2 cells of 1024×2048) | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261114_135549_9e069d90-0840-4913-b437-ab66267d0c68.png | 2048×2048 | 2048 |

### Dress sprites: bounding boxes in the 3504×2336 sheets

Each entry is \`[x, y, w, h, hookX]\`, where hookX is the x of the hanger hook's top pixel. The order is the same in both sheets: top row 1–6, bottom row 7–12.

- Front sheet (row top 42 / 1202):
  \`[145,43,381,1091,326] [746,42,327,835,904] [1328,42,291,1026,1470] [1877,43,297,1073,2019] [2454,43,281,1093,2582] [3006,42,335,1066,3167] [181,1202,310,849,334] [638,1203,540,1043,906] [1328,1202,295,1046,1470] [1890,1202,279,1062,2023] [2436,1191,317,1056,2531] [2993,1172,349,1093,3164]\`
- Side sheet (row top 54 / 1192):
  \`[231,56,264,1056,368] [808,54,221,844,915] [1368,54,215,1025,1462] [1925,54,242,1047,2049] [2489,55,227,1048,2595] [3038,54,261,1111,3157] [238,1194,243,913,363] [707,1190,425,1042,917] [1346,1192,243,1034,1464] [1926,1191,232,1038,2038] [2467,1193,268,1040,2597] [3007,1174,312,1074,3170]\`

### Runtime clean-up of the cut sheets (required)

The background remover leaves white inside each hanger's triangle. On load, load the white-background sheet and its cut version with \`crossOrigin="anonymous"\` into two canvases (same size), then for each sprite, only in the zone from 60 px above the sprite's top to 34% of its height (and 30 px either side):

1. **Front sheet only (pockets):** flood-fill 4-connected components of pixels whose white-sheet RGB are all ≥ 253 and whose cut alpha > 0. Any component larger than \`250·f²\` px (f = loaded width / 3504) gets alpha 0.
2. **Both sheets (haze):** four passes over the same zone. A pixel with min(RGB) ≥ 232 in the white sheet and max−min ≤ 16 gets alpha 0 if its cut alpha < 225 or any 4-neighbour already has alpha 0.

Export the cleaned canvas with \`toBlob(..., "image/webp", .92)\`, put it on the root as CSS variables \`--sheet\` (front) and \`--side\` (side), and use \`var(--sheet)\` / \`var(--side)\` as each sprite's \`background-image\`. Start with the raw cut URLs and swap when ready. Wait for both (failsafe 10 s) before showing the dresses. Then preload both model sheets.

## 4. Stage system (desktop, ≥ 820 px wide)

All scene content lives in one \`1440×900\` px stage (\`transform-origin: 0 0\`) inside a fixed full-viewport \`.hero\` (overflow hidden). Every coordinate below is in stage px.

- \`cover = max(W/1440, H/900)\`. If \`900·cover − H > 24·cover\` (a wide, short screen, where cover would crop the headline or caption), use \`u = H/888\` instead, else \`u = cover\`.
- \`ox = (W − 1440u)/2\`, \`oy = (H − 900u)·0.4\` (when cropping vertically, 40% comes off the top). Stage transform \`translate(ox, oy) scale(u)\`.
- Two extra copies of the plate, \`transform: scaleX(-1)\`, at \`left: -1440px\` and \`left: 1440px\`, so on wide screens the room continues past each side with mirrored curtain, wall and floor.
- The nav sits outside the stage, pinned to the viewport with its own unit \`--n = clamp(min(W/1440, H/900), .72, 1.35)\`, offset inward by \`--nx = max(ox, 0)\` so it lines up with the stage.

### Layers inside the stage, in paint order

1. **Plate:** \`0, 0, 1440×900\`, stretched to fill.
2. **Rail:** the full-frame rail cut-out at \`left 17.7, top 9.9, width 1413.8, height 902.2\` (\`max-width: none\`, pointer-events none). This places its posts at x 309 / 1350, the top bar at y ≈ 294 and the feet at y ≈ 812.
3. **Headline** \`h1.hl\`: two block spans, "Dress up." / "Glow up.", uppercase Anton 94.5 px, line-height 83 px, colour \`--ink-2\`, at \`left 83.4, top 122.5\`. Use \`transform: scaleX(.913)\` from the top-left so the ink spans x 86–400 (line 1) and 86–386 (line 2), with caps top at y 122 and 205.
4. **Sentence** \`p.sub\`: "Soft satin, pearl buttons and a little shine for tonight." Inter 16.3 px / 24.5 px, \`--ink\`, \`left 443, top 184.7, width 232\`, wrapping after "and".
5. **Dresses:** see §5.
6. **Hit columns:** one transparent \`<button>\` per dress, \`top 276, height 592\`, z 50 (see §6).
7. **Sticker** \`button.sticker\`: "Peek at this piece", uppercase Inter 10 px weight 700, letter-spacing .11em, \`--pink\` background, \`--ink\` text, padding 7/13/6, \`box-shadow 0 3px 8px rgba(96,52,38,.18)\`, z 45. Hidden: \`opacity 0; transform: translate(-50%,0) rotate(-5deg) scale(.9)\`. Shown: \`opacity 1; scale(1)\`, transitions .16 s opacity / .2 s transform.
8. **Bag** \`button.bag\`: hit box at \`left 84.4, top 667.7, 205.3×197.2\`, z 30, \`transform-origin: 50% 100%\`.
   - It holds the full-frame bag cut-out at \`left -78.3, top -642.6, width 1383.2, height 891\`.
   - A soft contact shadow \`::before\`: an ellipse 22 px tall, 6 px below the bottom, from 4% to 98% of the width, \`radial-gradient(closest-side, rgba(110,62,46,.32), transparent)\`, blur 3 px.
   - A count badge: a 40 px circle \`#F7C9C4\` with \`--ink\` Inter 15/500 text, at \`left 182.6, top 45.3\` inside the box, \`box-shadow 0 2px 6px rgba(96,52,38,.14)\`.
9. **Credit:** "Created by Perlé Atelier.", Inter 10.5 px, \`--ink\` at 80% opacity, right 38, top 861.

### Nav (fixed, z 20, \`--n\` units)

- **Wordmark** "PERLÉ": Cormorant Garamond 500, 46n px, letter-spacing .14em, \`--rose-gold\`, line-height 1, at \`left: nx + 84n, top: 32.5n\`. It is a link to \`/\`.
- **Pill** "YOUR BAG" + count:
  - Box: \`right: nx + 62n, top 20n, height 42n\`, fully rounded, background \`--ink\`, text \`#FBF1EC\` Inter 14n.
  - Spacing: padding \`0 8n 0 19n\`, gap 14n.
  - Count: a 27n circle \`#F8D3CF\`, \`--ink\`, 13n/500.
  - Clicking it opens the bag panel.

### Caption under the rail (outside the stage, positioned in stage coordinates)

- Box: centred at stage x 839, top \`min(oy + 845u, H − 54u)\`, width 520, \`transform: translate(-50%,0) scale(u)\`, z 35, text centred.
- **Line 1:** Inter 16/600 \`--ink\`, letter-spacing −.005em. Idle text "Find your after-dark slip."
- **Line 2:** Inter 11 \`--muted\`, 3 px gap. Idle text "Hover to browse. Click to see it on." (on \`(hover: none)\` devices: "Tap to browse. Tap again to see it on.").
- **Swapping:** add \`.swap\` (both lines fade to 0 over .14 s), change the text after 110 ms, then remove \`.swap\`.
- **Toast** inside it, at top 16 px, centred:
  - Look: \`#1E1310\` background, \`#FBF1EC\` Inter 12/600, padding 9×18, fully rounded.
  - Hidden: \`opacity 0, translateY(8px)\`.
  - Shown for 2.6 s: opacity .22 s, transform .3 s.

## 5. The dresses

Scale: sheet px × **S = 0.44** = stage px. The hook line is **HOOK_Y = 291**. The usable rail runs **RAIL_L = 347** for **RAIL_W = 970** px. **FLOOR = 838** is the lowest a pulled-forward hem may reach.

Each dress is a zero-size wrapper \`.dress\` at \`left: cx (hook x), top: 291\`, z-index = index + 1, \`transition: left .34s var(--ease), opacity .22s linear\`. It holds two layers (\`.art\`, absolute, background from the sheet):

- \`.side\`, from the side sheet with row top 54/1192:
  - placement: \`left = −(hookX − x)·S\`, \`top = (y − rowTop)·S\`
  - size: \`w·S × h·S\`
  - background: \`background-size: 3504S × 2336S\`, \`background-position: −x·S −y·S\`
  - \`transform-origin: (hookX − x)·S  −(y − rowTop)·S\`, which is the hook point
- \`.front\`, the same construction from the front sheet with row top 42/1202.

Both layers get \`filter: drop-shadow(0 7px 9px rgba(96,52,38,.16))\` and the transition \`transform .22s var(--ease), opacity .18s linear, filter .22s var(--ease)\`.

- **Rest:** \`.side\` opacity 1, no transform. \`.front\` opacity 0, \`transform: scaleX(.58)\`.
- **Hovered (\`.on\`):** wrapper z 40 (!important).
  - \`.side\` → opacity 0, \`scale(var(--k)) scaleX(.55)\` (it squeezes out).
  - \`.front\` → opacity 1, \`scale(var(--k))\` (it opens up into the front view and grows from the hook), shadow \`drop-shadow(0 22px 24px rgba(96,52,38,.26))\`.
  - Per-dress \`--k = min(1.42, (838 − 291) / (frontH·S))\`, so short dresses grow 1.42× and long gowns stop with the hem at y 838.

### Slots (\`place()\`)

The dresses still on the rail are laid out left to right in slots:

- **At rest:** every slot is \`970/n\`, and the dress sits in the slot centre: \`cx = RAIL_L + (k + .5)·step\`.
- **One dress hovered:** its slot is \`G = min(frontW·S·k·0.8 + 28, 970·0.42)\` and the others share \`(970 − G)/(n − 1)\`. This pushes the dresses on its left further left and the ones on its right further right; the \`left\` transition animates the push.
- The hit buttons take the same slots: \`left = slot start, width = slot width\`.

### The twelve dresses (name, price, colour line, description, fabric & fit)

1. Golden Hour — $128 — Peach satin — "A liquid peach slip that pools at the hem. Cowl neck, bias cut, made for long dinners." — "Heavy satin with a soft fishtail. True to size; the bias cut skims the body."
2. Pearl Drop — $96 — Shell pink — "A shell-pink mini with pearl-strung straps and a pearl hem that catches every light." — "Satin with strung glass pearls. Fitted through the body; size up for room."
3. Champagne Toast — $112 — Champagne — "Champagne satin gathered at one side, so the dress sits like a pour of bubbles." — "Satin with side ruching. True to size; the ruching gives a little stretch."
4. First Light — $124 — Pearl white — "A pearl-white slip with a beaded neckline. Quiet in daylight, luminous at night." — "Silky satin, pearl-beaded straps. True to size; lightly lined."
5. Rose Bloom — $134 — Dusty rose — "Dusty-rose satin ruched up the hip and finished with a hand-tied rosette." — "Satin with an asymmetric draped hem. Fitted; size up between sizes."
6. Velvet Hour — $108 — Mauve taupe — "A mauve-taupe cowl slip with a long, easy line from strap to hem." — "Washed satin, bias cut. True to size with a relaxed fall."
7. Lace Whisper — $92 — Ivory lace — "An ivory lace mini with a scalloped hem for garden parties and late cake." — "Corded lace over a soft lining. True to size."
8. Tutu Dream — $148 — Blush tulle — "A corset bodice over clouds of blush tulle. The most dramatic piece on the rail." — "Boned satin bodice, five layers of tulle. Size to your bust."
9. Moonbeam — $116 — Ivory gold — "A warm ivory slip with pearl straps and a glossy, moon-bright finish." — "Satin with a pearl neckline. True to size; lightly lined."
10. Petal Pull — $126 — Rose pink — "Rose-pink satin ruched along one side with a soft rosette at the hip." — "Satin with side ruching. Fitted; size up for room."
11. Lilac Haze — $104 — Pale lilac — "A pale lilac slip that looks pink in candlelight and silver at dawn." — "Fluid satin, bias cut. True to size."
12. Garden Party — $98 — Cream floral — "A cream slip printed with tiny blush blooms and finished with tie straps." — "Printed satin with adjustable ties. True to size."

## 6. Interactions

### Hover (mouse) and first tap (touch)

- \`pointerenter\` on a hit column (mouse only) → \`setHover(i)\`.
- \`pointerleave\` on the hits container → \`setHover(-1)\`.
- Keyboard focus on a hit also hovers.
- \`setHover(i)\` removes \`.on\` from the previous dress, sets the new one and calls \`place()\` (the push). It then adds \`.on\` and shows the sticker:
  - sticker \`left = cx\`, \`top = 291 + frontH·S·k − 18\`, tilted −5°
  - caption becomes "Name · $Price" / "Colour / XS – XL"
- \`setHover(-1)\` hides the sticker and restores the idle caption.
- **Click:** on mouse it opens the product window. On touch/pen, the first tap on a dress that isn't hovered only hovers it, and the second tap opens it. Clicking the sticker opens the hovered dress.

### Product window (\`.scrim\` + \`.pdp\`)

**Open:**
- \`body.dim\` blurs the hero and nav (\`blur(11px) saturate(.96)\`, .22 s).
- The scrim \`rgba(58,38,32,.10)\` fades in over .2 s.
- The panel goes from \`scale(.955)\` and opacity 0 to normal (.24 s ease / .2 s).
- Focus moves to the close button.

**Panel:** \`min(66vw,1000px) × min(78vh,640px)\`, radius 22, background \`linear-gradient(135deg,#FBF5F1,#F7ECE6 60%,#F8E3E0)\`, \`box-shadow 0 30px 80px rgba(70,35,25,.22), 0 4px 14px rgba(70,35,25,.08)\`. Two columns, 46% / 54%.

**Left column, the photo:**
- Background \`#EEE0D4\` (\`#E9DCD0\` for dresses 2 and 7).
- "Modelled" view:
  - one model-sheet cell, scaled to the column height and centred in a clip box as wide as the scaled cell
  - dresses 2 and 7 use the re-shot cells 0 and 1 instead
- "On its hanger" view: the front sprite, scaled to fit 80% of the box, centred, lifted 24 px, \`drop-shadow(0 10px 14px rgba(96,52,38,.18))\`.
- The two views crossfade over .2 s.
- Toggle pills, centred 18 px from the bottom: "Modelled" / "On its hanger".
  - Size: 30 px tall, padding 0 14, Inter 11.5/600, gap 6.
  - Active: \`#1E1310\` with \`#FBF1EC\` text. Inactive: \`#FFF8F4\` with \`--ink\` text.

**Right column (padding 52/48/36/40), in order:**
- "PERLÉ" in Cormorant 22 px, .2em, rose-gold
- name: Inter 32/700, −.02em, 30 px gap above
- price "$128.00": 17/600, 18 px gap above
- description: 14/1.55, max 400 px
- "Find your size": 12/700, 24 px gap above
- five size chips XS S M L XL:
  - size 42×36, 1 px \`#DCC3BA\` border, \`#FFF9F6\` background, 12.5/500, gap 8
  - **M is preselected on every open**
  - selected chip: \`#1E1310\` with \`#FBF1EC\` text
- hint "Choose a size to make it yours.": 11.5 px \`--muted\` (turns \`#B4473C\` if no size is chosen)
- "Put in bag" button: 48 px, \`#1E1310\`, uppercase 12.5/700, .12em, max 440 px
- "Fabric & fit" disclosure:
  - a \`<details>\` with a 6 px triangle that rotates 90° when open, a hairline above it
  - text 12.5/1.55
- line "Late nights deserve a soft shine.": 11.5 \`--muted\`

**Close:** the round 34 px close button (\`#1E1310\`, × icon), Esc, or a click on the scrim.

### Put in bag: the fly into the bag (as in the original reel)

1. The button turns to "In your bag ✓" (\`#5E3A30\`). After 380 ms the window closes, with the blur and scrim fading.
2. Disable the hit columns. Make sure the chosen dress is hovered: front-on, pulled forward, neighbours pushed. Hide the sticker. On phones, smooth-scroll the rail to \`left: 0\` so the bag is on screen.
3. Animate the dress wrapper with Web Animations: delay 420 ms, duration 820 ms, \`cubic-bezier(.45,.05,.55,.95)\`, fill forwards.
   - Distances: \`dx = 186 − cx\` and \`dy = 712 − 291 − frontH·S·k·0.16·0.55\`. The bag mouth is at stage (186, 712).
   - Keyframes:
     - 0: \`translate(0,0) scale(1)\`
     - .2: \`translate(.06dx, −34px) scale(.92)\` (it lifts off the hook)
     - .48: \`translate(.45dx, .2dy) scale(.6)\`
     - .76: \`translate(.85dx, .72dy) scale(.3)\`
     - .9: \`translate(dx, dy) scale(.16)\`
     - 1: \`translate(dx, dy + 46px) scale(.144)\`
   - At 55% of the flight add \`.flying\` (z 26, below the bag's z 30), so it drops in behind the bag's front.
4. **On finish:**
   - Bag dip-and-settle, 420 ms ease-out: \`translateY(0) scale(1,1)\` → (.35) \`translateY(4px) scale(1.05,.95)\` → (.7) \`translateY(-2px) scale(.98,1.02)\` → none.
   - Bag count pop: scale 1 → 1.35 → 1 over 380 ms.
   - Hide the dress (\`.gone\`, with transitions off for one frame so it doesn't flash back), clear the hover, cancel the animation and re-enable the hits.
   - Then mark it off the rail, call \`place()\` so the gap closes (.34 s), update both counts and show the toast "<Name> is in your bag."

### Bag panel

The bag or the pill opens it (any product window closes first). Same scrim and blur.

- **Panel:** \`min(430px,92vw) × min(86vh,720px)\`, padding 40/30/26.
- **Title:** "Your pearl-pink picks.", Inter 27/600, −.025em.
- **Rows:**
  - a 62×80 thumbnail (\`#F3E6DE\`, radius 10, the front sprite fitted to 54×70)
  - name 14/600
  - "Colour · Size M" 12 \`--muted\`
  - price 13.5/600
  - an underlined "Remove" 11.5 \`--muted\`, which puts the dress back on the rail and calls \`place()\`
  - hairlines \`--line\`
- **Empty state:** "Nothing on hold yet. Pick a dress from the rail."
- **Footer:** "Subtotal" with a bold 19 px total.

## 7. Load sequence (one timeline, run once)

The root starts with class \`js-intro\`, which hides the headline spans, sentence, dresses, bag, logo, pill and caption. On the first frame, remove it and run Web Animations with \`fill: backwards\` and the ease \`cubic-bezier(.2,.8,.2,1)\`:

| Element | Keyframes | Duration | Delay |
|---|---|---|---|
| Logo | opacity 0 → 1, translateY(−8px) → 0 | 700 ms | 60 ms |
| Pill | opacity 0 → 1, translateY(−8px) → 0 | 700 ms | 120 ms |
| Each headline line | from opacity 0, translateY(38%), \`clip-path: inset(0 0 100% 0)\` to fully shown | 950 ms | 140 ms + 120 ms per line |
| Sentence | opacity 0 → 1, translateY(10px) → 0 | 900 ms | 380 ms |
| Bag | opacity 0 → 1, translateY(10px) → 0 | 800 ms | 520 ms |
| Caption | opacity 0 → 1 | 700 ms | 800 ms |
| Dresses (once both cleaned sheets are ready) | opacity 0 → 1, translateY(−14px) → 0 | 760 ms | 45 ms per dress |

Failsafe: remove \`js-intro\` after 2.6 s regardless.

## 8. Phones and small screens (< 820 px)

- The body scrolls vertically. The hero is in normal flow (min-height 100svh) on \`radial-gradient(130% 55% at 50% 0%, #F6E5D9, transparent 70%), #EED7C9\`. The room image appears only once, inside the rail strip.
- **Nav:**
  - It sits absolutely at the top.
  - Wordmark at left 20 / top 22, 27 px.
  - Pill at right 16 / top 14: 38 px tall, 12.5 px text, gap 10, padding 0 6 0 15, a 26 px count.
- **Copy block** (padding 92/20/6), replacing the in-stage headline and sentence:
  - headline: Anton \`clamp(56px,17vw,84px)\` / .87, −.3px
  - sentence: 15.5/1.48, max 300 px, 14 px gap
- **Rail strip** \`.rack\`:
  - Height: start from \`min(64svh,560px)\` to get \`u = max(height/684, W/1148)\`, then set its height to \`684u\`.
  - The track is \`1440u\` wide with overflow hidden, so you swipe through one room only. The mirrored plates are hidden.
  - Stage transform \`translate(0, −200u) scale(u)\` (it shows stage y 200–884).
  - Horizontal swipe only (\`overflow-x: auto\`, no scrollbar, \`overscroll-behavior-x: contain\`), starting at \`scrollLeft = 292u\` (the rail start). Swipe left for the bag.
  - Edges: \`mask-image: linear-gradient(to bottom, transparent 0, #000 64px, #000 calc(100% − 36px), transparent 100%)\`, so the strip fades into the page colour with no seam.
- **Caption:** in flow below the strip (padding 4/20/26, min-height 92), toast at top 52.
- **Product window and bag panel:** full screen (100vw × 100dvh, no radius). The product window stacks the photo (47dvh) above the details (padding 24/22/30, title 27 px).
- **Taps:** the first tap previews (turns the dress front-on and pushes its neighbours), the second opens it.

## 9. Reduced motion

Under \`prefers-reduced-motion: reduce\`, turn off all transitions and animations. The intro is skipped (the dresses just appear once the sheets are ready), and Put in bag bags the dress immediately with no flight.`;

export const STRIDE_PROTEIN_PROMPT = `# Stride — plant protein bar site with one travelling 3D bar

Build a single-file, four-section landing page for a fictional plant protein bar brand called **Stride**. The page sells five bar flavours. Its centrepiece is a real-time 3D bar wrapper (Three.js / WebGL). Every bar on the hero arc is 3D. The bar you pick in the hero then travels down the page as one object:
- It flies into a pinned "what's inside" section and flips 180° at every step.
- It spins through a storm of its own ingredients.
- It lands exactly on its own card in the shop grid.

The background of the hero and section 2 always takes the active flavour's colour. When the flavour changes, the new colour grows out as a circle from behind the centre bar.

Recreate the page exactly as described below: every element, value, asset URL, font, animation and interaction.

---

## 1. Assets

Every image and video is a direct Higgsfield result link. Images go through the images.higgs.ai resizer. Do not re-host, crop or slice any asset into separate files. Small items are shown as CSS \`background-position\` crops of one sheet, and as WebGL texture crops of that same sheet.

| Asset | URL | How it is used |
|---|---|---|
| Wrapper + ingredient sheet (transparent PNG, 2688 × 1520 source px) | \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261116_132032_30242d8c-5062-4d60-8a3d-238f0a2ff788.png&w=2200&q=85\` (raw result: \`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261116_132032_30242d8c-5062-4d60-8a3d-238f0a2ff788.png\`) | Set as the CSS custom property \`--sheet\` on \`:root\` (\`url("…")\`). Every \`.spr\` element uses it as \`background-image\`. The same URL is loaded once more as an \`Image\` with \`crossOrigin="anonymous"\` to build the WebGL textures (the server sends \`Access-Control-Allow-Origin: *\`). |
| Intro clip (Kling 3.0, MP4, 1280 px wide) | \`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261116_131908_b6239896-c077-450c-ad91-575153973fcf.mp4\` | Full-screen intro video. Bar chunks, oats and berries burst toward the camera on a lilac background. |
| Three.js 0.160.0 | \`https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js\` | Loaded through an import map as \`three\`. |
| RoomEnvironment | \`https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/environments/RoomEnvironment.js\` | Import map prefix \`three/addons/\` → \`https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/\`. Used for soft reflections on the foil. |

### Crop boxes on the sheet (source pixels, \`[x, y, w, h]\`)

All five wrappers sit upright in one row. Each one has crimped seals at the top and bottom (about 6% of its height each). The wrapper colour matches its flavour. The art reads STRIDE / flavour name / ingredient photo / "PLANT PROTEIN BAR" / "12G PROTEIN".

| # | Flavour | Wrapper box | Flavour colour | Ingredient bit used |
|---|---|---|---|---|
| 0 | Peanut Cocoa | 98, 145, 403, 849 | \`#b79474\` | bit 1 |
| 1 | Berry Oat | 620, 145, 402, 849 | \`#ab9ac4\` | bit 0 |
| 2 | Salted Caramel | 1137, 145, 402, 849 | \`#d1ad6c\` | bit 2 |
| 3 | Mint Chip | 1661, 145, 402, 849 | \`#94bdb4\` | bit 3 |
| 4 | Strawberry | 2184, 145, 403, 849 | \`#d396a7\` | bit 4 |

The ingredient bits sit in a second row below the wrappers:

| Bit | Box | Content |
|---|---|---|
| 0 | 650, 1090, 340, 305 | blueberries and raspberry |
| 1 | 110, 1125, 280, 255 | chocolate chunks and peanuts |
| 2 | 1175, 1110, 320, 285 | salted caramel cube |
| 3 | 1680, 1085, 380, 305 | mint leaves and dark chocolate |
| 4 | 2280, 1095, 250, 295 | half strawberry |

**CSS sprite crop.** For a box \`(x, y, w, h)\` with optional padding \`pad\`, first enlarge it: x − pad, y − pad, w + 2·pad, h + 2·pad. Then set:
- \`background-size\`: \`SW/w × 100%\` horizontally and \`SH/h × 100%\` vertically, where SW = 2688 and SH = 1520.
- \`background-position\`: \`x/(SW − w) × 100%\` horizontally and \`y/(SH − h) × 100%\` vertically.

Wrappers always use pad = 4. Bits use pad = 0.

## 2. Fonts

Self-host the latin WOFF2 files. In the standalone file they are base64 data URIs.

| Family | Weights | Source | Role |
|---|---|---|---|
| Archivo Black | 400 | Google Fonts | Display caps: hero title, section headlines, outline numbers, card names, builder headline. Class \`.disp\`: uppercase, letter-spacing −0.01em, line-height 0.92. |
| Inter (variable) | 100–900 | Google Fonts | UI text: nav, brand wordmark (800, tracking 0.06em), buttons. |
| DM Mono | 400, 500 | Google Fonts | Captions, the "Autoplay" label, the Skip pill, the shop caption, the builder price and the count markers. |

All four use \`font-display: swap\`. Before the bar backs are drawn on canvas, the code awaits \`document.fonts.load\` for Archivo Black 400, DM Mono 400 and 500, and Inter 700.

## 3. Head, tokens and scaling

- **Head:** title "Stride: Plant Protein Bars"; meta description "Five bold flavours of plant protein bar. Pressed, not baked."; viewport \`width=device-width, initial-scale=1, viewport-fit=cover\`.
- **Colour tokens:**
  - \`--ink\` \`#1c1a1f\` (text)
  - \`--cream\` \`#f0e8e0\` (page and shop background)
  - \`--dark\` \`#191a1e\` (builder background)
  - \`--flav\` (the live flavour colour, default \`#ab9ac4\`)
- **Ease token:** \`--ease: cubic-bezier(.22,.8,.24,1)\`.
- **Scaling:**
  - Hero unit: \`--u = min(100vw/1440, 100vh/900)\`. The hero is laid out on a 1440 × 900 frame centred in the viewport.
  - Scrolling sections use a width unit: \`--w = 100vw/1440\`.
  - Nav unit: \`--n = min(100vw/1440, 1px)\`.
  - Section 2 uses a fixed 1440 × 900 frame (390 × 780 on phones), scaled with \`transform: translate(-50%,-50%) scale(k)\` from the centre of the viewport. Desktop k = min(vw/1440, vh/900); phone k = min(vw/390, vh/780).
  - Below 820 px wide, a separate phone layout applies.
- **Body:** \`overflow-x: hidden\`. While the intro plays, the body has class \`locked\`, which sets \`overflow: hidden\`.

## 4. Layering (important)

There is one \`<canvas id="gl">\`, the first element in \`<body>\`:
- Styles: \`position: fixed; inset 0; width 100vw; height = innerHeight px; z-index: 2; pointer-events: none\`.
- Every 3D bar on the page is drawn into it.
- Section backgrounds are not positioned with a z-index, so they paint underneath the canvas.

What sits above the canvas:
- hero title (z 60), next button (z 60), Autoplay button (z 60)
- nav (z 50)
- intro (z 100)
- section 2's front layer: a separate \`position: fixed\` element at z-index 3, described in §8

What sits under the canvas:
- hero counter (z 1), rings, floating bits
- section 2's big outline number
- everything in the shop and the builder

The hero must not use \`isolation\` or create any other stacking context, or the title would fall under the canvas.

## 5. The 3D bar

### Geometry: one shared shape for every flavour

The wrapper is 1 unit wide and BH = (849 + 8)/(403 + 8) ≈ 2.085 units tall (the aspect of the padded art crop). It is made of two surfaces, a front and a back. Each is a \`PlaneGeometry(1, BH, 30, 64)\`, with every vertex pushed out along z.

For a vertex with plane UV (u, v):
- ex = |2u − 1| (0 at the centre line, 1 at the side edges)
- ev = min(v, 1 − v) (0 at the top and bottom ends)
- crimp band CR = 0.062

How far each vertex is pushed out:
- **Inside the crimp band (ev < CR):** a flat seal with vertical crimp teeth. z = 0.006 + 0.006·|sin(u·π·34)|.
- **Everywhere else:** a puffed pillow.
  - across = (max(0, 1 − ex^2.6))^0.62
  - along = (clamp((ev − CR)/0.11, 0, 1))^0.7
  - z = 0.012 + 0.118·across·along + 0.004·sin(23u + 31v)·across (the last term is a faint crinkle)

The front surface uses +z. The back surface uses −z, with u mirrored in its UVs (u → 1 − u) and every triangle's winding reversed so it faces outward. Recompute the normals for both.

### Textures, per flavour

**Front:** the wrapper's padded crop from the sheet, drawn into a canvas.
- Canvas width = round((w + 8)·1.5·0.75); height = width·BH.
- Source rect = box ± 4 px, multiplied by \`naturalWidth/2688\`, because the resizer serves a 2200 px wide image.

**Back:** drawn in code inside the same silhouette.
1. Draw the crop mirrored horizontally.
2. With \`source-atop\`, fill the body between the seal bands with the flavour colour at 0.9 alpha. Fill both seal bands (each 7.5% of the height) at 0.35 alpha.
3. Lay a horizontal sheen gradient over the body (0: rgba(0,0,0,.10), 0.28: rgba(255,255,255,.14), 0.5: transparent, 0.8: rgba(0,0,0,.04), 1: rgba(0,0,0,.14)).
4. Draw STRIDE, "<FLAVOUR> · 50 G", white 92% rounded nutrition panel (Calories 210 / Protein 12 g / Total fat 9 g / Carbohydrate 22 g / Fibre 6 g / Sugars 8 g / Salt 0.2 g), INGREDIENTS wrapped list, seeded barcode card, and "PRESSED, NOT BAKED".

Both textures use \`CanvasTexture\`, \`colorSpace = SRGB\`, \`anisotropy = 8\`.

### Materials, lighting and camera

- \`MeshPhysicalMaterial\`: \`transparent: true\`, \`alphaTest: 0.5\`, \`roughness 0.45\`, \`metalness 0\`, \`clearcoat 0.5\`, \`clearcoatRoughness 0.32\`, \`envMapIntensity 0.42\`.
- Environment: \`PMREMGenerator.fromScene(new RoomEnvironment(), 0.04)\`, Ambient 0.55, Directional key 1.1 from (−0.6, 0.9, 1.4).
- Soft contact shadow plane (1.25 × 1.04·BH) behind each bar with radial gradient, \`depthWrite: false\`, \`renderOrder −1\`, width scaled by \`max(0.3, |cos(ry)|)\`.
- Camera: \`D = clamp(1500·min(vw/1440, vh/900), 1000, 2200)\`, \`PerspectiveCamera\` at (0, 0, D), \`fov = 2·atan((vh/2)/D)\`, near 10, far 4D.

## 6. Section 1 — Hero carousel (\`#flavors\`)

- Height 100svh (min 300px), \`overflow: hidden\`, background \`var(--flav)\`.
- Arc slots: |k|=0 (0, 0, 430u, 0°, 0°), |k|=1 (245u, 24u, 330u, 4°, 16°), |k|=2 (452u, 44u, 312u, 8°, 26°), |k|=3 (660u, 80u, 296u, 12°, 34°), |k|=4 (860u, 118u, 280u, 15°, 40°). Depth \`z = −|k|·34u\`.
- Pool of 11 bars + 1 traveller bar; idle float \`b = sin(now/4600·2π + 1.37j)\`.
- Drag with velocity flicks, raycast click, →/← keys, Next button, Autoplay every 3200 ms, feathered radial circle colour reveal (420 ms), per-letter rising title, soft crossfade counter, desktop smooth wheel scroll.

## 7. Intro → hero entrance

- Full-screen Kling 3.0 video (\`0.55 s\` to \`4.6 s\`), Skip intro pill, cream STRIDE logo stamp pop (380 ms + 650 ms hold), 9 s failsafe.
- Entrance sweeps \`pos\` from −2.6 to 1 (Berry Oat, counter "02") over 1700 ms with \`cubic-bezier(.16,1,.3,1)\`.

## 8. Section 2 — "Inside" (\`#inside\`), pinned, with the bar flipping

- 500vh sticky section + separate fixed \`#inFront\` layer at z 3 above \`#gl\`.
- 4 steps (01 REAL FOOD, FIRST / 02 PRESSED, NOT BAKED / 03 WRAPPED SAME DAY / 04 selected flavour name), time-based 720 ms sine flip per 180°, clickable step icons, 20-piece single-wave ingredient storm (q from 0.76 to 1.0) with 720° spin and dark overlay.

## 9. Section 3 — Grab a bag (\`#shop\`)

- Cream background, line-masked "GRAB / A BAG" reveal, DM Mono caption, 5-column tilted cards (\`perspective 1200px\`), press scale 0.97, bar click squash poke, "+" fly-to-cart.

## 10. The traveller: one bar, hero → section 2 → its card

- Blends A (hero) → B (\`#inBar\`) via \`easeInOut(p1)\` → C (live shop card \`.pk\`) via \`easeInOut(p3)\`. Hides flat sprite on live card (\`.gl .card.live .pk { visibility: hidden }\`).

## 11. Section 4 — Build your 3 pack (\`#range\`)

- Dark \`#191a1e\` section, "BUILD YOUR / [3] PACK & / SAVE $1.49", pulsing flavour radial glow with 3 slots, 5 thumbnails with ✓/count rings, auto-fills on first 30% view, Buy pill ("$7.48") flies all 3 bars to the nav basket chip with badge bounce.

## 12. Nav, Phone (< 820 px), Landscape & Reduced Motion

- Fixed frosted pill nav with sliding active highlight, \`% OFF\`, basket + badge, and \`First dibs\`; moves pill to bottom on < 820 px; supports ≤ 359 px, landscape, short desktop, and \`prefers-reduced-motion: reduce\`.`;

export const EMBERS_FOUNDRY_PROMPT = `# Embers Foundry: recreation prompt

Build a single-file, two-state landing page called "Embers Foundry". It is a dark, cinematic, full-viewport page with no document scroll. The first state is a hero: a straight-on view of an iron gate in a stone courtyard, with a giant word "Embers" behind two charcoal rock mounds. The second state ("section 2") shows the same courtyard from a three-quarter angle, with a title, a paragraph and three image cards. One wheel tick, swipe or key press switches between the states. Between them, a pre-rendered camera-move video is scrubbed from a frame cache while the text animates with masks. Every timing below was measured frame by frame from the reference reel. Copy the numbers exactly.

## 1. Assets (use these exact URLs; do not re-host)

Every image goes through the Higgsfield image proxy. The pattern is https://images.higgs.ai/?default=1&output=webp&url=ENCODED_RESULT_URL&w=WIDTH&q=85.

| Role | Exact URL used in the page | Notes |
|---|---|---|
| Hero background plate (straight-on view, no UI, no word, no mounds) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_061107_c3030a30-c49e-4b74-be3f-c8a0750c193b.png&w=1344&q=85 | 1344×752 source. Dark stone courtyard, black iron torii-style gate with a glowing molten copper disc behind its bars, two braziers with flames, warm skylight slit at the top, wet reflective floor, dark red tree at the right edge. |
| Section 2 background plate (three-quarter view of the same courtyard) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_061140_af2262a5-c52c-472a-be3c-ccfbdf621c3a.png&w=1344&q=85 | 1344×752. Gate on the right two-thirds, skylight running diagonally, dark rock in the bottom-left foreground. |
| Rock mounds cut-out (transparent PNG) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_071757_11ac0e5d-35f5-4e49-bdab-2cee6a7a2ae3.png&w=1344&q=85 | 1344×752 with alpha. Two charcoal rock mounds with an orange rim light. Left half and right half clipped from the same image. Load with crossorigin="anonymous". |
| Card art sheet (2×2 grid) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_061140_b66e0e91-d128-4f2f-9076-3a6fee12924e.png&w=1024&q=85 | 1024×1024. Top-left: forge hall. Top-right: workshop. Bottom-left: anvil. Bottom-right: iron gate. background-size 200% 200%. |
| Camera-move video (Kling 3.0, 5 s, 24 fps, 121 frames, 1280×716, H.264, no audio) | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261123_061238_19527355-b1cd-46dc-b72e-6eb7e0efd788.mp4 | Continuous camera arc from hero plate to section 2 plate. Fetch with mode "cors". |

## 2. Fonts

- "Archivo Wide" (Archivo variable, latin subset): https://fonts.gstatic.com/s/archivo/v25/k3kQo8UDI-1M0wlSfdnoLg.woff2 (font-weight 300 600, font-stretch 62% 125%, font-display swap).
- "Onest" (latin): https://fonts.gstatic.com/s/onest/v11/gNMKW3F-SZuj7xmf-HY.woff2 (font-weight 400 500, font-display swap).

## 3. Tokens & Units

- --deep #121110, --dark #1F1815, --accent #5D3827, --soft #C5794B, --light #EDE3DA.
- --u = min(100vw / 1440, 100vh / 810), --s = 100vw / 1440, --ease-out = cubic-bezier(.16,1,.3,1).

## 4. Structure, Mounds Clean-Up & Frame Cache

- Layers: Hero plate, Section 2 plate, 1280×720 Camera canvas, vertical shade, Foreground box ("Embers" giant word in 6 italic letter elements behind left & right clipped mounds), Nav (56×56 emblem SVG, Forges/Halls/Relics/Braziers/Ashes links, Menu icon), 7-icon Glyph column, Hero section (masked title, masked body, 164u×114u video card with #play triangle, 4 masked captions 01–04), Section 2 ("Unveiling / deep halls / of the forge.", 7-line paragraph, 26×26 up-right arrow, 3 "Exploring" cards).
- Runtime mounds green-edge cleanup: m = max(r, b), d = (g − m) / 255; if d > 0 multiply alpha by (1 − smoothstep(.10, .38, d)) and set g = min(g, m × .96).
- 1.2s after start, fetch MP4 as ArrayBuffer, hand-parse moov/avcC/sample tables, decode with WebCodecs VideoDecoder to 1280×720 JPEG blobs (quality .86, fallback via requestVideoFrameCallback), scrub with up to 6 frames lookahead (max 4 decodes in flight) and ease-out cubic 1 − (1 − x)³.

## 5. Measured Load Sequence & Transitions

- Load sequence (QOUT / COUT / CIN): hero plate 1.3→1 (1350ms), right/left mounds ±45%→0 (1700ms), nav links staggered 100..500ms, hero title down / body up, Embers letters in order 1,2,5,4,3,6 (630 + [0,100,270,240,200,370]), captions 730/870/970/1000ms.
- Wheel/swipe/keys switch states with commitStyles + cancel, 55-keyframe 1800ms glide-then-settle curve (f(t) = 1 − 1.506t for t < 0.47s, then 0.293·e^(−(t−0.47)/0.232)), camera arc forward (550ms delay, 1700ms) / backward (200ms delay, 1700ms), responsive phone/portrait-tablet/short-landscape layouts and prefers-reduced-motion support.`;

export const ORVANTE_AGENCY_PROMPT = `# Prompt: Orvante branding-agency page (three sections)

Build a single-file, three-section landing page for a fictional branding agency, **Orvante**. Use plain HTML, CSS and vanilla JS, with no framework and no build step. The look is a strict monochrome editorial layout. A light grey hero with a large black-and-white photo of an Asian man seen from behind is followed by a black manifesto section whose words fill from grey to white, then a bordered "Trusted by" panel with stat cards.

## Media (exact URLs, all on Higgsfield CloudFront)

- **Hero photo:** https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7dc8b8f3-4ccb-4599-8ce4-7f7c7881bad9.webp
- **230+ card photo:** https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/a9d3641f-d629-46e5-8d2d-5f75386b803d.webp
- **Q Industrial card:** https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/9340eb08-877d-4d08-91fb-b70754541d98.webp
- **Portrait card:** https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/addecc7d-666f-4342-8290-ed7f7cbbffd6.webp
- **Avatars 1–8:**
  - https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/300f41b1-3de5-4153-afde-06e15e753ad0.webp
  - https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/bfff4cdf-4fda-4491-ada6-62f3b6236492.webp
  - https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/943b121e-fe72-479f-93ae-aa8cd1650f69.webp
  - https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c673306f-2b81-4c3d-a7d2-3df61d481abb.webp
  - https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2e4fcf11-d0fc-4f31-8f7a-dfe751777141.webp
  - https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ab458fcd-4c2c-426f-8213-21cc3c7274be.webp
  - https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c1fcd833-5ac9-41e9-9352-fead7e64fa24.webp
  - https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4c2b3307-e555-4633-949c-efd3b7e09d82.webp
- **Fonts:** Inter Tight (100–900) and Archivo (wdth 62–125, wght 100–900) via Google Fonts.

## Scale, Colours & Three Sections

- \`u = min(100vw / 1440, 1.333px)\`. Hero paper \`#dadada\`, ink \`#111\`, lower sections \`#000\`, text \`#f4f4f4\`, statement grey \`#6f6f6f\` filling to \`#f4f4f4\`.
- **Hero (1440 × 938u):** masked portrait photo (764 × 1024u at 338u, −86u), white segmented sliding nav pill (Home/Studio/Works/Blog), date + Contact Us, "PURE / DESIGN" (Archivo wdth 104, 640, 90u) + "(’25)", ● (ABOUT) + Book A Call, 400+ & 230+ stats frame with 6 fictional partner glyphs (Halcyon, Ostra, Fenwick, Monolo, Kitefly, Arbor), frosted ORVANTE glass brand plate over jacket, Lumon · Paperfold · Northwind wordmarks, True Growth pill, availability, and Out Now Q Industrial [2025] card with zooming image and rotating arrow.
- **Bar & Statement:** 111u black bar (EST 2019 / SCROLL DOWN / LIVE IN DETAILS), centred 830u 5-line manifesto whose word spans fill from #6f6f6f to #f4f4f4 with a 3-word soft edge on scroll, plus 23u sub-line.
- **Trust Panel (1302 × 429u):** bordered rounded panel with "Trusted by / Hundreds of / Growing / Businesses", 2 frosted 88u glass icon tiles, 56M+ 8-avatar card, 10+ Industry Awards card with SVG laurel badge, and right-clipped Portrait card.
- **Motion, ?rec=1 Recorder Mode, Phone (≤ 760px) & Reduced Motion:** Web Animations load choreography, 0.12× photo scroll parallax, IntersectionObserver count-ups & avatar pop-ins, timed ?rec=1 recorder mode, single-column phone layout (u = 100vw / 390), and prefers-reduced-motion support.`;

export const DISTILL_READABILITY_PROMPT = `# Prompt: Distill, "Built for people. Read by machines." comparison section

Build a full-viewport **comparison hero** for a fictional AI-readability product called Distill. Use plain HTML, CSS and vanilla JavaScript in one file, with no framework and no libraries.

- **Top:** a nav bar and a two-column hero. On the left, a serif headline, "Built for people. / *Read by machines.*". On the right, a paragraph and an orange pill button.
- **Below:** a **conveyor belt** of rounded website cards, real mini web pages of a fictional materials company called Kessler built in HTML/CSS, drifts continuously to the left.
- **The scanner:** at the horizontal centre of the screen stands a glowing orange vertical **scanner line**. Right of the line the cards look like a real website; at the line each card dissolves into a dense cloud of orange pixel particles on a 2D canvas; left of the line the exact same card area shows that page's plain HTML source in grey monospace fading out towards the left edge.
- **The counter:** a floating "Token reduction" pill rides on top of the scanner line counting down tokens removed ("−48,193") and percentage ("91% less").
- **Interaction:** hovering slows the belt to 35%; dragging scrubs it with inertia (dragging right rebuilds the card from its code pixel by pixel); horizontal wheel adds velocity.

## Media (exact Higgsfield CDN URLs)

- dunes: https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0e201fcd-ffc0-46a0-bd06-faa07bf0e84b.webp
- foundry: https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e80ba08d-d7b6-4b27-b0cd-8d0ad09c788c.webp
- mineral: https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2bebad68-8177-446a-9550-d64074166364.webp
- mesa: https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/62b0d7c1-3eb7-44bd-9b19-57b975fb250f.webp
- fire: https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/156ff74d-ee37-4443-8f3a-11ae2095ed4c.webp
- saltflat: https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7b6ad638-89ec-4dec-be74-d36fbff3ea53.webp

## Fonts, Tokens & Motion

- Inter (300/400/500/600), Newsreader (400 & 400 italic), IBM Plex Mono (400/500).
- Tokens: \`--bg #EEF0F2\`, \`--ink #0F1115\`, \`--body #2A2E35\`, \`--muted #8B9098\`, \`--code #7A7F88\`, \`--comment #B3B8BF\`, \`--hot #FF5A1F\`, \`--hot-soft #FFE1D3\`, \`--cw 46vw\`, \`--ch 52vh\`, \`--gap 4.75vw\`, \`--top 40.2vh\`.
- Six cqw-scaled Kessler cards (home 91%, price 88%, case 94%, vision 85%, alloy 91%, journal 84%) + exact twin HTML & meta comment blocks.
- 2D canvas dissolve: 150px orange haze, 3px card-local dithered pixel grid (32-bit hash, 9Hz twinkle, 7-colour white-hot edge palette), and free drifting ember sparks; responsive ≤767px layout and reduced-motion support.`;

export const WEBSITE_PROMPTS: WebsitePromptEntry[] = [
  {
    slug: "distill-ai-readability",
    title: "Distill — AI Readability Scanner Hero",
    author: "Created by MAGALAS",
    category: "Landing Pages",
    summary:
      "Full-viewport AI-readability comparison hero with a continuous conveyor belt of 6 cqw-scaled Kessler mini-websites dissolving across a glowing #FF5A1F scanner beam into a 2D canvas pixel cloud and synchronized token-light HTML source code.",
    highlights: [
      "Real-time 2D canvas 3px card-local pixel dissolve, 9Hz twinkle & ember sparks",
      "6 real HTML/CSS Kessler mini-websites using container-type: inline-size (cqw)",
      "Synchronized clipped twin HTML & token metadata reveal with edge fade mask",
      "Live 'Token reduction' counter badge tracking each crossing card & % saved",
      "Hover slowdown (35%), pointer inertia drag scrub & responsive <=767px mobile",
    ],
    demoUrl: "/demos/distill-ai-readability/index.html",
    prompt: DISTILL_READABILITY_PROMPT,
  },
  {
    slug: "orvante-agency",
    title: "Orvante — Monochrome Branding Agency",
    author: "Created by MAGALAS",
    category: "Business",
    summary:
      "Strict monochrome editorial three-section agency page on a 1440u artboard: #dadada hero with masked portrait, sliding segmented nav pill, frosted ORVANTE glass plate, 400+/230+ partner cards & Q Industrial spotlight, followed by a scroll-filled black manifesto and bordered 56M+/10+ trust panel.",
    highlights: [
      "1440u precision editorial artboard in Inter Tight + variable-width Archivo",
      "Sliding black nav pill, frosted ORVANTE jacket plate & Q Industrial zoom card",
      "Word-by-word scroll-filling manifesto (#6f6f6f → #f4f4f4, 3-word soft edge)",
      "Bordered Trust panel with frosted glass tiles, 8-avatar pop-in & SVG laurel badge",
      "Timed ?rec=1 recorder mode, single-column <=760px mobile & reduced motion",
    ],
    demoUrl: "/demos/orvante-agency/index.html",
    prompt: ORVANTE_AGENCY_PROMPT,
  },
  {
    slug: "embers-foundry",
    title: "Embers Foundry — Two-State Camera Courtyard",
    author: "Created by MAGALAS",
    category: "Creative",
    summary:
      "Dark cinematic full-viewport two-state experience with straight-on & three-quarter forge courtyard views, giant masked 'Embers' typography behind green-cleaned charcoal mounds, hand-parsed MP4 WebCodecs frame-cache camera scrub, and frame-measured 55-keyframe glide-then-settle transitions.",
    highlights: [
      "Hand-parsed MP4 moov + WebCodecs VideoDecoder 121-frame camera scrub cache",
      "Runtime pixel-level green-edge mound cleanup & dual-half clip compositing",
      "Frame-measured intro timeline (letters E,m,b,e,r,s in 1-2-5-4-3-6 order)",
      "55-keyframe exponential glide-then-settle Section 2 transitions (1800ms)",
      "Responsive desktop, mobile, portrait tablet & short-landscape layouts",
    ],
    demoUrl: "/demos/embers-foundry/index.html",
    prompt: EMBERS_FOUNDRY_PROMPT,
  },
  {
    slug: "perle-boutique-rail",
    title: "PERLÉ — Boutique Rail Hero",
    author: "Created by MAGALAS",
    category: "Business",
    summary:
      "Photo-real blush boutique room with a rose-gold clothing rail carrying 12 satin and tulle dresses that turn front-on and part neighbours on hover, runtime canvas hanger-triangle cleanup, Modelled/Hanger product window, and Web Animations flight into the glossy shopping bag.",
    highlights: [
      "1440×900 responsive boutique stage + mirrored side wings",
      "Runtime canvas flood-fill & haze alpha cleanup on both 3504×2336 dress sheets",
      "3/4 side-to-front hover morph + neighbour parting & Peek sticker",
      "Product window with Modelled / On its hanger crossfade & size M preselect",
      "Web Animations dress-into-bag flight, bag dip-and-settle & interactive bag drawer",
    ],
    demoUrl: "/demos/perle-boutique-rail/index.html",
    prompt: PERLE_BOUTIQUE_PROMPT,
  },
  {
    slug: "stride-protein-bar",
    title: "Stride — Travelling 3D Protein Bar",
    author: "Created by MAGALAS",
    category: "Creative",
    summary:
      "Four-section Three.js / WebGL plant protein bar experience where a single real-time 3D pillow-and-crimp bar wrapper sweeps into the hero arc, flips 180° to reveal its procedural nutrition panel in a pinned story, spins through a 20-piece ingredient storm, lands on its live tilted shop card, and powers a 3-pack builder.",
    highlights: [
      "Real-time Three.js 0.160.0 3D crimped bar geometry + RoomEnvironment clearcoat",
      "Procedural canvas back texture with nutrition facts, ingredients & seeded barcode",
      "Kling 3.0 intro clip, STRIDE stamp, draggable 3D arc & feathered colour circle reveal",
      "Pinned 500vh Inside story with fixed #inFront z-layer, 180° flips & 20-piece storm",
      "Seamless 3D traveller A→B→C handoff to shop card + 3-pack builder fly-to-cart",
    ],
    demoUrl: "/demos/stride-protein-bar/index.html",
    prompt: STRIDE_PROTEIN_PROMPT,
  },
  {
    slug: "hina-wardrobe",
    title: "HINA — Little Wardrobe Garment Rail",
    author: "Created by MAGALAS",
    category: "Business",
    summary:
      "Calm pastel studio garment-rail hero with 12 transparent children's pieces hanging along a diagonal white rail, mathematical hover pull-out, click-to-follow stepping, and a 3-tab blurred-stack detail panel.",
    highlights: [
      "12 sprite garments hanging at full width on diagonal rail",
      "Mathematical hover pull-out swing + neighbour parting",
      "Blurred wedge detail view with 3 photo tabs (Hanger/Fabric/Detail)",
      "Noto Sans light wide-tracked editorial typography",
      "Responsive <=820px mobile stage + touch swipe & flow panel",
    ],
    demoUrl: "/demos/hina-wardrobe/index.html",
    prompt: HINA_WARDROBE_PROMPT,
  },
  {
    slug: "noa-sea-ring",
    title: "Noa Ellsworth — Sea Ring Portfolio",
    author: "Created by MAGALAS",
    category: "Creative",
    summary:
      "Two-view single-file dark portfolio with an odometer intro loader, flying wordmark, looping sunlit turquoise sea panel, 3D cylindrical ring of 16 motion preview cards, sentence-hover video card and fill-in-the-blanks Build brief.",
    highlights: [
      "3D cylindrical 16-card ring with spring wheel/drag & reflections",
      "Full-screen loader with odometer, card formation & flying Noa.",
      "Sentence choice hover dimming + spring-following preview card",
      "Build view with fill-in-the-blanks brief & magnetic Send button",
      "Looping turquoise sea video, floating petals, motes & parallax",
    ],
    demoUrl: "/demos/noa-sea-ring/index.html",
    prompt: NOA_SEA_RING_PROMPT,
  },
  {
    slug: "vault-password-hero",
    title: "Vault — Password Manager Security Hero",
    author: "Created by MAGALAS",
    category: "Systems",
    summary:
      "Password manager landing hero with full-viewport looping video, Helvetica Now Display Bold headline with inline Lucide Zap/LockKeyhole/Fingerprint icons, #7342E2 pill CTAs, and animated #CFC8C5 mobile slide-in sheet.",
    highlights: [
      "Full-viewport object-cover looping video backdrop",
      "Helvetica Now Display Bold headline + inline Lucide icons",
      "Custom geometric SVG vault mark & #7342E2 accent CTAs",
      "Staggered fadeUp motion & responsive #CFC8C5 mobile sheet",
      "Clean React / TypeScript / Tailwind / Framer Motion prompt",
    ],
    demoUrl: "/demos/vault-password-hero/index.html",
    prompt: VAULT_PASSWORD_HERO_PROMPT,
  },
  {
    slug: "targo-hero",
    title: "Targo — Hero + About Video Landing",
    author: "Created by MAGALAS",
    category: "Landing Pages",
    summary:
      "Two-section futuristic infrastructure landing page in Quantico type and #15BCDF cyan accent featuring full-bleed autoplay background video with left scrim, 6-line staircase headline, chamfered CTAs and cyan hue-tinted About video.",
    highlights: [
      "Quantico uppercase staircase hero & cyan #15BCDF accent",
      "Autoplay looping hero & hue-tinted right-flush About video",
      "Chamfered polygon CTAs & transparent Contact button",
      "Smooth hero-to-about gradient handoff (#F2F1F0 -> #F7F6F8)",
      "Responsive <=700px mobile video positioning & hamburger menu",
    ],
    demoUrl: "/demos/targo-hero/index.html",
    prompt: TARGO_HERO_PROMPT,
  },
  {
    slug: "solene-product-modal",
    title: "SOLÈNE — Product Modal, Key Benefits & Cart",
    author: "Created by MAGALAS",
    category: "Business",
    summary:
      "Luxury botanical skincare storefront featuring a quick-view product modal with subtle scaling & colour-lifting 'Key Benefits' hover cards, multi-stage arc-flight Add to Bag, and a slide-in cart drawer with free-shipping progress meter.",
    highlights: [
      "Subtle scaling, lift & colour-shift hover on Key Benefits items",
      "Multi-stage Add to Bag spinner, arc flight & bag pop",
      "Slide-in Cart Drawer with live $100 free-shipping meter",
      "Dynamic volume selector (30 ml / 50 ml) & qty stepper",
      "Self-contained single-file HTML/CSS/JS with mobile layout",
    ],
    demoUrl: "/demos/solene-product-modal/index.html",
    prompt: SOLENE_PRODUCT_MODAL_PROMPT,
  },
  {
    slug: "reelmark-hero",
    title: "Reelmark — Snackable Reels Hero",
    author: "Created by MAGALAS",
    category: "Landing Pages",
    summary:
      "Soft mint studio video creator marketplace hero featuring an arched 10-card cylindrical video carousel driven by a shared 5x2 MP4 grid, drag inertia, hand-drawn Caveat notes and self-drawing SVG arrows.",
    highlights: [
      "10 cylindrical curved video cards via per-frame clip-path",
      "Shared 5x2 MP4 grid synced across all cards",
      "1:1 draggable carousel with 95%/s momentum decay",
      "Self-drawing green doodles & dashed CTA button",
      "1440x1080 contained frame + <=820px phone band",
    ],
    demoUrl: "/demos/reelmark-hero/index.html",
    prompt: REELMARK_HERO_PROMPT,
  },
  {
    slug: "ostra-for-noor",
    title: 'ostra · "For Noor" Pitch Letter & Photo Globe',
    author: "Created by MAGALAS",
    category: "Creative",
    summary:
      "Personal editorial pitch letter on warm paper broken by an interactive Three.js 0.160.0 3D curved-tile photo globe with rounded SDF shader corners, scroll momentum, drag tilt, infinite 8-card work slider and signature wipe.",
    highlights: [
      "Three.js curved SphereGeometry photo globe (8 sheets)",
      "Custom SDF shader with rounded corners & paper rim fade",
      "Squashed-band load inflation + bottom-to-top tile build",
      "Scroll-coupled spin, pointer drag & infinite 2.4s work row",
      "Scallop shell SVG masthead & Mrs Saint Delafield wipe",
    ],
    demoUrl: "/demos/ostra-for-noor/index.html",
    prompt: OSTRA_FOR_NOOR_PROMPT,
  },
  {
    slug: "folio-room",
    title: "Folio Room — 3D Book-Orbit Library Hero",
    author: "Created by MAGALAS",
    category: "Creative",
    summary:
      "Interactive 3D hardcover book-orbit hero on warm paper with 12 CSS-3D books, arc-length superellipse spring physics, drag-to-throw inertia, live search & category chips, Orbit/Grid morph and swinging Focus cover view.",
    highlights: [
      "12 pure CSS-3D hardcovers with hinge, sheen & page edges",
      "Arc-length superellipse orbit with 4-substep spring physics",
      "Drag-to-throw inertia, Orbit <-> Grid morph & shuffle mini-book",
      "Live search with #ffe066 highlighting & category filtering",
      "Swinging open Focus view & flying Add to Shelf drawer",
    ],
    demoUrl: "/demos/folio-room/index.html",
    prompt: FOLIO_ROOM_PROMPT,
  },
  {
    slug: "hiven-raw-honey",
    title: "HIVEN Raw Honey — Four-Scene Product Story",
    author: "Created by MAGALAS",
    category: "Landing Pages",
    summary:
      "Four-scene pinned-product storytelling hero for HIVEN Raw Honey featuring a lakeside water video loop, canvas-cleaned jar and hand cutouts, botanical ingredient ring, benefit callouts and a dark kitchen pedestal finale.",
    highlights: [
      "4 stepped Bezier scenes with 1000ms gesture lock",
      "Crossfading lakeside MP4 water loop & hero plate",
      "Runtime canvas alpha-erosion cutout cleanup",
      "Botanical radial ring, hand-held benefits & dark pedestal",
      "Responsive portrait mobile layout & keyboard/wheel controls",
    ],
    demoUrl: "/demos/hiven-raw-honey/index.html",
    prompt: HIVEN_HONEY_PROMPT,
  },
  {
    slug: "nowhere-circle-lookbook",
    title: "NOWHERE® — Stay out of the loop (Circle Lookbook)",
    author: "Created by MAGALAS",
    category: "Creative",
    summary:
      "Interactive 3D elliptical streetwear lookbook with 9 editorial looks, critically damped spring physics, Ring/Grid view morph, FLIP focus mode, numbered garment tags and a printing torn-edge shoppable receipt.",
    highlights: [
      "9 editorial streetwear models on spring-driven elliptical orbit",
      "Ring <-> 3x3 Grid morph & FLIP Focus look inspection",
      "Numbered garment dots + printing zig-zag receipt slip",
      "Live status bar clock, seeded 25x25 QR & bundle discount bag",
      "Custom desktop pointer & full touch mobile layout",
    ],
    demoUrl: "/demos/nowhere-circle-lookbook/index.html",
    prompt: NOWHERE_LOOKBOOK_PROMPT,
  },
  {
    slug: "maison-verrel-rail",
    title: 'Maison Verrel — "The Rail" Boutique Hero',
    author: "Created by MAGALAS",
    category: "Business",
    summary:
      "One-screen luxury fashion storefront with a curved SVG gold clothing rail, 20 hanging garments with drag/wheel inertia and pendulum sway, hover turn-to-face rotation, full-screen quick-view and flying add-to-cart drawer.",
    highlights: [
      "20 garments on a 3-stroke curved gold boutique rail",
      "Inertia scrolling + velocity-driven pendulum hanger sway",
      "Hover 3D turn-to-face preview & neighbour parting",
      "Full-screen Front/Back quick-view & size selector",
      "Arc-flight add-to-cart animation & slide-in Cart Drawer",
    ],
    demoUrl: "/demos/maison-verrel-rail/index.html",
    prompt: MAISON_VERREL_PROMPT,
  },
  {
    slug: "blendy-smoothie-hero",
    title: "Blendy — Smoothie Flavour Slider Hero",
    author: "Created by MAGALAS",
    category: "Landing Pages",
    summary:
      "Full-viewport 4-flavour smoothie slider (Berry, Kiwi, Banana, Strawberry) with CSS cut-out sheet crops, 970ms measured clip-path wipe, parallax fruit layers, bobbing motion and autoplay.",
    highlights: [
      "4 pastel flavour worlds (Berry, Kiwi, Banana, Strawberry)",
      "Single 2048x2048 cut-out sheet CSS cropping",
      "970ms measured clip-path wipe & parallax layers",
      "Idle fruit bobbing, keyboard & swipe controls",
      "Autoplay 2.6s + responsive 2-row mobile header",
    ],
    demoUrl: "/demos/blendy-smoothie-hero/index.html",
    prompt: BLENDY_SMOOTHIE_PROMPT,
  },
  {
    slug: "magalas-build-innovate-grow",
    title: 'MAGALAS — "Build. Innovate. Grow." Scroll Story',
    author: "Created by MAGALAS",
    category: "Creative",
    summary:
      "Four-part single-file scroll story: 7 pixel icons morphing into 'Build. Innovate. Grow.', 12 CSS UI screen cards moving fan -> scatter -> pile -> wheel, a gated 2D perspective tile grid with 3D phone zoom, and a 950vh sideways manifesto.",
    highlights: [
      "Zero external images or libraries",
      "7x9x9 pixel icons -> letter morph",
      "12 interactive UI card poses",
      "Perspective floor canvas & 3D phone zoom",
      "950vh horizontal manifesto + after-story modules",
    ],
    demoUrl: "/demos/magalas-scroll-story/index.html",
    prompt: MAGALAS_SCROLL_STORY_PROMPT,
  },
];